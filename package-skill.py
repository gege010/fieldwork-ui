"""Build the standalone Claude skill from allowlisted files only."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo

root = Path(__file__).resolve().parent
files = ['AGENTS.md', 'llms.txt', 'catalog.json', 'examples.json', 'cli.mjs', 'check.mjs',
         'guidelines.json', 'themes.json', 'themes.css',
         'html-behavior.js', 'src/style.css', 'src/styles.css', 'styles.json', 'screens.json', 'src/index.ts', 'dist/index.d.ts']
files.extend(sorted(str(p.relative_to(root)) for p in (root/'fonts').glob('*')))
files.extend(sorted(str(p.relative_to(root)) for p in (root/'src/components').glob('*.ts*')))
files.extend(sorted(str(p.relative_to(root)) for p in (root/'html').glob('**/*.html')))
skill = (root/'skills/fieldwork/SKILL.md').read_text()
archive = root/'fieldwork.zip'
with ZipFile(archive, 'w') as z:
    for name in ['SKILL.md', *files]:
        payload = skill.encode() if name == 'SKILL.md' else (root/name).read_bytes()
        z.writestr(ZipInfo('fieldwork/'+name), payload, compress_type=ZIP_DEFLATED)
with ZipFile(archive) as z:
    assert z.testzip() is None and len(z.namelist()) == len(files)+1
    assert b'CLAUDE_PLUGIN_ROOT' not in z.read('fieldwork/SKILL.md')
    print(archive.name, len(z.namelist()), 'files verified')