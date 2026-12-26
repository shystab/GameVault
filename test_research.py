import tempfile
from pathlib import Path
from types import SimpleNamespace
import research


def check():
    cards = [dict(id="a", title_cn="测试", aliases=["ＡＢＣ"], dev="工作室", genres=["RPG"], release="2024-01"),
             dict(id="b", title_jp="ABC II", developers=["工作室","另一个"], release="2021"),
             dict(id="c", title_cn="ABC",status="ignored")]
    assert research.query(cards, query="abc", genre="rpg", since=2023)["total"] == 1
    assert research.query(cards, developer="工作", group_by="developer")["items"][0]["count"] == 2
    assert research.query(cards, query="abc",limit=1)["next_offset"] == 1
    assert research.query(cards, query="abc",offset=1)["items"][0]["id"] == "b"
    with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as tmp:
        p=Path(tmp)/"[RJ123456] 作品 [汉化] v1.2"
        p.mkdir()
        (p/"UnityPlayer.dll").touch()
        info=research.hints(p)
        assert info["possible_engines"] == ["Unity"] and info["search_title"]=="作品", info
    def offline(q):
        raise TimeoutError
    sources=SimpleNamespace(dl_search=offline, steam_search=lambda q:[{"title":"abc2"},{"title":"abc"}])
    lookup=SimpleNamespace(search=lambda q:[])
    rows=research.find_game(sources,lookup,"ＡＢＣ")
    assert rows[0]["title"]=="abc" and rows[-1]["error"]=="TimeoutError"
    assert research.find_game(sources,lookup,"RJ123456")[0]["next_tool"]=="dlsite_probe"
    assert not research.find_game(sources,lookup,"RJ123456",False,False)
    print("Research OK")


if __name__=="__main__":
    check()
