"""Local-only WebSocket transport for the same commands as the HTTP assistant."""
import base64
import hashlib
import json
import select
import socket
import struct
import threading
import time
import assistant as api

_slots=threading.BoundedSemaphore(8)
MAX_MESSAGE=8_500_000


def command(action,body):
    if not isinstance(body,dict):
        raise ValueError("参数无效")
    if action in ("new","/new") and not body:
        return api.new_session()
    if action=="run" and "message" in body and not set(body)-{"message","scope","image","session_id"}:
        return api.run(**body)
    if action in ("stop","retry","undo") and set(body)=={"id"}:
        return getattr(api,action)(body["id"])
    if action=="confirm" and set(body)=={"id","approved"}:
        return api.confirm(body["id"],body["approved"])
    raise ValueError("不支持的操作或参数")


def send(sock,opcode,data):
    n=len(data)
    size=bytes([n]) if n<126 else struct.pack("!BH",126,n) if n<=65535 else struct.pack("!BQ",127,n)
    sock.sendall(bytes([128|opcode])+size+data)


def packet(sock,**fields):
    raw=json.dumps(fields,ensure_ascii=False,separators=(",",":")).encode()
    if len(raw)>MAX_MESSAGE:
        raise ValueError("消息过大")
    send(sock,1,raw)


def read_frame(sock):
    end=time.monotonic()+12
    def read(n):
        buf=bytearray()
        while len(buf)<n:
            if time.monotonic()>end:
                raise TimeoutError()
            chunk=sock.recv(min(65536,n-len(buf)))
            if not chunk:
                raise EOFError
            buf.extend(chunk)
        return buf
    tag,flags=read(2)
    if tag not in (0x81,0x88,0x89,0x8a) or not flags&128:
        raise ValueError("unsupported frame")
    n=flags&127
    if tag!=0x81 and n>125 or tag==0x88 and n==1:
        raise ValueError("invalid control frame")
    if n>=126:
        wide=n==127
        n=int.from_bytes(read(8 if wide else 2),"big")
        if n<(65536 if wide else 126):
            raise ValueError("noncanonical length")
    if n>MAX_MESSAGE:
        raise OverflowError()
    mask=read(4)
    data=read(n)
    for i in range(4):
        data[i::4]=data[i::4].translate(bytes(b^mask[i] for b in range(256)))
    return tag&15,bytes(data)


def serve(handler):
    headers=handler.headers
    host=f"127.0.0.1:{handler.server.server_port}"
    if (handler.client_address[0]!="127.0.0.1" or handler.connection.getsockname()[0]!="127.0.0.1"
        or headers.get_all("Host")!=[host] or headers.get_all("Origin")!=["http://"+host]):
        return handler.send_error(403)
    key=headers.get("Sec-WebSocket-Key","")
    try:
        valid=len(base64.b64decode(key,validate=True))==16
    except ValueError:
        valid=False
    if (not valid or headers.get("Upgrade","").lower()!="websocket"
        or "upgrade" not in [x.strip().lower() for x in headers.get("Connection","").split(",")]
        or headers.get("Sec-WebSocket-Version")!="13"):
        return handler.send_error(400)
    if not _slots.acquire(False):
        return handler.send_error(503)
    try:
        handler.close_connection=True
        handler.protocol_version="HTTP/1.1"
        handler.send_response_only(101,"Switching Protocols")
        handler.send_header("Upgrade","websocket")
        handler.send_header("Connection","Upgrade")
        digest=hashlib.sha1((key+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").encode()).digest()
        handler.send_header("Sec-WebSocket-Accept",base64.b64encode(digest).decode())
        handler.end_headers()
        sock=handler.connection
        sock.settimeout(8)
        reader,writer=socket.socketpair()
        with reader,writer:
            stream(sock,reader,writer)
    except (EOFError,OSError):
        pass
    except (ValueError,OverflowError,RecursionError) as exc:
        try:
            send(sock,8,struct.pack("!H",1009 if isinstance(exc,OverflowError) else 1002))
        except OSError:
            pass
    finally:
        _slots.release()


def stream(sock,reader,writer):
    writer.setblocking(False)
    sid=None
    def wake(job):
        if job is None or job["session_id"]==sid:
            try:
                writer.send(b"1" if job else b"0")
            except OSError:
                pass
    with api._jobs_lock:
        api._listeners.add(wake)
    try:
        wake(None)
        while True:
            ready,_,_=select.select([sock,reader],[],[],30)
            if not ready:
                send(sock,9,b"gv")
                if not select.select([sock],[],[],12)[0]:
                    break
                ready=[sock]
            if reader in ready:
                signals=reader.recv(65536)
                if b"0" in signals or sid is None:
                    state=api.get_session()
                    sid=state["session_id"]
                    # Bound replay even after many large tool results.
                    for row in state["jobs"][:-1]:
                        row["steps"]=[]
                        row["messages"]=[m for m in row["messages"] if m["role"]!="tool"]
                    packet(sock,type="session",**state)
                else:
                    with api._jobs_lock:
                        row=next((j for j in reversed(api._jobs.values()) if j["session_id"]==sid),None)
                        result=api._public_job(row) if row else None
                    if result:
                        packet(sock,type="job",job=result)
            if sock not in ready:
                continue
            opcode,data=read_frame(sock)
            if opcode==8:
                send(sock,8,data)
                break
            if opcode==9:
                send(sock,10,data)
                continue
            if opcode==10:
                continue
            req=json.loads(data.decode("utf8"))
            if not isinstance(req,dict) or type(req.get("seq")) is not int:
                raise ValueError("invalid envelope")
            try:
                result=command(req.get("action"),req.get("body",{}))
            except (KeyError,ValueError,RuntimeError,TypeError,OSError) as exc:
                packet(sock,seq=req["seq"],error=api._redact_text(exc))
            else:
                packet(sock,seq=req["seq"],result=result)
    finally:
        with api._jobs_lock:
            api._listeners.discard(wake)
