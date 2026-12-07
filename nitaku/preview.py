import json,asyncio,base64,sys,os
from ep import build;from script import L
ep=build()
if os.path.exists('timing.json') and '--fake' not in sys.argv: tm=json.load(open('timing.json'))
else:
    st=[];du=[];t=0.4
    for l in L:
        d=max(1.2,len(l[1])/7.0);st.append(t);du.append(d);t+=d+(4.0 if False else 0.3)
    tm={'starts':st,'durs':du}
ids=[a for a in sys.argv[1:] if not a.startswith('--')]
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await br.new_page(viewport={'width':1080,'height':1920});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+os.path.abspath('render.html'));await pg.evaluate('([e,t])=>setup(e,t)',[ep,tm])
        for a in ids:
            k,fr=(a.split('@')+['0.7'])[:2];k=int(k);t=tm['starts'][k]+tm['durs'][k]*float(fr)
            d=await pg.evaluate('([t])=>shot(t,0.85)',[t]);open(f'pv_{a}.jpg','wb').write(base64.b64decode(d.split(',',1)[1]))
        print(errs[:3]);await br.close()
asyncio.run(main())
