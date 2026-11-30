# 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio
from playwright.async_api import async_playwright
async def setr(page,sc,name,v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",[sc,name,v])
async def done(page,sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))",sc)
TARGETS={'smile':dict(bIn=0,bOut=0,bGap=0,open=1,gy=0,mC=0.4,mO=0,tear=0,sweat=0),
 'glare':dict(bIn=-0.8,bOut=0.4,bGap=0.8,open=1.1,gy=0,mC=-0.3,mO=0,tear=0,sweat=0),
 'anxious':dict(bIn=0.5,bOut=-0.1,bGap=0.3,open=1.2,gy=0,mC=-0.3,mO=0,tear=0,sweat=1),
 'sob':dict(bIn=0.85,bOut=-0.3,bGap=0.4,open=0.2,gy=0,mC=-0.5,mO=0.7,tear=2,sweat=0)}
EMOK=['joy','anger','sad','surprise','fear','disgust']
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        page=await b.new_page();await page.route('**/fonts.g*/**',lambda r: r.abort())
        errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#assemble");await page.wait_for_timeout(800)
        r0=await done(page,'assemble');print('assemble before',r0);ok&=not any(r0)
        for t,vals in TARGETS.items():
            await setr(page,'assemble','target',t)
            for n,v in vals.items(): await setr(page,'assemble',n,v)
        r=await done(page,'assemble');print('assemble after',r);ok&=all(r)
        await page.click('.tabs button[data-t=guess]')
        r0=await done(page,'guess');print('guess before',r0);ok&=not any(r0)
        for _ in range(40):
            ans=await page.get_attribute('#guess .g1','data-ans');e,l=ans.split(',')
            await page.click(f'#guess [data-e={e}]');await page.click(f'#guess [data-l="{l}"]');await page.wait_for_timeout(650)
        r=await done(page,'guess');print('guess after',r);ok&=all(r)
        await page.click('.tabs button[data-t=workshop]')
        r0=await done(page,'workshop');print('workshop before',r0);ok&=not any(r0)
        for vals in (dict(emo='sad',lv='0',key='innerup',spread='forbid',light='match',who='haru',frame='bust'),dict(emo='fear',lv='2',key='wide',spread='spread',light='match',who='haru',frame='bust')):
            for n,v in vals.items(): await setr(page,'workshop',n,v)
        r=await done(page,'workshop');print('workshop after',r);ok&=all(r)
        await page.click('.tabs button[data-t=desk]')
        SYM=['반쯤 감겨','부릅뜨고','크게 웃는 것','비웃는','활짝 웃는다','눈물만 폭포','밝은 정면 빛','번이 하나']
        CA=['① 열쇠 신호 빠짐(큰 눈)','① 열쇠 신호 바뀜(가는 눈)','② 입꼬리 방향 반대','② 입꼬리 좌우 비대칭','③ 세기가 너무 셈','③ 얼굴 세기 약함(눈물만)','④ 빛·기호 빠짐','⑤ 고정값 흔들림']
        r0=await done(page,'desk');print('desk before',r0);ok&=not any(r0)
        for _ in range(60):
            sym=await page.text_content('#desk .sym');k=[i for i,s in enumerate(SYM) if s in sym][0]
            await page.click(f"#desk .deskopts button:text-is('{CA[k]}')");await page.wait_for_timeout(560)
        r=await done(page,'desk');print('desk after',r);ok&=all(r)
        await page.goto("http://localhost:8765/practice/sheet.html");await page.wait_for_timeout(600)
        n=await page.evaluate("document.querySelectorAll('.tsheet .tcut').length");print('sheet cells',n);ok&=n==18
        await page.click('[data-mode=sample]');await page.wait_for_timeout(200)
        t=await page.text_content('.tsheet');good='오열' in t and '경멸' not in t and '환희' in t;print('sheet sample',good);ok&=good
        print('errors',errs);ok&=not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
