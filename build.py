from pathlib import Path
import base64,json
import subprocess
root=Path(__file__).resolve().parent
def read(p):return (root/p).read_text()
art={p.stem:'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode() for p in (root/'assets').glob('*.jpg')}
# Render the approved lotus design from its vector master.
for size in (192,512):
 subprocess.run(['inkscape',str(root/'icon.svg'),'--export-type=png',f'--export-filename={root}/icon-{size}-v111.png',f'--export-width={size}',f'--export-height={size}'],check=True)
books=json.loads(read('books/catalog.json'))
for b in books:b['text']=read('books/'+b['id']+'.txt')
mantras=json.loads(read('mantras.json'))
icon='data:image/png;base64,'+base64.b64encode((root/'icon-192-v111.png').read_bytes()).decode()
html='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0e1a17"><meta name="description" content="Personal Dharma practice companion"><title>The Cushion</title><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192-v111.png"><link rel="apple-touch-icon" href="icon-192-v111.png"><style>'''+read('style.css')+'''</style></head><body><header><button class="brand" data-page="home"><img alt="" src="'''+icon+'''">The Cushion</button><div class="header-actions"><button data-page="settings" aria-label="Settings">⚙ Settings</button></div></header><div class="layout"><aside><nav id="nav" aria-label="Main navigation"></nav></aside><main id="app"></main></div><div class="toast" id="toast" role="status" aria-live="polite"></div><script>const MANUAL='''+json.dumps(read('manual.md'),ensure_ascii=False).replace('</','<\\/')+';const ART='+json.dumps(art)+';const BOOKS='+json.dumps(books,ensure_ascii=False).replace('</','<\\/')+';const MANTRA_LIBRARY='+json.dumps(mantras,ensure_ascii=False).replace('</','<\\/')+';\n'+read('app.js')+'''</script></body></html>'''
(root/'index.html').write_text(html)
# Portable copy doesn't request the manifest, icons or service worker.
portable=html.replace('<link rel="manifest" href="manifest.webmanifest">','').replace('<link rel="icon" href="icon-192-v111.png">','<link rel="icon" href="'+icon+'">').replace('<link rel="apple-touch-icon" href="icon-192-v111.png">','')
(root.parent/'The-Cushion-public-preview.html').write_text(portable)
