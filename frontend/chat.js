// Mutations already sent on the socket must never be replayed after a disconnect.
export function chatClient(receive, offline){
  let socket, retry, seq=0, delay=500, enabled=false
  const pending=new Map()
  function connect(){
    enabled=true
    if(socket)return
    clearTimeout(retry)
    const ws=new WebSocket('ws://'+location.host+'/api/assistant/ws')
    socket=ws
    ws.onmessage=e=>{
      const packet=JSON.parse(e.data)
      if(packet.type==='session'||packet.type==='job'){
        delay=500;receive(packet);return
      }
      const call=pending.get(packet.seq)
      if(!call)return
      clearTimeout(call.timer);pending.delete(packet.seq)
      if(packet.error)call.reject(Error(packet.error))
      else call.resolve(packet.result)
    }
    ws.onclose=()=>{
      if(ws!==socket)return
      socket=null
      for(const call of pending.values()){
        clearTimeout(call.timer)
        call.reject(Error('连接中断，正在恢复任务状态'))
      }
      pending.clear()
      if(enabled){
        offline()
        retry=setTimeout(connect,delay)
        delay=Math.min(delay*2,10000)
      }
    }
  }
  function send(action,body){
    if(socket?.readyState!==WebSocket.OPEN)return null
    return new Promise((resolve,reject)=>{
      const id=++seq
      const timer=setTimeout(()=>{pending.delete(id);reject(Error('请求超时，请核对任务状态'));socket?.close()},30000)
      pending.set(id,{resolve,reject,timer})
      socket.send(JSON.stringify({seq:id,action,body}))
    })
  }
  return {connect,send,online:()=>socket?.readyState===WebSocket.OPEN,
          close(){enabled=false;clearTimeout(retry);socket?.close()}}
}
