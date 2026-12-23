"""Genera la aplicación instalable (en la carpeta de arriba) a partir de app.html."""
import hashlib, json, os, re, shutil
R = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(R)
s = open(f'{R}/app.html').read()


def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


# fuentes incluidas, sin nada de Internet
s, n = re.subn(r'<link rel="stylesheet" href="https://fonts[^>]+>', '<link rel="manifest" href="app.webmanifest"><link rel="icon" href="icono-192.png"><link rel="apple-touch-icon" href="icono-180.png"><meta name="apple-mobile-web-app-title" content="Presupuesto"><meta name="theme-color" content="#e9c8c0" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#4a282b" media="(prefers-color-scheme:dark)">', s); assert n == 1
s, n = re.subn(r'<meta name="claude:search"[^>]+>\n?', '', s); assert n == 1
s, n = re.subn(r'<script type="module">const h=self\.claude\?\.hot.*?</script>', '', s, flags=re.S); assert n == 1
fs = [('DM Sans', 'normal', w, f'dm-sans-latin-{w}-normal') for w in (400, 500, 600)] + [('Cormorant Garamond', e, w, f'cormorant-garamond-latin-{w}-{e}') for w, e in ((500, 'normal'), (600, 'normal'), (500, 'italic'))]
css = ''.join(f'@font-face{{font-family:"{f}";font-style:{e};font-weight:{w};font-display:swap;src:url(fuentes/{a}.woff2)}}\n' for f, e, w, a in fs)
# colores para navegadores que no conocen light-dark()
raiz = re.search(r':root\{color-scheme:light dark;(.*?)\}\n', s).group(1)
v = lambda i: re.sub(r'light-dark\(([^,]+),([^)]+)\)', lambda m: m.group(i), raiz)
alt = f'@supports not (color:light-dark(red,red)){{:root{{{v(1)}}}.n2{{background:#c98482}}@media(prefers-color-scheme:dark){{:root{{{v(2)}}}.n2{{background:#a65b5c}}}}}}\n'
r('<style>\n', '<style>\n' + css); r('</style>', alt + '</style>')
# iPhone: pantalla completa, márgenes seguros y aviso para instalar
r('initial-scale=1">', 'initial-scale=1,viewport-fit=cover"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">')
r('</style>', """header{padding-top:env(safe-area-inset-top)}body{padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}
@media(max-width:760px){nav{padding-bottom:calc(6px + env(safe-area-inset-bottom))}body{padding-bottom:calc(70px + env(safe-area-inset-bottom))}.toast{bottom:calc(86px + env(safe-area-inset-bottom))}}
</style>""")
# funciones que en Claude daba la plataforma
r('<button id="csv" hidden>', '<p class="s">Todo lo que escribes está solo en este aparato. Guarda una copia de vez en cuando, y siempre antes de cambiar de teléfono.</p><p class="s">Versión VERSIONAPP</p><button id="copia">Guardar una copia</button><button id="recu">Recuperar una copia</button><input type="file" id="recuf" hidden><button id="csv" hidden>')
s, n = re.subn(r"const AV='[^']*';", "const AV=navigator.standalone===false?'Para instalarla: toca Compartir y luego «Añadir a pantalla de inicio». Hazlo antes de anotar nada, porque la app instalada empieza vacía.':'';", s); assert n == 1
i = s.index('<script'); s = s[:i] + '''<script>window.claude={use:async n=>n!=='downloads'?null:{save:async({filename,data})=>{const t=filename.endsWith('.csv')?'text/csv':'application/json';const f=new File([data],filename,{type:t});if('standalone'in navigator&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')throw e}return}const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1e4)}}};
if('serviceWorker'in navigator&&location.protocol!=='file:'){const s=navigator.serviceWorker,h=!!s.controller;s.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{}))).catch(()=>{});s.addEventListener('controllerchange',()=>h&&window.hayNueva?.())}</script>
''' + s[i:]
r('pintar();abrir();\n', open(f'{R}/extra.js').read() + 'pintar();abrir();\n')
assert 'https://' not in s.replace('http://www.w3.org', ''), re.findall(r'https://[^"\' )]+', s)
os.makedirs(f'{W}/fuentes', exist_ok=True)
open(f'{W}/index.html', 'w').write(s)
for f in os.listdir(f'{R}/fuentes'): shutil.copy(f'{R}/fuentes/{f}', f'{W}/fuentes/{f}')
json.dump({'name': 'Presupuesto en calma', 'short_name': 'Presupuesto', 'lang': 'es', 'start_url': 'index.html', 'scope': './', 'display': 'standalone', 'background_color': '#fbf4f1', 'theme_color': '#e9c8c0',
           'icons': [{'src': f'icono-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': u} for n in (192, 512) for u in ('any', 'maskable')]}, open(f'{W}/app.webmanifest', 'w'), ensure_ascii=False)
F = ['index.html', 'app.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'] + [f'fuentes/{a}.woff2' for *_, a in fs]
s = s.replace('VERSIONAPP', hashlib.sha256(s.encode()).hexdigest()[:6]); open(f'{W}/index.html', 'w').write(s)
h = hashlib.sha256(b''.join(open(f'{W}/{f}', 'rb').read() for f in F)).hexdigest()[:10]
open(f'{W}/sw.js', 'w').write(open(f'{R}/sw.js').read().replace('VERSION', h).replace('ARCHIVOS', json.dumps(F)))

print('listo', h)
