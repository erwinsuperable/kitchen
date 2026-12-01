from pathlib import Path
import base64,json,re,urllib.request,zipfile
root=Path(__file__).parent/'dist';out=root.parent.parent/'Kusina-Express-Standalone.html'
css=(root/'styles.css').read_text();url=re.search(r"@import url\('([^']+)'\);",css).group(1);fonts=urllib.request.urlopen(url).read().decode()
for u in set(re.findall(r'url\((https://[^)]+)\)',fonts)):
 data=urllib.request.urlopen(u).read();fonts=fonts.replace(u,'data:font/'+('woff2' if u.endswith('.woff2') else 'ttf')+';base64,'+base64.b64encode(data).decode())
css=re.sub(r"@import url\('[^']+'\);",lambda m:fonts,css)
menu=json.loads((root/'menu.js').read_text().split(' = ',1)[1].rstrip(';\n'));images={x['image']:'data:image/webp;base64,'+base64.b64encode((root/x['image']).read_bytes()).decode() for x in menu}
for asset in root.joinpath('assets').glob('hero-*.webp'):
 images['assets/'+asset.name]='data:image/webp;base64,'+base64.b64encode(asset.read_bytes()).decode()
for x in menu:
 x['originalImage']=x['image']
 x['image']=images[x['image']]
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>').replace('<script defer src="menu.js"></script>','').replace('<script defer src="app.js"></script>','')
for p,d in images.items():html=html.replace('src="'+p+'"','src="'+d+'"')
html=html.replace('</body>','<script>window.MENU = '+json.dumps(menu,ensure_ascii=False)+';\n'+(root/'app.js').read_text()+'</script></body>');out.write_text(html)
assert '@import' not in html and 'src="assets/' not in html
with zipfile.ZipFile(root.parent.parent/'kusina-express-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in root.parent.rglob('*'):
  if p.is_file() and '.git' not in p.parts and '.openai' not in p.parts:z.write(p,Path('kusina-express')/p.relative_to(root.parent))
print('Standalone HTML and source ZIP updated')
