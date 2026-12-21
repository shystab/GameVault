"""Verify the standalone GameLookup zip works with only the standard library."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile

import release


def run(root, *args, ok=True):
    r = subprocess.run([sys.executable, '-X', 'utf8', 'tools/lookup.py', *args], cwd=root,
                       capture_output=True, text=True, encoding='utf-8')
    if ok:
        assert r.returncode == 0, (args, r.stdout, r.stderr)
    else:
        assert r.returncode != 0, args
    return r.stdout


def check():
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        archive = release.skill_zip(tmp / 'skill.zip')
        with ZipFile(archive) as z:
            names = z.namelist()
            assert 'gamelookup/SKILL.md' in names and 'gamelookup/tools/lookup.py' in names
            assert any(n.startswith('gamelookup/lookup/games/') for n in names)
            assert not any('Private' in n or 'private.json' in n and 'drafts' not in n for n in names)
            z.extractall(tmp)
        root = tmp / 'gamelookup'
        assert '0 条有问题' in run(root, 'validate')
        note = json.loads(run(root, 'find', '5149970'))
        assert note[0]['id'] == 'erewhon' and note[0]['matched'][0]['polarity'] == 'excludes'
        store = json.loads(run(root, 'find', 'Electronic Store'))
        assert store[0]['id'] == '3c-store'
        app = next(e for e in json.loads(run(root, 'find', '3576350')) if e['id'] == '3c-store')
        policies = {m['polarity'] for m in app['matched'] if m['field'] == 'steam_app'}
        assert policies == {'supports'}, app['matched']
        saved = json.loads(run(root, 'draft', 'save', '--query', '只有一张截图', '--finding', '先记下'))
        assert json.loads(run(root, 'draft', 'list')) == [saved]
        run(root, 'draft', 'remove', '--id', saved['id'])
        assert json.loads(run(root, 'draft', 'list')) == []
        run(root, 'get', '../SKILL', ok=False)
        assert not list(root.parent.glob('lookup-drafts.private.json*'))
        print('Skill OK')


if __name__ == '__main__':
    check()
