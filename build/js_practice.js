/* ===================== 실전 연습장 (08 감정 세기 편) ===================== */
function practice(){tpl();var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'assemble');
  assemble();guessDesk();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 세기 조립대: 목표(감정 × 세기)마다 판정 규칙 */
var ASM={smile:['약한 기쁨 · 미소','joy',2,'moa',function(v){return [['입꼬리 살짝(0.2~0.6)',v.mC>=0.2&&v.mC<=0.6],['입은 다묾(0.1 미만)',v.mO<0.1],['눈은 그대로(0.85 이상)',v.open>=0.85],['눈물·땀 없음',v.tear===0&&v.sweat===0]];}],
 glare:['중간 분노 · 노려봄','anger',5,'doctor',function(v){return [['눈썹 안쪽 내림(−0.5 이하)',v.bIn<=-0.5],['미간 모음(0.5 이상)',v.bGap>=0.5],['눈 크게(1.0 이상)',v.open>=1.0],['입은 크게 열지 않음(0.3 미만)',v.mO<0.3]];}],
 anxious:['약한 공포 · 불안','fear',2,'moa',function(v){return [['눈썹 안쪽 올림(0.3 이상)',v.bIn>=0.3],['눈썹 꼬리 그대로(−0.4~0.15)',v.bOut>=-0.4&&v.bOut<=0.15],['눈 크게(1.05 이상)',v.open>=1.05],['입 다묾·입꼬리 살짝 내림',v.mO<0.15&&v.mC<=0&&v.mC>=-0.5]];}],
 sob:['강한 슬픔 · 오열','sad',9,'haru',function(v){return [['눈썹 안쪽 크게 올림(0.6 이상)',v.bIn>=0.6],['눈 질끈(0.3 이하)',v.open<=0.3],['입 크게 벌림(0.5 이상)',v.mO>=0.5],['입꼬리 내림(−0.2 이하)',v.mC<=-0.2]];}]};
function assemble(){var S=document.getElementById('assemble');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,A=ASM[tk];var v={};['bIn','bOut','bGap','open','gy','mC','mO','tear','sweat'].forEach(function(n){v[n]=+q(n).value;});var it=A[4](v);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;
    board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'맞음':'아직',x[1]];}));
    var s=sv(S,'.g1',430,320,'내 얼굴');face(s,215,140,80,{bIn:v.bIn,bOut:v.bOut,bGap:v.bGap,open:v.open,cc:1,gy:v.gy,mC:v.mC,mO:v.mO,teeth:v.mO>=0.5?1:0,tear:v.tear,sweat:v.sweat},{mark:MK[A[3]]});lab(s,215,312,'내 얼굴');
    var s2=sv(S,'.g2',360,320,'목표 견본');face(s2,180,140,80,intens(A[1],A[2]),{mark:MK[A[3]]});lab(s2,180,312,'목표: '+A[0]+(hit[tk]?' ✓':''));
    var M=[!!hit.smile,!!hit.sob,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','목표: '+A[0]+'. 맞은 항목 '+it.filter(function(x){return x[1];}).length+' / 4.'],['moa','e10','모아',all?'평가단이 '+A[0]+'(으)로 읽었어요!':'아직 맞지 않은 부품이 있어요. 위 판에서 빨간 줄을 보세요.'],['fruitfly','e09','초파리',{smile:'약한 기쁨은 입꼬리 두 끝만. 입은 다물어.',glare:'노려봄은 눈썹 머리를 눈에 붙이고 눈은 크게.',anxious:'불안은 눈을 크게, 눈썹 꼬리는 그대로.',sob:'오열은 얼굴이 무너져. 눈을 질끈, 입을 크게.'}[tk]]]);}
  wire(S,upd);upd();}

/* 감정 감별대: 무작위 얼굴의 감정과 세기를 맞히기 */
function guessDesk(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+3);var TT=[2,5,9];var cur=null,pe=null,pl=null,streak=0,seenE={},both=0,wrong=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+EMOK.map(function(e){return '<button type="button" data-e="'+e+'">'+EMN[e]+'</button>';}).join('')+'</div><div class="opts lrow" style="margin-top:6px">'+[0,1,2].map(function(j){return '<button type="button" data-l="'+j+'">'+LVK[j]+'</button>';}).join('')+'</div>';
  function next(){var e=EMOK[Math.floor(r()*6)],j=Math.floor(r()*3);cur=[e,j];pe=null;pl=null;box.querySelectorAll('button').forEach(function(b){b.classList.remove('on','ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',430,300,'맞힐 얼굴');var m=['moa','haru','doctor','sia'][Math.floor((EMOK.indexOf(cur[0])+cur[1])%4)];face(s,215,130,80,intens(cur[0],TT[cur[1]]),{mark:MK[m]});S.querySelector('.g1').setAttribute('data-ans',cur[0]+','+cur[1]);upd();}
  function judge(){if(pe==null||pl==null)return;touched=true;var okE=pe===cur[0],okL=+pl===cur[1];if(okE){streak++;seenE[cur[0]]=1;if(okL)both++;}else{streak=0;wrong++;}
    box.querySelectorAll('[data-e]').forEach(function(b){if(b.dataset.e===pe)b.classList.add(okE?'ok':'no');});box.querySelectorAll('[data-l]').forEach(function(b){if(b.dataset.l===pl)b.classList.add(okL?'ok':'no');});
    var said='정답: '+EMN[cur[0]]+' · '+LVK[cur[1]]+' ('+LVN[cur[0]][cur[1]]+')';upd(said);setTimeout(next,600);}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){pe=b.dataset.e;box.querySelectorAll('[data-e]').forEach(function(x){x.classList.toggle('on',x===b);});judge();});});
  box.querySelectorAll('[data-l]').forEach(function(b){b.addEventListener('click',function(){pl=b.dataset.l;box.querySelectorAll('[data-l]').forEach(function(x){x.classList.toggle('on',x===b);});judge();});});
  function upd(said){var n=Object.keys(seenE).length;board(S.querySelector('.board'),[['감정 연속 정답',streak,streak>=3],['맞힌 감정',n+' / 6',n===6],['세기까지 맞힘',both,both>=5],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n===6,both>=5];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',360,200,'맞힌 감정');EMOK.forEach(function(e,i){el('rect',{x:16+(i%3)*112,y:20+Math.floor(i/3)*88,width:102,height:72,rx:8,fill:seenE[e]?'#e8f6ec':'#f2f4f7',stroke:seenE[e]?C.green:'#d5dbe2'},s2);ktxt(s2,67+(i%3)*112,62+Math.floor(i/3)*88,EMN[e]+(seenE[e]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','박사',said||'감정 하나, 세기 하나를 고르세요. 열쇠 신호부터 보세요.'],['haru','e10','하루','눈 크기·눈썹 머리·입꼬리 순서로 보면 쉬워요.'],['fruitfly','e09','초파리','세기는 번짐을 봐. 고개·손이 움직이면 강이야.']]);}
  next();}

/* 감정 문장 공방 */
var XK=['emo','lv','key','spread','light','who','frame'],XN={emo:'감정',lv:'세기',key:'열쇠 부품',spread:'번짐·금지',light:'빛',who:'인물·고정값',frame:'구도·배경'};
var KEYOK={joy:'lowlid',anger:'innerdown',sad:'innerup',surprise:'arch',fear:'wide',disgust:'narrow'};
var KEYTXT={lowlid:'lower eyelids lifted by the cheeks, outer brow tips lowered, mouth corners pulled up',innerdown:'inner brows pressed down onto the eyes, eyes wide, furrow lines',innerup:'inner ends of the brows raised and drawn together, mouth corners down',arch:'brows arched high far above the eyes, small irises, jaw dropped',wide:'eyes WIDE with white around small irises, worried slanted brows with furrow',narrow:'eyes narrowed with a curved line beneath, furrow, upper lip raised, chin crease'};
function wsPrompt(o){var L=[],score=0,miss=[],warn=[];
  if(o.emo){score++;L.push('Emotion: '+({joy:'joy',anger:'anger',sad:'sadness',surprise:'surprise',fear:'fear',disgust:'disgust'}[o.emo])+'.');}else miss.push('감정');
  if(o.lv!==''){score++;L.push('Intensity: '+INTW[+o.lv]+'.');}else miss.push('세기');
  if(o.key){score++;L.push('Key parts: '+KEYTXT[o.key]+'.');if(o.emo&&KEYOK[o.emo]!==o.key)warn.push('열쇠 부품이 '+EMN[o.emo]+'와 맞지 않습니다 — 이웃 감정으로 읽힐 수 있어요.');}else miss.push('열쇠 부품');
  if(o.spread){score++;L.push(o.spread==='forbid'?'DO NOT: no teeth, no tears, no open mouth.':o.spread==='spread'?'SPREAD: head and hands move (tilted head, hands to the face).':'(no extra movement)');
    if(o.lv==='0'&&o.spread==='spread')warn.push('약한 세기에 번짐을 넣으면 세기가 올라갑니다.');if(o.lv==='2'&&o.spread==='forbid')warn.push('강한 세기에 금지 줄을 넣으면 세기가 눌립니다.');}else miss.push('번짐·금지');
  if(o.light){score++;L.push(o.light==='match'?'Lighting: shadows placed to fit the emotion.':o.light==='under'?'Lighting: from below the chin.':'Lighting: soft even light.');if(o.light==='under'&&(o.emo==='joy'||o.emo==='sad')&&o.lv!=='2')warn.push('아래 빛은 '+EMN[o.emo]+'를 불길하게 바꿉니다(의도가 아니라면 빼세요).');}else miss.push('빛');
  if(o.who){score++;L.push(o.who==='haru'?'Character: Haru (adult in her twenties) — EXACTLY TWO hair buns, ONE navy streak in the CENTER of the bangs; attach the reference sheet.':'Character: Haru.');if(o.who==='name')warn.push('이름만 적으면 강한 표정에서 고정값이 흔들립니다.');}else miss.push('인물');
  if(o.frame){score++;L.push(o.frame==='bust'?'Bust portrait, plain white background.':'(framing not set)');}else miss.push('구도');
  return {text:L.join('\n'),score:score,miss:miss,warn:warn};}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  var SEL={emo:[['','(고르기)']].concat(EMOK.map(function(e){return [e,EMN[e]];})),lv:[['','(고르기)'],['0','약'],['1','중'],['2','강']],key:[['','(고르기)'],['lowlid','아래 눈꺼풀·입꼬리'],['innerdown','눈썹 머리 내림·눈에 붙음'],['innerup','눈썹 머리 올림(八자)'],['arch','세 개의 산·작은 검은자'],['wide','큰 눈 + 八자 + 미간'],['narrow','가는 눈 + 세 점']],
    spread:[['','(고르기)'],['forbid','금지 줄(이·눈물·벌린 입 없음)'],['none','그대로'],['spread','번짐(고개·손)']],light:[['','(고르기)'],['flat','고른 빛'],['match','감정에 맞는 그림자'],['under','아래에서 오는 빛']],who:[['','(고르기)'],['haru','하루(고정값 + 기준 시트)'],['name','이름만']],frame:[['','(고르기)'],['bust','가슴 위, 흰 배경'],['none','(적지 않음)']]};
  box.innerHTML=XK.map(function(k){return '<label>'+XN[k]+' <select name="'+k+'">'+SEL[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]');var hitA=false,hitB=false;
  function get(){var o={};XK.forEach(function(k){o[k]=S.querySelector('[name='+k+']').value;});return o;}
  function upd(e){if(e)touched=true;var o=get(),r=wsPrompt(o);var add=job.value==='edit'?'\nInpaint ONLY the brows, eyes, mouth and cheeks; keep the hair buns, navy streak, clothes and framing unchanged.':job.value==='sheet'?'\nMatch the framing of the other portraits in the 18-expression sheet.':'';S.querySelector('.g1 pre').textContent=r.text+add;
    var need={key:o.who==='haru'&&o.frame==='bust',edit:o.who==='haru'&&!!o.emo,sheet:o.who==='haru'&&o.lv!==''&&o.frame==='bust'}[job.value];
    if(touched&&o.emo==='sad'&&o.lv==='0'&&o.key==='innerup'&&o.spread==='forbid')hitA=true;
    if(touched&&o.emo==='fear'&&o.lv==='2'&&o.key==='wide'&&o.spread==='spread'&&o.light==='match')hitB=true;
    board(S.querySelector('.board'),[['점검표',r.score+' / 7',r.score===7],['요청 상황 맞춤',need?'맞음':'부족',need],['충돌 경고',r.warn.length+'개',r.warn.length===0],['약한 슬픔·강한 공포',(hitA?'슬픔 ✓ ':'슬픔 · ')+(hitB?'공포 ✓':'공포'),hitA&&hitB]]);
    var s=sv(S,'.g2',360,300,'문장대로 그린 견본');var em=o.emo||'joy',t=o.lv===''?5:[2,5,9][+o.lv];var p=o.emo?intens(em,t):FP();if(o.emo&&o.key&&KEYOK[em]!==o.key)p=ext(p,{open:o.key==='wide'?1.3:o.key==='narrow'?0.55:p.open});if(o.light==='under')p.under=0.6;face(s,180,130,74,p,{mark:o.who==='haru'?'haru':''});
    var M=[r.score===7&&r.warn.length===0,hitA,hitB];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','요청 상황: '+job.options[job.selectedIndex].text+'. '+(need?'필요한 조각이 들어 있다.':'이 상황에 꼭 필요한 조각이 빠졌다(인물·고정값과 구도부터).')],['haru','e10','하루','점검표 '+r.score+' / 7'+(r.miss.length?', 빠진 것: '+r.miss.join(', '):'!')],['fruitfly','e09','초파리',r.warn.length?r.warn[0]:'충돌 없음. 조각이 서로 맞아.']]);}
  wire(S,upd);var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='복사했습니다';},function(){cp.textContent='직접 선택해 복사하세요';});});upd();}

/* 진단 데스크 */
var DESK_CA=['① 열쇠 신호 빠짐(큰 눈)','① 열쇠 신호 바뀜(가는 눈)','② 입꼬리 방향 반대','② 입꼬리 좌우 비대칭','③ 세기가 너무 셈','③ 얼굴 세기 약함(눈물만)','④ 빛·기호 빠짐','⑤ 고정값 흔들림'];
var DESK_SYM=['겁에 질린 얼굴을 부탁했는데 눈이 반쯤 감겨 슬퍼 보인다','역겨운 얼굴을 부탁했는데 눈을 부릅뜨고 정면을 노려본다','소리치는 격노인데 입꼬리가 올라가 크게 웃는 것 같다','반가운 미소인데 한쪽 입꼬리만 올라가 비웃는 것 같다','차분한 장면의 살짝 미소인데 이가 보이게 활짝 웃는다','오열 장면인데 얼굴은 잔잔하고 눈물만 폭포처럼 흐른다','정전된 복도의 공포 장면인데 밝은 정면 빛에 그림자가 없다','표정 세 장 중 한 장은 번이 하나, 한 장은 남색 줄이 없다'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='증상: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});upd();}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 종류',n+' / 8',n===8],['맞힘',right,right>0],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=sv(S,'.g2',360,200,'맞힌 실패 종류');CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    var F=FCASE[cur][3];var s1=sv(S,'.g1',430,240,'증상 얼굴');face(s1,215,110,72,ext(intens(F.e,F.t||5),F.p),{mark:F.m,body:false});
    say(S.querySelector('.talk'),[['doctor','e10','박사','순서: ① 감정 → ② 부품 방향 → ③ 세기 → ④ 빛·기호 → ⑤ 고정값.'],['sia','e10','시아','연속 '+streak+'개, 맞힌 종류 '+n+' / 8이에요.'],['x2','e09','평가단 X2',wrong?'틀린 건 8부 실패 카드에서 다시 보세요.':'아직 틀린 게 없어요!']]);}
  next();}

/* 빈 표정 시트 18장 (practice/sheet.html) */
var SHEET_TXT={joy:[['그대로','그대로(눈 안 웃음)','입꼬리만','없음'],['꼬리 내림','아래 눈꺼풀 올림','입꼬리·살짝 벌림','옅은 홍조'],['꼬리 내림','반달로 감김','크게 벌림·입꼬리 위','고개 젖힘·손·반짝']],
 anger:[['머리 조금 내림','보통','꽉 다묾','없음'],['머리 내림·눈에 붙음','흰자 넓게','한쪽 송곳니','미간 주름 길게'],['머리 내림','작은 검은자','외침·입꼬리 아래','몸 앞으로·그림자']],
 sad:[['머리 조금 올림','시선 아래','작게 다묾','고개 숙임'],['머리 올림(八자)','눈물 맺힘','꼭 다묾·이 악묾','(눈물 한 방울)'],['머리 크게 올림','질끈 감음','옆으로 크게 벌림','코·볼 붉음·눈물 두 줄']],
 surprise:[['양쪽 올림','조금 크게·대상 쪽','다묾','없음'],['높이 둥글게','작은 검은자','턱 내려 세로로','얼굴 길어짐'],['높이','작은 검은자','크게 벌림','몸 뒤로·손·머리카락']],
 fear:[['머리 모음·꼬리 그대로','크게·시선 피함','입꼬리 비스듬히','땀 한 방울'],['八자·미간','한쪽 질끈·곁눈','떨리는 입','고개 돌림'],['깊은 미간','동심원·크게','옆으로 당김','손으로 볼·핏기 없음']],
 disgust:[['조금 모음','반쯤 뜬 눈·피함','다묾','땀 한 방울'],['미간 주름','가늘게·눈 밑 곡선','윗입술 들림·턱 주름','고개 비킴'],['깊은 주름','가늘게 치켜뜸','이 악물어 드러냄','어깨 움츠림·손으로 입']]};
function tpl(){var T=document.getElementById('tpl');if(!T)return;var sheet=T.querySelector('.tsheet');var mode='blank';var TT=[2,5,9];
  function render(){sheet.innerHTML='';EMOK.forEach(function(e){[0,1,2].forEach(function(j){var d=document.createElement('div');d.className='tcut';
      var svg=el('svg',{viewBox:'0 0 240 200',role:'img','aria-label':EMN[e]+' '+LVK[j]+' 그림 자리'});el('rect',{x:0,y:0,width:240,height:200,fill:'#fff'},svg);
      if(mode==='sample')face(svg,120,95,52,intens(e,TT[j]),{mark:'haru',body:false});else{el('rect',{x:1,y:1,width:238,height:198,fill:'#fff',stroke:'#3a3f47','stroke-width':2},svg);el('ellipse',{cx:120,cy:100,rx:52,ry:62,fill:'none',stroke:'#d5dbe2','stroke-dasharray':'5 5','stroke-width':1.5},svg);ln(svg,68,104,172,104,{stroke:'#e3e8ee',w:1});ln(svg,120,38,120,162,{stroke:'#e3e8ee',w:1});ktxt(svg,8,18,EMN[e]+' · '+LVK[j],{size:12,fill:'#9aa5b1'});}
      d.appendChild(svg);var labs=['표정','눈썹','눈','입','번짐·기호'];var vals=mode==='sample'?[EMN[e]+' '+LVK[j]+' · '+LVN[e][j]].concat(SHEET_TXT[e][j]):['','','','',''];
      d.insertAdjacentHTML('beforeend',labs.map(function(l,k){return '<div class="trow'+(k?' small':'')+'"><b>'+l+'</b><span>'+vals[k]+'</span></div>';}).join(''));sheet.appendChild(d);});});}
  T.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.mode;T.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===b);});
    var f=T.querySelector('.thead');f.querySelectorAll('[data-sample]').forEach(function(x){x.textContent=mode==='sample'?x.dataset.sample:'';});render();});});
  var pr=T.querySelector('[data-print]');if(pr)pr.addEventListener('click',function(){window.print();});render();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='복사했습니다';},function(){b.textContent='직접 선택해 복사하세요';});else b.textContent='직접 선택해 복사하세요';});
