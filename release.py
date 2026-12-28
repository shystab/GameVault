"""Build clean archives without copying a working library or its git history."""
from pathlib import Path
import hashlib
import tempfile
from urllib.request import urlopen
import subprocess
import sys
from zipfile import ZipFile, ZIP_DEFLATED
from importlib import metadata

ROOT = Path(__file__).resolve().parent
OUT = ROOT/'dist'
WORK = ROOT/'.pack'
TAURI = '--legacy' not in sys.argv
APP = WORK/('tauri' if TAURI else 'out')/'GameVault'
FILES = [
    'SKILL.md','AGENT.md','LICENSE','README.md','CONTRIBUTING.md','docs/DEVELOPMENT.md','docs/screenshots/detail.jpg','docs/screenshots/immersive.jpg','requirements.txt','requirements-desktop.txt',
    'assistant_ws.py','test_session.py','assistant_browser.py','assistant_tools.py','notices/pychrome/LICENSE','test_workspace.py','research.py','vault.py','catalog.py','versions.py','server.py','mcp_server.py','assistant.py','assistant_web.py','assistant_extra.py','test_extensions.py','test_research.py','ai_capabilities.py','assistant_bridge.py','desktop.py','tauri_desktop.py','tauri.conf.json','gamevault.ico',
    'test_api.py','test_mcp.py','test_catalog.py','test_skill.py','test_ui.py','test_portable.py','test_assistant.py','test_assistant_api.py','test_assistant_ui.py','release.py','GameVault.bat','打开卡片墙.bat',
    'ui/NOTICES.txt','ui/index.html','ui/editor.js','ui/style.css','ui/app.js',
    'notices/AGENT-RUNTIME.txt','notices/smolagents/LICENSE','notices/litellm/LICENSE',
    'tools/net.py','tools/find.py','tools/lookup.py','tools/steam_probe.py','tools/dlsite_probe.py',
    'lookup/README.md','lookup/SCHEMA.md','lookup/.template.json','lookup/sources.json',
    '.github/workflows/validate.yml',
]


def build(tauri=False):
    WORK.mkdir(exist_ok=True)
    subprocess.run([sys.executable,'-m','PyInstaller','--noconfirm','--windowed','--onedir',
        '--name','GameVault','--icon',str(ROOT/'gamevault.ico'),'--specpath',str(WORK),
        '--distpath',str(APP.parent),'--workpath',str(WORK/'work'),
        *(['--collect-all','pytauri_wheel','--collect-all','pytauri','--copy-metadata','pytauri-wheel',
           '--collect-all','smolagents','--collect-all','litellm',
           '--collect-all','tiktoken','--collect-all','tiktoken_ext',
           '--copy-metadata','smolagents','--copy-metadata','litellm',
           '--contents-directory','_runtime','tauri_desktop.py'] if tauri else ['desktop.py'])],cwd=ROOT,check=True)


def skill_zip(target):
    """Standalone GameLookup package: stdlib-only tools, public clues and Skill."""
    with ZipFile(target,'w',ZIP_DEFLATED) as skill:
        for f in ['LICENSE','SKILL.md','tools/lookup.py','lookup/SCHEMA.md','lookup/sources.json']:
            skill.write(ROOT/f,'gamelookup/'+f)
        for p in sorted((ROOT/'lookup/games').glob('*.json')):
            skill.write(p,'gamelookup/lookup/games/'+p.name)
        skill.writestr('gamelookup/.gitignore','lookup-drafts.private.json*\n')
    return target


def add_python(archive):
    """Stage the official isolated interpreter and wheels only on the build machine."""
    url="https://www.python.org/ftp/python/3.13.12/python-3.13.12-embed-amd64.zip"
    digest="76f238f606250c87c6beac75dccd35ee99070a13490555936abb6cb64ecce3d0"
    WORK.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=WORK) as tmp:
        src=Path(tmp)/"embed.zip"
        cached=WORK/"python-3.13.12-embed-amd64.zip"
        if cached.exists():
            src=cached
        else:
            with urlopen(url,timeout=60) as response:
                src.write_bytes(response.read())
        if hashlib.sha256(src.read_bytes()).hexdigest()!=digest:
            raise ValueError("Python embeddable SHA-256 mismatch")
        runtime=Path(tmp)/"_python"
        with ZipFile(src) as bundle:
            bundle.extractall(runtime)
        (runtime/"python313._pth").write_text("python313.zip\n.\npackages\n",encoding="ascii")
        subprocess.run([sys.executable,"-m","pip","install","--disable-pip-version-check",
                        "--only-binary=:all:","--platform=win_amd64","--python-version=3.13",
                        "--implementation=cp","--abi=cp313","--no-compile","--target",str(runtime/"packages"),
                        "requests>=2.32,<3","Pillow>=10,<14","pychrome==0.2.4"],check=True)
        for file in runtime.rglob("*"):
            if file.is_file() and not file.is_relative_to(runtime/"packages"/"bin"):  # pip launchers embed the build interpreter path
                archive.write(file,"GameVault/_python/"+file.relative_to(runtime).as_posix())


def package():
    OUT.mkdir(exist_ok=True)
    skill_zip(OUT/'GameLookup-skill.zip')
    for kind in ('source','windows-x64'):
        target = OUT/(('GameVault-Tauri-' if TAURI else 'GameVault-')+kind+'.zip')
        with ZipFile(target,'w',ZIP_DEFLATED) as z:
            for p in [ROOT/f for f in FILES]+sorted((ROOT/'lookup/games').glob('*.json')):
                if not p.resolve().is_relative_to(ROOT):
                    raise ValueError(p)
                raw = p.read_bytes()
                if any(x in raw.lower() for x in (str(ROOT).lower().encode(),str(Path.home()).lower().encode())):
                    raise ValueError('Private path: '+p.name)
                z.write(p,'GameVault/'+p.relative_to(ROOT).as_posix())
            z.writestr('GameVault/.gitignore',(ROOT/'.gitignore').read_text(encoding='utf8')+
                       '\ncards/\nstudios/\nseries/\ngroups.json\naliases.json\n.venv/\n')
            if kind=='source':
                for name in ['package.json','package-lock.json','vite.config.js','frontend/App.vue','frontend/chat.js','frontend/Assistant.vue','frontend/ImportFlow.vue','frontend/Room.vue','frontend/Wall.vue','frontend/Showcase.vue','frontend/Viewer.vue','frontend/Studio.vue','frontend/Shelf.vue','frontend/motion.js','frontend/library.js','frontend/main.ts']:
                    z.write(ROOT/name,'GameVault/'+name)
            if kind=='windows-x64':
                add_python(z)
                z.write(APP/'GameVault.exe','GameVault/GameVault.exe')
                for p in (APP/('_runtime' if TAURI else '_internal')).rglob('*'):
                    if p.is_file():
                        z.write(p,'GameVault/'+p.relative_to(APP).as_posix())
                for name in (('pytauri','pytauri-wheel','pydantic','anyio','pydantic-core','lazy-importer') if TAURI else ())+('pywebview','pythonnet','clr-loader','requests','Pillow','bottle',
                             'proxy-tools','cffi','pycparser','typing-extensions','urllib3',
                             'certifi','charset-normalizer','idna'):
                    try:
                        dist=metadata.distribution(name)
                    except metadata.PackageNotFoundError:
                        continue
                    for f in dist.files or []:
                        if f.name.lower().startswith(('license','notice','copying')):
                            z.write(dist.locate_file(f),'GameVault/notices/'+name+'/'+f.name)
                license_path=Path(sys.base_prefix)/'LICENSE.txt'
                if license_path.exists():
                    z.write(license_path,'GameVault/notices/python/LICENSE.txt')
        with ZipFile(target) as check:
            for name in check.namelist():
                rel=Path(name).parts[1:]
                if not rel or rel[0] in {"cards","assets","studios","series",".history","config.local.json","aliases.json","groups.json"} or any(".private." in part for part in rel):
                    raise ValueError("Private file in archive")
        print(target.name,target.stat().st_size,hashlib.sha256(target.read_bytes()).hexdigest())


if __name__=='__main__':
    build(TAURI)
    package()
