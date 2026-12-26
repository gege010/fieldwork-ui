"""Build the standalone Claude skill from allowlisted files only."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo

root = Path(__file__).resolve().parent
files = ['AGENTS.md', 'llms.txt', 'catalog.json', 'examples.json', 'cli.mjs',
         'html-behavior.js', 'src/style.css', 'src/index.tsx', 'dist/index.d.ts']
files.extend(sorted(str(p.relative_to(root)) for p in (root/'html').glob('*.html')))
skill = (root/'skills/ui-lib/SKILL.md').read_text()
start = skill.index('Use the plugin root')
end = skill.index('Use the smallest keyword', start)
skill = skill[:start] + 'Use the directory containing SKILL.md as the kit root. Run `node cli.mjs search <keyword>` from it if available. ' + skill[end:]
archive = root/'ui-lib.zip'
with ZipFile(archive, 'w') as z:
    for name in ['SKILL.md', *files]:
        payload = skill.encode() if name == 'SKILL.md' else (root/name).read_bytes()
        z.writestr(ZipInfo('ui-lib/'+name), payload, compress_type=ZIP_DEFLATED)
with ZipFile(archive) as z:
    assert z.testzip() is None and len(z.namelist()) == len(files)+1
    assert b'CLAUDE_PLUGIN_ROOT' not in z.read('ui-lib/SKILL.md')
    print(archive.name, len(z.namelist()), 'files verified')
