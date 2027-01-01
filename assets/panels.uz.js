/* 구조 먼저 그리기 연구실 08 · 감정 세기 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Tajriba rasmi: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Tajriba rasmi: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
/* ===================== 표정 엔진 (매개변수 얼굴, SVG) =====================
   한 얼굴을 눈썹·눈·입·기호 값으로 그린다. 모든 실험 패널이 이 엔진을 쓴다. 08편: 세기(0~10)와 번짐을 더했다. */
var FC={ink:'#2a2f3a',hair:'#3d4250',skin:'#fff6ef',iris:'#2b3550',lip:'#8a3442',blush:'#f28c9b',sweat:'#7cc4ec',tear:'#5aa9e6',shadow:'#5b5f80'};
var NEUTRAL={spark:0,bIn:0,bOut:0,bGap:0,bAsym:0,open:1,low:0,cc:1,pupil:1,hl:1,gx:0,gy:0,eyeAsym:0,mC:0,mO:0,mW:1,wave:0,teeth:0,pout:0,mAsym:0,blush:0,lines:0,sweat:0,sweatLen:0.5,tear:0,dark:0,tilt:0,pitch:0,furrow:0,noseWr:0,shake:0,steam:0,under:0,hand:'',puff:0,tongue:0};
function FP(o){var p={};for(var k in NEUTRAL)p[k]=NEUTRAL[k];if(o)for(var j in o)p[j]=o[j];return p;}
/* 기본 감정 여섯(+무표정)과 이 편에서 쓰는 복합 표정. 값은 설명용 예시값 */
var EMO6={
 neutral:['ifodasiz',{}],
 joy:['quvonch',{bIn:0.2,bOut:0.1,open:0.75,low:0.7,mC:0.9,mO:0.35,blush:0.15}],
 anger:['gʻazab',{bIn:-0.9,bOut:0.45,bGap:0.9,open:1.05,low:0.2,mC:-0.5,mO:0.25,teeth:1,pupil:0.7}],
 sad:['qaygʻu',{bIn:0.85,bOut:-0.5,open:0.7,mC:-0.75,mO:0.05,gy:0.5}],
 surprise:['hayrat',{bIn:0.9,bOut:0.85,open:1.3,pupil:0.72,mO:0.7,mW:0.7}],
 fear:['qoʻrquv',{bIn:0.9,bOut:0.15,bGap:0.5,open:1.3,pupil:0.6,mO:0.45,mC:-0.4,mW:1.15,wave:0.3,sweat:1}],
 disgust:['nafrat',{bIn:-0.5,bOut:-0.2,bGap:0.6,open:0.6,low:0.6,mC:-0.6,mAsym:0.5,noseWr:0.6}]};
var EMOK=['joy','anger','sad','surprise','fear','disgust'];
var MIXK=['bIn','bOut','bGap','open','low','pupil','mC','mO','mW','wave','teeth','mAsym','blush','sweat','noseWr','gy'];
function mixFace(a,b,w){var A=FP(EMO6[a][1]),B=FP(EMO6[b][1]),p=FP();MIXK.forEach(function(k){p[k]=w*A[k]+(1-w)*B[k];});p.teeth=p.teeth>0.5?1:0;p.sweat=Math.round(p.sweat);return p;}
var NAMED={
 neutral:['ifodasiz',{}],joy:EMO6.joy,anger:EMO6.anger,sad:EMO6.sad,surprise:EMO6.surprise,fear:EMO6.fear,disgust:EMO6.disgust,
 trust:['Ishonch · qabul qilish',{bIn:0.15,bOut:0.05,open:0.85,low:0.4,mC:0.45}],
 doki:['Yurak urishi',{bIn:0.35,bOut:0,open:0.9,low:0.3,mC:0.3,blush:0.6,lines:3,gx:0.5}],
 dokit:['Yurak uvishi',{bIn:0.8,bOut:0.6,open:1.2,pupil:0.85,hl:2,mO:0.35,mW:0.7,blush:0.6,lines:4,sweat:1}],
 longing:['Mehr toʻla sogʻinch',{bIn:0.75,bOut:-0.35,open:0.8,mC:-0.15,mO:0.12,blush:0.5,lines:2,hl:2}],
 happytear:['Sevinch yigʻisi',{bIn:0.4,bOut:0.1,open:0.45,low:0.8,mC:0.8,mO:0.4,blush:0.5,lines:2,tear:1}],
 shy:['Uyalish',{bIn:0.45,bOut:-0.1,open:0.75,mC:0.15,blush:0.5,lines:2,gx:-0.7,wave:0.3,mW:0.7}],
 shame:['Uyalish',{bIn:0.7,bOut:-0.2,open:0.8,low:0.3,mC:0.2,mO:0.15,blush:0.95,lines:6,gx:-0.6,wave:0.7,sweat:1}],
 pout:['Arazlash',{bIn:-0.5,bOut:0.3,open:0.8,mC:-0.2,pout:1,puff:1,blush:0.4,lines:2,gx:-0.8}],
 eager:['Hayajonli orziqish',{bIn:0.6,bOut:0.5,open:1.2,low:0.2,pupil:1.05,hl:3,mC:0.7,mO:0.5,blush:0.4,lines:2}],
 serious:['Jiddiylik',{bIn:-0.45,bOut:0.2,open:0.95,mC:-0.2}],
 confident:['Ishonch',{bIn:-0.35,bOut:0.3,open:0.95,low:0.15,mC:0.8,mO:0.35,teeth:1}],
 bluff:['Mahmadonalik',{bIn:-0.2,bOut:0.4,bGap:0.55,open:0.95,mC:0.6,mO:0.4,teeth:1,sweat:1,wave:0.25}],
 think:['Qiynalish',{bIn:0.4,bOut:-0.2,bGap:0.45,open:0.85,gy:-0.8,gx:0.5,mC:-0.15,hand:'chin'}],
 panic:['Sarosima',{bIn:0.85,bOut:0.3,open:1.25,pupil:0.65,mO:0.5,mC:-0.3,wave:0.4,sweat:2}],
 dodge:['Gapni chalgʻitish',{bIn:0.5,bOut:0.4,open:0.9,gy:-0.8,gx:0.8,mC:0.45,mO:0.3,wave:0.4,sweat:2}],
 doubt:['Shubha',{bIn:-0.4,bOut:0.15,bGap:0.5,open:0.55,eyeAsym:0.5,mC:-0.35}],
 scheme:['Yashirin niyat',{bIn:-0.25,bOut:0.35,bAsym:0.5,open:0.7,low:0.5,mC:0.4,mAsym:0.6,pitch:-0.3}],
 scorn:['Mensimaslik',{bIn:0.2,bOut:-0.1,bAsym:-0.4,open:0.65,low:0.4,gy:0.6,mC:0.6,mO:0.25,mAsym:0.4,teeth:1,pitch:0.7}],
 sleepy:['Uyqusirash',{bIn:0.1,bOut:-0.25,open:0.25,mO:0.12,tilt:8}],
 hot:['Issiq',{bIn:0.5,bOut:-0.3,open:0.6,mC:-0.3,mO:0.3,mW:1.1,sweat:3,sweatLen:1,blush:0.5,steam:1}],
 cold:['Sovuq',{bIn:0.3,bGap:0.7,open:0.55,mO:0.2,mW:0.6,teeth:1,wave:0.6,blush:0.4,shake:1}],
 sick:['Tobi yoʻqlik',{bIn:0.65,bOut:-0.35,bGap:0.4,open:0.55,mO:0.15,mC:-0.2,dark:0.8,sweat:1,blush:0.45,lines:3}],
 endure:['Chidash',{bIn:-0.4,bGap:0.85,open:0.15,cc:0,mC:-0.3,mO:0.2,teeth:1,noseWr:0.8,sweat:1}],
 yummy:['Mazali',{bIn:0.45,bOut:0,open:0.05,cc:1,mC:0.6,puff:1,blush:0.5,lines:2}],
 yuck:['Mazasiz',{bIn:0.3,bOut:-0.3,bGap:0.6,open:0.35,low:0.5,mC:-0.6,mO:0.3,tongue:1,wave:0.4,sweat:1}],
 shout:['Baqirish',{bIn:-0.7,bOut:0.45,bGap:0.6,open:1.1,pupil:0.6,mO:1,mW:1.05,teeth:1,tongue:1}],
 faint:['Yiqilish',{bIn:0.6,bOut:-0.2,open:0.05,cc:0,mO:0.15,tilt:22,sweat:1}],
 asleep:['Uyqu',{bIn:0,bOut:-0.1,open:0.05,cc:-1,mO:0.08,tilt:10}]};
function classify(p,keys){keys=keys||Object.keys(NAMED);var W={bIn:1.2,bOut:0.8,bGap:1,open:1.2,low:1,mC:1.4,mO:1,pupil:0.6,blush:0.8,lines:0.1,sweat:0.4,tear:0.8,wave:0.5,pout:0.8,gx:0.3,gy:0.3,mAsym:0.6,teeth:0.4,pitch:0.6,dark:0.6,cc:0.15};
  var best=null,bd=1e9;keys.forEach(function(k){var q=FP(NAMED[k][1]);var d=0;for(var j in W)d+=W[j]*Math.pow((p[j]||0)-(q[j]||0),2);if(d<bd){bd=d;best=k;}});return [best,NAMED[best][0],Math.sqrt(bd)];}
var FID=0;
function face(s,cx,cy,R,p,o){o=o||{};p=FP(p);var col=o.ink||FC.ink,hair=o.hair||FC.hair,skin=o.skin||FC.skin;var id='f'+(++FID);
  var g=el('g',{transform:'rotate('+f2(p.tilt||0,1)+' '+f2(cx,1)+' '+f2(cy+0.9*R,1)+')'},s);var dy=-(p.pitch||0)*0.12*R;
  // 목·어깨
  if(o.body!==false){pth(g,'M'+P2(cx-0.3*R,cy+0.8*R)+' L'+P2(cx-0.32*R,cy+1.35*R)+' Q'+P2(cx-0.8*R,cy+1.42*R)+' '+P2(cx-1.25*R,cy+1.7*R),{stroke:col,w:R*0.025});pth(g,'M'+P2(cx+0.3*R,cy+0.8*R)+' L'+P2(cx+0.32*R,cy+1.35*R)+' Q'+P2(cx+0.8*R,cy+1.42*R)+' '+P2(cx+1.25*R,cy+1.7*R),{stroke:col,w:R*0.025});
    if(o.collar)pth(g,'M'+P2(cx-0.32*R,cy+1.35*R)+' L'+P2(cx,cy+1.62*R)+' L'+P2(cx+0.32*R,cy+1.35*R),{stroke:col,w:R*0.02});}
  // 뒷머리
  el('path',{d:'M'+P2(cx-1.08*R,cy+0.95*R)+' C'+P2(cx-1.25*R,cy-0.9*R)+' '+P2(cx-0.6*R,cy-1.35*R)+' '+P2(cx,cy-1.32*R)+' C'+P2(cx+0.6*R,cy-1.35*R)+' '+P2(cx+1.25*R,cy-0.9*R)+' '+P2(cx+1.08*R,cy+0.95*R)+' Z',fill:hair,stroke:col,'stroke-width':R*0.02},g);
  // 귀·얼굴
  [-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*0.98*R,cy:cy+0.12*R+dy*0.5,rx:0.1*R,ry:0.17*R,fill:skin,stroke:col,'stroke-width':R*0.02},g);});
  var fpath='M'+P2(cx-R,cy-0.05*R)+' C'+P2(cx-R,cy-1.15*R)+' '+P2(cx+R,cy-1.15*R)+' '+P2(cx+R,cy-0.05*R)+' C'+P2(cx+R,cy+0.6*R)+' '+P2(cx+0.45*R,cy+1.02*R)+' '+P2(cx,cy+1.08*R)+' C'+P2(cx-0.45*R,cy+1.02*R)+' '+P2(cx-R,cy+0.6*R)+' '+P2(cx-R,cy-0.05*R)+' Z';
  el('path',{d:fpath,fill:skin,stroke:col,'stroke-width':R*0.025},g);
  var dfs=el('defs',{},g);var cpf=el('clipPath',{id:id+'c'},dfs);el('path',{d:fpath},cpf);var fg=el('g',{'clip-path':'url(#'+id+'c)'},g);
  // 볼 홍조
  if(p.blush>0.02)[-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*0.55*R,cy:cy+0.4*R+dy,rx:0.24*R*(0.7+0.5*p.blush),ry:0.12*R*(0.7+0.4*p.blush),fill:FC.blush,opacity:f2(0.15+0.45*p.blush,2)},fg);});
  for(var i=0;i<Math.round(p.lines);i++){var sd=i%2?1:-1,k=Math.floor(i/2);var bx=cx+sd*(0.42*R+k*0.075*R),by=cy+0.36*R+dy;ln(fg,bx-0.03*R,by+0.09*R,bx+0.05*R,by-0.06*R,{stroke:'#d9536a',w:R*0.018});}
  // 눈 밑 그늘
  if(p.dark>0.05)[-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.08*R+dy;for(var j=0;j<2;j++)pth(fg,'M'+P2(ex-0.2*R,ey+0.17*R+j*0.05*R)+' Q'+P2(ex,ey+0.27*R+j*0.05*R)+' '+P2(ex+0.2*R,ey+0.17*R+j*0.05*R),{stroke:FC.shadow,w:R*0.015,op:f2(0.25+0.6*p.dark,2)});});
  // 아래에서 오는 빛(위쪽이 어두워진다)
  if(p.under>0.05){var lg=el('linearGradient',{id:id+'u',x1:0,y1:0,x2:0,y2:1},dfs);el('stop',{offset:'0','stop-color':'#1b2040','stop-opacity':f2(0.55*p.under,2)},lg);el('stop',{offset:'0.55','stop-color':'#1b2040','stop-opacity':'0'},lg);el('rect',{x:cx-R,y:cy-1.1*R,width:2*R,height:2.2*R,fill:'url(#'+id+'u)'},fg);}
  // 눈
  [-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.06*R+dy,ew=0.25*R,eh=0.2*R;var op=p.open,lo=p.low;if(sd===1&&p.eyeAsym){op*=1-0.6*p.eyeAsym;lo=Math.min(1,lo+0.4*p.eyeAsym);}
    if(op<0.12){var cc=p.cc;var cy2=cc===1?ey-eh*1.1:cc===-1?ey+eh*0.9:ey+eh*0.1;pth(g,'M'+P2(ex-ew,ey)+' Q'+P2(ex,cy2)+' '+P2(ex+ew,ey),{stroke:col,w:R*0.045});if(cc===0)pth(g,'M'+P2(ex-ew*0.95,ey-eh*0.35)+' l'+P2(ew*0.35,eh*0.3),{stroke:col,w:R*0.02,op:.7});return;}
    var q=eh*op,lowY=ey+eh*0.55*(1-lo)*2-eh*0.5*lo;var up='M'+P2(ex-ew,ey+eh*0.1)+' Q'+P2(ex,ey-2*q)+' '+P2(ex+ew,ey+eh*0.1);var shape=up+' Q'+P2(ex,lowY)+' '+P2(ex-ew,ey+eh*0.1)+' Z';
    el('path',{d:shape,fill:'#fff'},g);var ci=el('clipPath',{id:id+'e'+sd},dfs);el('path',{d:shape},ci);var eg=el('g',{'clip-path':'url(#'+id+'e'+sd+')'},g);
    var ir=eh*0.95*p.pupil,ix=ex+p.gx*ew*0.5,iy=ey-q*0.3+eh*0.25+p.gy*eh*0.55;el('circle',{cx:ix,cy:iy,r:ir,fill:FC.iris},eg);el('circle',{cx:ix,cy:iy,r:ir*0.45,fill:'#111522'},eg);
    var HL=[[-0.35,-0.35,0.3],[0.3,0.3,0.15],[0.35,-0.45,0.12]];for(var hh=0;hh<Math.min(3,Math.round(p.hl));hh++)el('circle',{cx:ix+HL[hh][0]*ir,cy:iy+HL[hh][1]*ir,r:HL[hh][2]*ir,fill:'#fff'},eg);
    pth(g,up,{stroke:col,w:R*0.05});pth(g,'M'+P2(ex-ew*0.7,ey+eh*0.1+(lowY-ey-eh*0.1)*0.6)+' Q'+P2(ex,lowY)+' '+P2(ex+ew*0.7,ey+eh*0.1+(lowY-ey-eh*0.1)*0.6),{stroke:col,w:R*0.015,op:.6});});
  // 눈썹
  [-1,1].forEach(function(sd){var by=cy-0.3*R+dy,asy=-sd*p.bAsym*0.09*R;var ix=cx+sd*(0.22*R-0.1*R*p.bGap),ox=cx+sd*0.68*R;var iy=by-p.bIn*0.18*R+p.bGap*0.02*R+asy,oy=by-p.bOut*0.15*R+asy;
    pth(g,'M'+P2(ix,iy)+' Q'+P2((ix+ox)/2,Math.min(iy,oy)-0.05*R)+' '+P2(ox,oy),{stroke:hair,w:R*0.065});});
  if(p.bGap>0.45||p.furrow>0.3){var fy=cy-0.28*R+dy;[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*0.05*R,fy-0.07*R)+' q'+P2(sd*0.02*R,0.06*R)+' 0,'+f2(0.12*R,1),{stroke:col,w:R*0.016,op:.75});});}
  // 코
  if(!o.nonose)pth(g,'M'+P2(cx+0.03*R,cy+0.3*R+dy)+' l'+P2(-0.05*R,0.07*R)+' l'+P2(0.05*R,0.01*R),{stroke:col,w:R*0.02});
  if(p.noseWr>0.2)for(var nw=0;nw<2;nw++)ln(g,cx-0.06*R,cy+0.08*R+dy+nw*0.05*R,cx+0.06*R,cy+0.08*R+dy+nw*0.05*R,{stroke:col,w:R*0.014,op:.7});
  // 입
  var mx=cx,my=cy+0.64*R+dy*0.8,mw=0.25*R*p.mW*(p.pout?0.55:1);var lyL=my-p.mC*0.09*R-p.mAsym*0.07*R,lyR=my-p.mC*0.09*R+p.mAsym*0.02*R;
  function wavy(x1,y1,x2,y2,amp){var n=6,d='M'+P2(x1,y1);for(var k=1;k<=n;k++){var t=k/n,x=lerp(x1,x2,t),y=lerp(y1,y2,t)+Math.sin(t*Math.PI)*(-p.mC*0.04*R)+(k%2?amp:-amp);d+=' L'+P2(x,y);}return d;}
  if(p.mO<0.06){if(p.wave>0.15)pth(g,wavy(mx-mw,lyL,mx+mw,lyR,p.wave*0.025*R),{stroke:col,w:R*0.03});else pth(g,'M'+P2(mx-mw,lyL)+' Q'+P2(mx,my+p.mC*0.1*R)+' '+P2(mx+mw,lyR),{stroke:col,w:R*0.03});
    if(p.pout)pth(g,'M'+P2(mx-mw*0.6,my+0.04*R)+' q'+P2(mw*0.6,0.03*R)+' '+P2(mw*1.2,0),{stroke:col,w:R*0.015,op:.7});}
  else{var upY=my-p.mO*0.1*R+p.mC*0.05*R,dn=my+p.mO*0.6*R+(p.mC<0?-p.mC*0.04*R:0);var up2='M'+P2(mx-mw,lyL)+' Q'+P2(mx,upY-(p.mC>0?0.05*R:0))+' '+P2(mx+mw,lyR);if(p.wave>0.15)up2=wavy(mx-mw,lyL,mx+mw,lyR,p.wave*0.02*R);
    var shp=up2+' Q'+P2(mx,dn)+' '+P2(mx-mw,lyL)+' Z';el('path',{d:shp,fill:FC.lip,stroke:col,'stroke-width':R*0.028,'stroke-linejoin':'round'},g);
    var cm=el('clipPath',{id:id+'m'},dfs);el('path',{d:shp},cm);var mg=el('g',{'clip-path':'url(#'+id+'m)'},g);
    var tt=Math.min(lyL,lyR,upY)-0.05*R;if(p.teeth)el('rect',{x:mx-mw,y:tt,width:2*mw,height:(dn-tt)*0.3,fill:'#fff'},mg);
    if(p.mO>0.35||p.tongue)el('ellipse',{cx:mx,cy:(my+dn)/2+(dn-my)*0.3,rx:mw*0.55,ry:0.05*R+p.mO*0.07*R,fill:'#e98a95'},mg);}
  if(p.puff){var sd2=-1;pth(g,'M'+P2(cx+sd2*0.75*R,cy+0.28*R)+' Q'+P2(cx+sd2*1.12*R,cy+0.55*R)+' '+P2(cx+sd2*0.62*R,cy+0.86*R),{stroke:col,w:R*0.025});}
  // 땀·눈물·떨림·김
  for(var sw=0;sw<Math.round(p.sweat);sw++){var sx=cx+(sw===1?-0.85:0.82)*R,sy=cy-0.35*R+sw*0.28*R+dy,L=0.1*R+p.sweatLen*0.22*R;el('path',{d:'M'+P2(sx,sy)+' Q'+P2(sx+0.06*R,sy+L*0.7)+' '+P2(sx,sy+L)+' Q'+P2(sx-0.06*R,sy+L*0.7)+' '+P2(sx,sy)+'Z',fill:FC.sweat,stroke:'#3d86b8','stroke-width':R*0.012},g);}
  if(p.tear>=1)[-1,1].forEach(function(sd){var tx=cx+sd*0.62*R,ty=cy+0.14*R+dy;if(p.tear>=2){pth(g,'M'+P2(tx,ty)+' Q'+P2(tx+sd*0.04*R,ty+0.3*R)+' '+P2(tx-sd*0.02*R,ty+0.6*R),{stroke:FC.tear,w:R*0.05,op:.8});}else el('path',{d:'M'+P2(tx,ty)+' q'+P2(0.05*R,0.1*R)+' 0,'+f2(0.14*R,1)+' q'+P2(-0.05*R,-0.04*R)+' 0,'+f2(-0.14*R,1)+'Z',fill:FC.tear,stroke:'#3d86b8','stroke-width':R*0.012},g);});
  if(p.shake)[-1,1].forEach(function(sd){for(var k=0;k<2;k++)ln(g,cx+sd*(1.15+k*0.1)*R,cy-0.1*R,cx+sd*(1.15+k*0.1)*R,cy+0.25*R,{stroke:col,w:R*0.015,op:.6});});
  if(p.steam)for(var st=0;st<3;st++)pth(g,'M'+P2(cx-0.5*R+st*0.5*R,cy-1.35*R)+' q'+P2(0.08*R,-0.12*R)+' 0,'+f2(-0.24*R,1)+' q'+P2(-0.08*R,-0.12*R)+' 0,'+f2(-0.24*R,1),{stroke:'#9aa5b1',w:R*0.02});
  if(p.spark)[[-1.25,-0.9],[1.2,-0.7],[1.3,0.3],[-1.3,0.2]].forEach(function(q){var x=cx+q[0]*R,y=cy+q[1]*R,r=0.09*R;el('path',{d:'M'+P2(x,y-r)+' L'+P2(x+r*0.3,y-r*0.3)+' L'+P2(x+r,y)+' L'+P2(x+r*0.3,y+r*0.3)+' L'+P2(x,y+r)+' L'+P2(x-r*0.3,y+r*0.3)+' L'+P2(x-r,y)+' L'+P2(x-r*0.3,y-r*0.3)+'Z',fill:'#f2b705'},g);});
  // 앞머리
  el('path',{d:'M'+P2(cx-1.04*R,cy-0.05*R)+' C'+P2(cx-1.08*R,cy-1.2*R)+' '+P2(cx+1.08*R,cy-1.2*R)+' '+P2(cx+1.04*R,cy-0.05*R)+' L'+P2(cx+0.9*R,cy-0.5*R)+' L'+P2(cx+0.62*R,cy-0.55*R)+' L'+P2(cx+0.5*R,cy-0.75*R)+' L'+P2(cx+0.25*R,cy-0.58*R)+' L'+P2(cx,cy-0.72*R)+' L'+P2(cx-0.22*R,cy-0.57*R)+' L'+P2(cx-0.48*R,cy-0.74*R)+' L'+P2(cx-0.62*R,cy-0.55*R)+' L'+P2(cx-0.9*R,cy-0.5*R)+' Z',fill:hair,stroke:col,'stroke-width':R*0.02},g);
  if(o.mark==='haru'){el('rect',{x:cx-0.05*R,y:cy-1.1*R,width:0.1*R,height:0.42*R,fill:'#1e2f6e'},g);[-1,1].forEach(function(sd){el('circle',{cx:cx+sd*0.42*R,cy:cy-1.22*R,r:0.2*R,fill:hair,stroke:col,'stroke-width':R*0.02},g);});}
  if(o.mark==='moa'){pth(g,'M'+P2(cx-0.95*R,cy-0.55*R)+' Q'+P2(cx,cy-1.32*R)+' '+P2(cx+0.95*R,cy-0.55*R),{stroke:'#fff',w:R*0.1});el('circle',{cx:cx+1.0*R,cy:cy-0.45*R,r:0.13*R,fill:'#fff',stroke:col,'stroke-width':R*0.015},g);}
  if(o.mark==='doctor'){[-1,1].forEach(function(sd){el('rect',{x:cx+sd*0.4*R-0.3*R,y:cy-0.12*R+dy,width:0.6*R,height:0.38*R,rx:0.06*R,fill:'none',stroke:'#0f8f84','stroke-width':R*0.04},g);});ln(g,cx-0.1*R,cy+0.0*R+dy,cx+0.1*R,cy+0.0*R+dy,{stroke:'#0f8f84',w:R*0.035});}
  // 손
  if(p.hand==='chin'||p.hand==='cheek'||p.hand==='mouth'){var hx=p.hand==='cheek'?cx-0.7*R:cx+0.1*R,hy=p.hand==='chin'?cy+1.05*R:p.hand==='mouth'?cy+0.7*R:cy+0.55*R;el('path',{d:'M'+P2(hx-0.22*R,hy+0.35*R)+' Q'+P2(hx-0.25*R,hy-0.05*R)+' '+P2(hx,hy-0.12*R)+' Q'+P2(hx+0.25*R,hy-0.05*R)+' '+P2(hx+0.22*R,hy+0.35*R)+'Z',fill:skin,stroke:col,'stroke-width':R*0.022},g);for(var fi=0;fi<3;fi++)ln(g,hx-0.1*R+fi*0.1*R,hy-0.08*R,hx-0.1*R+fi*0.1*R,hy+0.05*R,{stroke:col,w:R*0.012,op:.6});}
  return g;}
/* 패널 도구: 바탕 + 얼굴 + 오른쪽 계기판 */
function gauge(s,x,y,w,label,val,min,max,col,fmt){ktxt(s,x,y,label,{size:13.5,fill:C.ink});el('rect',{x:x,y:y+6,width:w,height:9,rx:4,fill:'#e9edf2'},s);var t=clamp((val-min)/(max-min),0,1);el('rect',{x:x,y:y+6,width:Math.max(2,w*t),height:9,rx:4,fill:col||C.teal},s);ktxt(s,x+w,y,fmt!=null?fmt:f2(val,2),{size:14,anchor:'end',fill:C.navy,weight:'bold'});}
function vals(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
/* 표준 표정 패널: map(v)→표정 값, info(p,v,s)→읽음 문장, extra(s,p,v)→덧그림. o.faces: 여러 얼굴 */
function FPANEL(h,o){var W=o.W||560,H=o.H||330;function draw(){var v=vals(h);var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
  var list=o.faces?o.faces(v):[[o.cx||170,o.cy||150,o.R||88,o.map(v),typeof o.opt==='function'?o.opt(v):(o.opt||{})]];list.forEach(function(f){face(s,f[0],f[1],f[2],f[3],f[4]);if(f[5])ktxt(s,f[0],H-10,f[5],{size:12.5,anchor:'middle',fill:C.ink,weight:'bold'});});
  if(o.extra)o.extra(s,list,v);out(h).innerHTML=o.info(list.map(function(f){return FP(f[3]);}),v);}
  allIn(h,draw);if(o.seg)seg2(h,function(x){o.segv=x;draw();});draw();return draw;}
function nm(k){return NAMED[k][0];}
function guess(p,keys){var c=classify(p,keys);return '<b>Baholovchilar oʻqigan ifoda</b>: '+c[1];}

/* ===================== 세기 엔진 (08편) =====================
   부품값 = 무표정 값 + (세기 ÷ 5) × (중간 세기 값 − 무표정 값). 세기 5가 '중'의 기준(EMO6 값).
   한계를 넘친 몫은 얼굴 밖(고개·눈 감김·손·기호)으로 번진다. 값은 모두 설명용 예시값 */
var LIM={bIn:[-1,1],bOut:[-1,1],bGap:[0,1],open:[0.05,1.35],low:[0,1],pupil:[0.55,1.1],mC:[-1,1],mO:[0,1],mW:[0.5,1.25],wave:[0,1],blush:[0,1],noseWr:[0,1],mAsym:[-1,1],gy:[-1,1]};
var LVN={joy:['Tabassum','Kulgi','Shodlik'],anger:['Norozilik','Oʻqrayish','Gʻazab'],sad:['Maʼyuslik','Yigʻini tiyish','Hoʻngrash'],surprise:['Taqqa toʻxtash','choʻchish','Dahshat'],fear:['Xavotir','Seskanish','Umidsizlik'],disgust:['Bezish','Ijirgʻanish','Nafrat portlashi']};
var LVK=['Kuchsiz','Oʻrta','Kuchli'];
function lvIdx(t){return t<=3?0:t<=6?1:2;}
function lvName(e,t){return LVK[lvIdx(t)]+' · '+LVN[e][lvIdx(t)];}
function spreadN(t){return t>=7?Math.min(4,Math.round(t)-6):0;}
var SPREAD={
 joy:function(p,t){if(t>=7)p.pitch=0.35;if(t>=8){p.open=0.05;p.cc=1;}if(t>=9)p.hand='chin';if(t>=10){p.blush=Math.max(p.blush,0.6);p.lines=2;p.spark=1;}},
 anger:function(p,t){if(t>=4)p.furrow=1;if(t>=7)p.pitch=-0.35;if(t>=8){p.mO=1;p.mW=1.1;p.tongue=1;}if(t>=9)p.under=0.35;if(t>=10)p.steam=1;},
 sad:function(p,t){if(t>0&&t<9)p.pitch=-0.25;if(t>=5)p.tear=1;if(t>=7){p.tear=2;p.mO=Math.max(p.mO,0.45);p.mW=1.15;p.teeth=1;}if(t>=8){p.blush=0.55;p.lines=2;}if(t>=9)p.pitch=0.3;if(t>=10)p.hand='cheek';},
 surprise:function(p,t){if(t>=7){p.pitch=0.25;p.sweat=1;}if(t>=8)p.shake=1;if(t>=9)p.hand='mouth';if(t>=10)p.hl=0;},
 fear:function(p,t){if(t>0&&t<=3)p.gx=0.6;if(t>=7){p.shake=1;p.wave=Math.max(p.wave,0.6);}if(t>=8){p.dark=0.6;p.tear=1;}if(t>=9)p.hand='cheek';if(t>=10)p.under=0.3;},
 disgust:function(p,t){if(t>=4){p.gx=0.6;p.tilt=6;}if(t>=7){p.teeth=1;p.mO=Math.max(p.mO,0.3);p.wave=0.4;}if(t>=8)p.noseWr=1;if(t>=9)p.hand='mouth';if(t>=10)p.sweat=2;}};
function intens(e,t){var E=FP(EMO6[e][1]),p=FP(),k=t/5,over=0;
  MIXK.forEach(function(key){var n=NEUTRAL[key],v=n+k*(E[key]-n),L=LIM[key];if(L){if(v>L[1]+1e-9){over=Math.max(over,v-L[1]);v=L[1];}if(v<L[0]-1e-9){over=Math.max(over,L[0]-v);v=L[0];}}p[key]=v;});
  p.teeth=E.teeth&&t>=4?1:0;p.sweat=E.sweat?Math.min(3,Math.round(t/3)):0;p.blush=e==='joy'?p.blush:0;
  if(SPREAD[e])SPREAD[e](p,t);p._over=over;return p;}
function emoRead(p){var c=classify(p,['neutral'].concat(EMOK));return c;}
/* ===================== 실험 패널 (08 감정 세기 편 · 1~8부, 목차) ===================== */
function ext(p,o){var q=FP(p);for(var k in o)q[k]=o[k];return q;}
function tag(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+txt+'</span>';}
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
function rd(t){return '<b>Baholovchilar oʻqigan ifoda</b>: '+t;}
var MK={moa:'moa',haru:'haru',doctor:'doctor',sia:''};
var EMN={joy:'quvonch',anger:'gʻazab',sad:'qaygʻu',surprise:'hayrat',fear:'qoʻrquv',disgust:'nafrat'};
var EMC={joy:'#e8a317',anger:'#c9302c',sad:'#2458d6',surprise:'#2fa4a0',fear:'#13733a',disgust:'#6b4fb0'};
var MODEL={joy:'moa',anger:'doctor',sad:'haru',surprise:'sia',fear:'moa',disgust:'haru'};
function shadowBlob(s,cx,cy,rx,ry,op){el('ellipse',{cx:cx,cy:cy,rx:rx,ry:ry,fill:'#1b2040',opacity:op==null?0.32:op},s);}

/* ---------- 목차: 감정 × 세기 지도 ---------- */
P.p0_grid=function(h){var nar=(h.clientWidth||800)<600,cur=null;var TT=[2,5,9];
  var c=ctl(h);c.innerHTML='<label>Model <select name="who"><option value="each" selected>Har hissiyotga oʻz qismining modeli</option><option value="moa">Hammasi Moa</option><option value="haru">Hammasi Haru</option></select></label>';
  function draw(){var who=c.querySelector('select').value;var W=nar?440:780,H=nar?1010:470;var s=svgOf(h,W,H,'Hissiyot × kuch xaritasi — oltita asosiy hissiyotning zaif·oʻrta·kuchlisi');bg(s,W,H);
    EMOK.forEach(function(e,i){TT.forEach(function(t,j){var x,y;if(nar){x=110+j*120;y=70+i*160;}else{x=95+i*120;y=95+j*135;}
      var g=el('g',{style:'cursor:pointer'},s);var m=who==='each'?MODEL[e]:who;el('rect',{x:x-55,y:y-62,width:110,height:128,rx:10,fill:(cur&&cur[0]===e&&cur[1]===j)?'#fff7ec':'#fff',stroke:EMC[e],'stroke-width':(cur&&cur[0]===e&&cur[1]===j)?3:1.3},g);
      face(g,x,y-6,33,intens(e,t),{mark:MK[m],body:false});ktxt(g,x,y+60,LVN[e][j],{size:12,anchor:'middle',fill:C.ink});
      g.addEventListener('click',function(){cur=[e,j];draw();});});});
    if(nar){['Kuchsiz','Oʻrta','Kuchli'].forEach(function(t,j){lab(s,110+j*120,18,t+' (kuch '+TT[j]+')',{size:13});});EMOK.forEach(function(e,i){ktxt(s,6,70+i*160-6,EMN[e],{size:12.5,fill:EMC[e],weight:'bold'});});}
    else{EMOK.forEach(function(e,i){lab(s,95+i*120,18,EMN[e],{size:14,fill:EMC[e]});});['Kuchsiz','Oʻrta','Kuchli'].forEach(function(t,j){ktxt(s,W-8,95+j*135-50,t,{size:13,anchor:'end',fill:C.muted,weight:'bold'});});}
    out(h).innerHTML=cur?'<b>'+EMN[cur[0]]+' · '+LVK[cur[1]]+' — '+LVN[cur[0]][cur[1]]+'</b> (kuch '+TT[cur[1]]+'). Bu yuzni batafsil oʻrganish joyi: <a href="'+['01_joy','02_anger','03_sad','04_surprise','05_fear','06_disgust'][EMOK.indexOf(cur[0])]+'.html">'+(EMOK.indexOf(cur[0])+1)+'-qism</a>':'Yuzlarni bosib koʻring. Yuqoridan pastga (tor ekranda chapdan oʻngga): zaif → oʻrta → kuchli. Kuchlida (kuch 9) yuzdan tashqariga yoyilish (bosh, qoʻl, belgi) qoʻshiladi.';}
  c.querySelector('select').addEventListener('change',draw);draw();};

/* ---------- 1부 기쁨 ---------- */
P.p1_signals=function(h){FPANEL(h,{map:function(v){var p={};if(v.low){p.low=0.7;p.open=0.8;}if(v.brow){p.bIn=0.2;p.bOut=-0.15;}if(v.mouth){p.mC=0.9;p.mO=0.3;}if(v.cheek)p.blush=0.3;return p;},opt:{mark:'moa'},
  extra:function(s,l,v){var x=330;var n=(v.low?1:0)+(v.brow?1:0)+(v.mouth?1:0);ktxt(s,x,60,'Yoqilgan signal '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['Pastki qovoq',v.low],['Qosh uchi',v.brow],['Lab uchlari',v.mouth]].forEach(function(r,i){ktxt(s,x,100+i*30,(r[1]?'● ':'○ ')+r[0],{size:14,fill:r[1]?C.green:C.muted});});ktxt(s,x,210,'Yonoq koʻtarilishi: '+(v.cheek?'Yoqiq':'Oʻchiq'),{size:13});},
  info:function(ps,v){var n=(v.low?1:0)+(v.brow?1:0)+(v.mouth?1:0);var t=n===0?'ifodasiz':!v.mouth?(v.low?'Faqat koʻz kuladi — uyqusiragan yoki faqat koʻz tabassumi':'Befarqlikka yaqin'):n===1?'Kulgandek koʻrsatish (soxta kulgi) — faqat ogʻiz kuladi':n===2?(v.low?'Tabassum':'Sunʼiy tabassum (koʻz kulmaydi)'):'Sevinch — uchala signal yoqildi';return rd(t)+'. Sevinch kaliti — pastki qovoq, yuqori qovoq deyarli oʻzgarmaydi.';}});};
P.p1_knob=function(h){FPANEL(h,{map:function(v){return intens('joy',v.t);},opt:{mark:'moa'},
  extra:function(s,l,v){var x=320,w=210,k=v.t/5;var mc=k*0.9,lo=k*0.7;gauge(s,x,50,w,'Lab uchi (hisoblangan '+f2(mc,2)+')',Math.min(mc,1),0,1,C.teal);gauge(s,x,100,w,'Pastki qovoq (hisoblangan '+f2(lo,2)+')',Math.min(lo,1),0,1,C.teal);
    var ov=Math.max(0,mc-1);gauge(s,x,150,w,'Ortiqcha ulush (lab uchi)',ov,0,0.8,ov>0?C.red:C.muted,f2(ov,2));ktxt(s,x,220,lvName('joy',v.t),{size:17,fill:C.navy,weight:'bold'});ktxt(s,x,245,'Kuch '+v.t+' → barcha qismlar × '+f2(k,2),{size:13});if(spreadN(v.t))ktxt(s,x,270,'Yoyilish '+spreadN(v.t)+'-qatlam (4-bosqich)',{size:13,fill:C.red,weight:'bold'});},
  info:function(ps,v){var k=v.t/5,mc=k*0.9;return 'Kuch '+v.t+': lab uchi = '+f2(v.t,0)+' ÷ 5 × 0.9 = '+f2(mc,2)+(mc>1?' → 1 chegarasidan oshib, '+f2(mc-1,2)+'-lik ortiqcha yuzdan tashqariga yoyiladi':'')+'. Hozir <b>'+lvName('joy',v.t)+'</b>.';}});};
P.p1_smile=function(h){FPANEL(h,{map:function(v){return {mC:v.mc,mW:v.mw,low:v.eye?0.6:0,open:v.eye?0.8:1,tilt:v.tilt?10:0,pitch:v.look?-0.25:0,gy:v.look?-0.6:0};},opt:{mark:'moa'},
  extra:function(s,l,v){gauge(s,330,60,200,'Lab uchlari',v.mc,0,0.8,C.teal);gauge(s,330,110,200,'Ogʻiz kengligi',v.mw,0.7,1.25,C.blue);ktxt(s,330,175,'Koʻz tabassumi: '+(v.eye?'Yoniq (kuch oshadi)':'Oʻchiq'),{size:13});ktxt(s,330,200,'Ziravor: '+([v.tilt?'Bosh egik':'',v.look?'Pastdan yuqoriga':''].filter(Boolean).join(' · ')||'Yoʻq'),{size:13});},
  info:function(ps,v){var t=v.mc<0.25?'Ifodasizga yaqin — lab uchini sal koʻtarib koʻring':v.eye?'Kulgi (oʻrta kuch) — koʻz ham kuladi, zaif sevinchdan oshdi':(v.tilt||v.look)?'Mayin tabassum (zaif sevinch)':'Tabassum (zaif sevinch) — koʻz oʻzgarmasa ham kulgi deb oʻqiladi';if(v.mc>=0.25&&v.mw>=1.15&&!v.eye)t+=' · keng ogʻiz tabassumni kuchaytiradi';return rd(t);}});};
P.p1_burst=function(h){FPANEL(h,{map:function(v){return intens('joy',v.t);},opt:{mark:'moa'},
  extra:function(s,l,v){if(v.deform){var cx=170,cy=150,R=88;[-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.06*R+(v.t>=7?-0.35*0.12*R:0);el('ellipse',{cx:ex,cy:ey,rx:0.3*R,ry:0.22*R,fill:'#fff6ef'},s);pth(s,'M'+P2(ex-0.18*R*sd*-1,ey-0.12*R)+' L'+P2(ex+0.15*R*sd*-1,ey)+' L'+P2(ex-0.18*R*sd*-1,ey+0.12*R),{stroke:'#2a2f3a',w:R*0.05});});}
    var n=spreadN(v.t);var x=330;ktxt(s,x,50,'Yoyilish qatlami '+n+' / 4',{size:16,fill:C.navy,weight:'bold'});['Bosh orqaga tashlanadi','Pastki qovoq oxirigacha — koʻz yumiladi','Qoʻl koʻtariladi','Belgi (yaltirash, qizarish)'].forEach(function(t,i){ktxt(s,x,85+i*30,(i<n?'● ':'○ ')+(i+1)+'Qatlam '+t,{size:13.5,fill:i<n?C.red:C.muted});});ktxt(s,x,225,lvName('joy',v.t),{size:15,fill:C.ink,weight:'bold'});if(v.deform)ktxt(s,x,250,'Deformatsiya: koʻzlar >< (hazil sahnasi)',{size:12.5,fill:C.orange});},
  info:function(ps,v){var n=spreadN(v.t);return 'Yoyilish qatlamlari soni = maks(0, '+v.t+' − 6) = '+n+'. '+(n?'Ogʻiz allaqachon chegarada, kattalashmaydi — yuzdan tashqarisi harakatlanadi.':'6-kuchgacha yuz ichida hal boʻladi.')+(v.deform?' Deformatsiya faqat oxirgi qatlamda (belgi) ishlatiladi.':'');}});};

/* ---------- 2부 분노 ---------- */
function gapRatio(bIn,open,bGap){return (0.37-0.2*open+0.18*bIn-0.02*bGap)/0.17;}
P.p2_gap=function(h){FPANEL(h,{map:function(v){return {bIn:v.bin,bOut:v.bin<0?-0.5*v.bin:0,bGap:v.furrow?0.8:0,open:v.open,low:v.bin<-0.4?0.2:0};},opt:{mark:'doctor'},
  extra:function(s,l,v){var r=Math.max(0,gapRatio(v.bin,v.open,v.furrow?0.8:0));gauge(s,330,70,200,'Qosh–koʻz masofasi nisbati',Math.min(r,2),0,2,r<=0.5?C.red:r>=1.3?C.teal:C.blue,f2(r,2));ktxt(s,330,130,'1 = ifodasiz masofa',{size:12.5});ktxt(s,330,150,'0.5 va kam: gʻazab tomon · 1.3 va koʻp: hayrat tomon',{size:12.5});ktxt(s,330,190,'Qosh orasi ajini: '+(v.furrow?'Bor':'Yoʻq'),{size:13});},
  info:function(ps,v){var r=Math.max(0,gapRatio(v.bin,v.open,v.furrow?0.8:0));var t=r<=0.5?(v.open>=0.95?'Gʻazab — qosh boshi koʻzga yopishdi':'Aftni burishtirish — koʻz qisilsa, gʻazabdan koʻra nafrat yoki ogʻriq tomon'):r>=1.3?'Hayrat tomon — qosh koʻzdan uzoqlashdi':v.bin<-0.2?'Jiddiylik, diqqat — masofa hali bor':'ifodasiz';return rd(t)+' · masofa nisbati '+f2(r,2)+'.';}});};
P.p2_weak=function(h){FPANEL(h,{map:function(v){var p={};if(v.furrow){p.bIn=-0.3;p.bGap=0.5;}if(v.press){p.mC=-0.3;p.wave=0;}if(v.away)p.gx=0.8;if(v.tail)p.bOut=0.4;if(v.puff){p.pout=1;p.puff=1;}return p;},opt:{mark:'doctor'},
  extra:function(s,l,v){var n=(v.furrow?1:0)+(v.press?1:0)+(v.away?1:0)+(v.tail?1:0);ktxt(s,330,60,'Yoqilgan signal '+n+'ta',{size:16,fill:C.navy,weight:'bold'});ktxt(s,330,90,'Ogʻiz: yopiq (zaif gʻazab shartligi)',{size:13});},
  info:function(ps,v){var n=(v.furrow?1:0)+(v.press?1:0)+(v.away?1:0)+(v.tail?1:0);var t=v.puff?'Arazlash — yoqimtoy araz (kattalarda bir tomonga sal)':n<=1?'Ifodasizga yaqin — yana bitta signal qoʻshing':n===2?'Norozilik (zaif gʻazab)':'Jahl (zaif–oʻrta) — uchtadan ortiq signal qoʻshilsa, kuch oshadi';if(v.away&&!v.puff&&n>=2)t+=' · nigohni olib qochish norozilikni kuchaytiradi';return rd(t);}});};
P.p2_glare=function(h){FPANEL(h,{map:function(v){var p={bIn:-0.8,bOut:0.4,bGap:0.8,open:1.1,pupil:v.pupil,hl:v.pupil<0.75?0:1,mC:-0.3};if(v.fang){p.mO=0.15;p.mAsym=0.5;p.teeth=1;}return p;},opt:{mark:'doctor'},
  extra:function(s,l,v){var dia=7.8*v.pupil,r=(10-dia)/10;gauge(s,330,60,200,'Koʻz oqi ulushi',r,0,0.6,r>=0.45?C.red:C.teal,f2(r,2));ktxt(s,330,115,'Koʻz balandligi 10, qorachiq diametri '+f2(dia,1),{size:12.5});ktxt(s,330,135,'(10 − '+f2(dia,1)+') ÷ 10 = '+f2(r,2),{size:12.5});
    if(v.long)[-1,1].forEach(function(sd){pth(s,'M'+P2(170+sd*5,150-0.36*88)+' q'+P2(sd*3,-20)+' '+P2(sd*1,-48),{stroke:'#2a2f3a',w:1.6,op:.75});});},
  info:function(ps,v){var r=(10-7.8*v.pupil)/10;var t=r>=0.55?'Xoʻmrayishdan oshib telbalik, qoʻrquv tomon — qosh yoʻnalishiga ham qarang':r>=0.45?'Xoʻmrayish (oʻrtacha gʻazab)':'Jahli chiqqan, ammo nigohi muloyim';if(r>=0.45&&v.fang)t+=' · qoziq tish tajovuzni oshiradi';if(r>=0.45&&!v.fang&&!v.long)t+=' · sovuq gʻazabli yuz';return rd(t)+' · koʻz oqi ulushi '+f2(r,2)+'.';}});};
P.p2_rage=function(h){FPANEL(h,{map:function(v){return {bIn:-0.9,bOut:0.45,bGap:0.9,furrow:1,open:1.1,pupil:0.65,mO:v.mo,mC:v.mc,teeth:1,tongue:1,mW:1.05,pitch:v.lean?-0.35:0,under:v.shade?0.35:0};},opt:{mark:'doctor'},
  extra:function(s,l,v){ktxt(s,330,60,'Lab burchagi '+num(v.mc,1),{size:16,fill:v.mc>0.05?C.red:C.green,weight:'bold'});ktxt(s,330,90,v.mc>0.05?'Uchlari tepada → kulgi tomon':'Uchlari pastda → baqiriq',{size:13});ktxt(s,330,120,'Tana: '+(v.lean?'Oldinga (tepadan koʻrinish)':'Tik'),{size:13});if(v.lean)arrow(s,330,150,400,150,{stroke:C.orange});},
  info:function(ps,v){var t=v.mc>0.05?(v.mo>=0.6?'Qattiq kulgi yoki hayratdek — lab uchini tushiring':'Mazaxdek koʻrinadi'):v.mo>=0.6?(v.lean?'Qahr (kuchli gʻazab)':'Baqiriq (oʻrta–kuchli) — tanani oldinga suring'):'Xoʻmrayib gapiradi (oʻrta)';if(v.mc<=0.05&&v.mo>=0.6&&v.lean&&v.shade)t+=' · soya bilan taranglik ham';return rd(t);}});};

/* ---------- 3부 슬픔 ---------- */
P.p3_brow=function(h){FPANEL(h,{map:function(v){return {bIn:v.bin,bOut:v.bout,mC:v.mouth?-0.6:0,open:v.bin>=0.4?0.8:(v.bout<=-0.3?0.6:1),bGap:v.bin>=0.6?0.3:0};},opt:{mark:'haru'},
  extra:function(s,l,v){var sl=v.bin-v.bout;gauge(s,330,60,200,'Qosh qiyaligi (ichki − tashqi)',sl,-2,2,sl>0?C.blue:C.red,num(sl,2));ktxt(s,330,115,num(v.bin,2)+' − ('+num(v.bout,2)+') = '+num(sl,2),{size:12.5});ktxt(s,330,140,'+ 八 shakl · − koʻtarilgan qosh',{size:12.5});},
  info:function(ps,v){var sl=v.bin-v.bout;var t=v.bin>=0.4&&sl>0.3?'Qaygʻu — qosh boshi koʻtarildi':v.bin<0.15&&v.bout<=-0.3?'Uyqu, charchoqqa yaqin — faqat uchi tushadi, boshi oʻzgarmaydi':sl<-0.3?'Gʻazab, jiddiylik tomon — teskari yoʻnalish':'Befarqlikka yaqin';return rd(t)+' · qiyalik '+num(sl,2)+'.';}});};
P.p3_down=function(h){FPANEL(h,{map:function(v){var p={pitch:v.head?-0.4:0,gy:v.gaze?0.8:0,bIn:v.brow?0.45:0,bOut:v.brow?-0.2:0};if(v.mouth==='small'){p.mC=-0.25;p.mW=0.75;}if(v.mouth==='he'){p.mC=-1;p.mW=1.2;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'Bosh '+(v.head?'Egik':'Oʻzgarishsiz')+' · nigoh '+(v.gaze?'Past':'Toʻgʻriga'),{size:14,fill:C.navy,weight:'bold'});ktxt(s,330,90,'八 shakl '+(v.brow?'Biroz':'Yoʻq')+' · ogʻiz '+{small:'Kichik yumuq',he:'ヘ shakl katta',flat:'Oʻzgarishsiz'}[v.mouth],{size:13});},
  info:function(ps,v){var t=v.mouth==='he'?'Kulgili maʼyuslik — ogʻiz juda katta, kuchdan koʻra hazil oldinda':v.head&&v.gaze&&v.brow?'Maʼyuslik (zaif qaygʻu)':(v.head||v.gaze)?'Holsizlik — 八 shaklni sal qoʻshsangiz, maʼyuslik aniq boʻladi':v.brow?'Sal qaygʻu':'ifodasiz';return rd(t);}});};
P.p3_hold=function(h){FPANEL(h,{map:function(v){var p={bIn:0.7,bOut:-0.3,open:0.8,low:v.low,tear:v.tear?1:0};if(v.teeth){p.mO=0.15;p.teeth=1;p.mW=1.15;p.mC=-0.3;}else if(v.close){p.mC=-0.35;p.wave=0.2;}if(v.low>=0.5){p.bGap=0.6;p.noseWr=0.4;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'Zoʻriqish joyi: '+(v.teeth?'Ogʻiz (tish gʻijirlatish)':v.close?'Lab (mahkam yumuq)':'Yoʻq'),{size:14,fill:C.navy,weight:'bold'});gauge(s,330,90,200,'Pastki qovoq',v.low,0,0.8,v.low>=0.5?C.red:C.teal);},
  info:function(ps,v){var t=v.low>=0.5?'Aft burishishi — qaygʻudan koʻra ogʻriq yoki nafratga ogʻadi':v.teeth?'Alam aralash qaygʻu':v.close&&v.low<0.3?'Gʻamginlik':'qaygʻu';if(v.tear&&v.low<0.5)t+=' · koʻzda yosh';return rd(t);}});};
P.p3_tears=function(h){FPANEL(h,{map:function(v){var p=intens('sad',v.face);p.tear=v.tear>=6?2:v.tear>=2?1:0;if(p.hand==='cheek'&&v.face<10)p.hand='';return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.tear>=9)[-1,1].forEach(function(sd){for(var k=0;k<3;k++)pth(s,'M'+P2(170+sd*(50+k*7),165)+' q'+P2(sd*4,40)+' '+P2(sd*(2+k*2),95),{stroke:'#5aa9e6',w:3,op:.7});});
    var r=0.8*v.face+0.2*v.tear;gauge(s,330,50,200,'Yuz kuchi',v.face,0,10,C.blue,f2(v.face,0));gauge(s,330,95,200,'Yosh miqdori',v.tear,0,10,'#5aa9e6',f2(v.tear,0));gauge(s,330,150,200,'Oʻqilgan kuch',r,0,10,C.navy,f2(r,1));ktxt(s,330,200,'0.8 × '+v.face+' + 0.2 × '+v.tear+' = '+f2(r,1),{size:12.5});ktxt(s,330,225,'→ '+LVK[lvIdx(r)],{size:16,fill:C.navy,weight:'bold'});},
  info:function(ps,v){var r=0.8*v.face+0.2*v.tear;var t=v.face<=3&&v.tear>=8?'Yuz xotirjam, yosh esa koʻp — gʻalati; avval yuzni buzib koʻring':lvName('sad',Math.round(r));return rd(t)+' · oʻqilgan kuch '+f2(r,1)+'.';}});};

/* ---------- 4부 놀람 ---------- */
P.p4_arch=function(h){FPANEL(h,{map:function(v){return {bIn:v.brow?0.9:0,bOut:v.brow?0.85:0,open:v.lid?1.3:1,pupil:v.small?0.68:1,hl:v.small?1:1,mO:v.lip?0.6:0,mW:v.lip?0.7:1};},opt:{},
  extra:function(s,l,v){var n=(v.brow?1:0)+(v.lid?1:0)+(v.lip?1:0);ktxt(s,330,60,'Yoqilgan yoylar '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['Qosh yoyi',v.brow],['Yuqori qovoq yoyi',v.lid],['Yuqori lab yoyi',v.lip],['Kichik qorachiq',v.small]].forEach(function(r,i){ktxt(s,330,95+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var n=(v.brow?1:0)+(v.lid?1:0)+(v.lip?1:0);var t=v.brow?(n===3?(v.small?'Hayrat (aniq) — uch yoy va kichik qorachiq':'Hayrat — qorachiq kichraysa, yanada hayratli koʻrinadi'):'hayrat'):v.lip&&!v.lid?'Qoʻshiq yoki esnashdek — qosh yoyi yoʻq':v.lid?'Garangsish, taranglik — qosh oʻzgarmagan':'ifodasiz';return rd(t);}});};
P.p4_still=function(h){FPANEL(h,{map:function(v){var p={bIn:v.brow,bOut:v.brow*0.9,bAsym:v.asym,open:1+v.brow*0.2,gx:v.look?0.8:0,pitch:v.look?0.15:0};if(v.mouth==='o'){p.mO=0.3;p.mW=0.5;}if(v.mouth==='drop')p.mO=0.2;return p;},opt:{},
  extra:function(s,l,v){gauge(s,330,60,200,'Qosh balandligi (ikkala)',v.brow,0,1,C.teal);gauge(s,330,110,200,'Bir tomoni yana',v.asym,0,1,v.asym>=0.4?C.orange:C.muted);ktxt(s,330,170,'Ogʻiz: '+{closed:'Yumish',o:'Kichik O',drop:'Iyak sal'}[v.mouth]+' · nigoh: '+(v.look?'Obyekt tomon':'Toʻgʻriga'),{size:13});},
  info:function(ps,v){var t=v.asym>=0.4?'Savol — chap va oʻng qosh farqli boʻldi':v.brow>=0.4?(v.mouth==='closed'?'Bir zum qotish (zaif hayrat) — ogʻiz yopiq boʻlsa ham hayrat':'hayrat'):'Ifodasiz — qoshni koʻtarib koʻring';if(v.mouth==='o'&&v.brow<0.4)t='Hushtak yoki tahsindek koʻrinadi';return rd(t);}});};
P.p4_jaw=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var m=v.m,u=1.6;
  function head(cx,drop,label){var top=40,eyeY=top+45*u*0.6,len=100+drop;var y0=top,y1=top+len*u*0.9;
    pth(s,'M'+P2(cx-55,y0+30)+' C'+P2(cx-58,y0-10)+' '+P2(cx+58,y0-10)+' '+P2(cx+55,y0+30)+' L'+P2(cx+52,y1-40)+' Q'+P2(cx+35,y1)+' '+P2(cx,y1+4)+' Q'+P2(cx-35,y1)+' '+P2(cx-52,y1-40)+' Z',{stroke:C.ink,w:2.2,fill:'#fff6ef'});
    [-1,1].forEach(function(sd){el('circle',{cx:cx+sd*22,cy:eyeY,r:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);el('circle',{cx:cx+sd*22,cy:eyeY,r:4,fill:'#2b3550'},s);pth(s,'M'+P2(cx+sd*10,eyeY-22)+' Q'+P2(cx+sd*22,eyeY-30)+' '+P2(cx+sd*34,eyeY-24),{stroke:C.ink,w:3});});
    var noseY=eyeY+30;pth(s,'M'+P2(cx+2,noseY-8)+' l-4,8 l4,1',{stroke:C.ink,w:2});var mTop=noseY+14,mh=m*u*0.9;el('ellipse',{cx:cx,cy:mTop+mh/2,rx:14,ry:Math.max(1.5,mh/2),fill:'#8a3442',stroke:C.ink,'stroke-width':2},s);
    var chinGap=y1-(mTop+mh);lab(s,cx,H-14,label+' — yuz uzunligi '+f2(len,0),{size:12.5});if(chinGap<14)ktxt(s,cx,y1+22,'Iyak siqiladi',{size:12,anchor:'middle',fill:C.red,weight:'bold'});}
  head(140,0,'Kontur oʻzgarmaydi');head(400,0.7*m,'Iyakni tushirish');
  out(h).innerHTML='Ogʻiz boʻyi '+m+' → hayratli yuz uzunligi = 100 + 0.7 × '+m+' = <b>'+f2(100+0.7*m,0)+'</b>. Kontur oʻzgarmasa, ogʻiz kattalashgan sari iyak siqilib, gʻalati koʻrinadi.';}
  allIn(h,draw);draw();};
P.p4_body=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var p=intens('surprise',8);p.hand=v.hand?'mouth':'';p.shake=0;
  if(v.gag){p.pupil=0.55;p.mO=1;p.mW=1.25;p.hl=0;}var rot=v.dir==='back'?-12:v.dir==='front'?10:0;var g=el('g',{transform:'rotate('+rot+' 170 300)'},s);face(g,170,140,80,p,{});
  if(v.hair)for(var i=0;i<5;i++)pth(g,'M'+P2(120+i*25,52)+' l'+P2(-6+i*3,-26),{stroke:'#3d4250',w:4});
  if(v.dir!=='still')arrow(s,v.dir==='back'?70:270,250,v.dir==='back'?20:320,250,{stroke:C.orange});
  ktxt(s,340,60,'Tana: '+{back:'Orqaga tisarilish',front:'Oldinga intilish',still:'Oʻzgarishsiz'}[v.dir],{size:15,fill:C.navy,weight:'bold'});ktxt(s,340,90,'Qoʻl: '+(v.hand?'Ogʻizga':'Yoʻq')+' · soch: '+(v.hair?'Hurpayadi':'Oʻzgarishsiz'),{size:13});if(v.gag)ktxt(s,340,120,'Faqat yuz boʻrttirilgan (hazil)',{size:13,fill:C.orange,weight:'bold'});
  var t=v.gag?'Hazil — faqat yuz boʻrttirilsa, sahna vazni yengillashadi':v.dir==='back'?((v.hand||v.hair)?'Larza (dahshatli hayrat) — kuchli hayrat':'Larza tomon — qoʻl yoki soch qoʻshib koʻring'):v.dir==='front'?'Qiziqish aralash hayrat (kuchli)':(v.hand?'Hayrat (oʻrta) — tana yoʻnalishi belgilansa, kuchli boʻladi':'Choʻchish (oʻrta)');out(h).innerHTML=rd(t);}
  allIn(h,draw);draw();};

/* ---------- 5부 공포 ---------- */
P.p5_mix=function(h){FPANEL(h,{map:function(v){var p={};if(v.eye){p.open=1.3;p.pupil=0.65;}if(v.brow){p.bIn=0.85;p.bOut=-0.1;}if(v.furrow)p.bGap=0.6;if(v.mouth){p.mO=0.4;p.mC=-0.45;p.mW=1.15;}if(v.sweat)p.sweat=1;if(v.eye&&!v.brow){p.bIn=0.9;p.bOut=0.85;}return p;},opt:{mark:'moa'},
  extra:function(s,l,v){[['Katta ochilgan koʻz (hayrat)',v.eye],['八 shakl qosh (qaygʻu)',v.brow],['Qoshlar orasidagi ajin',v.furrow],['Ogʻiz yonga',v.mouth],['Ter (ziravor)',v.sweat]].forEach(function(r,i){ktxt(s,330,60+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var t=v.eye&&v.brow&&v.furrow?'Qoʻrquv — uch boʻlak yigʻildi':v.eye&&v.brow?'Qoʻrquv tomon — qosh orasi ajinini qoʻshsangiz, aniq boʻladi':v.eye?(v.sweat?'Hayratdan issiqlagan yuz (hayrat)':'hayrat'):v.brow?'qaygʻu':v.furrow?'Aft burishishi':'ifodasiz';return rd(t);}});};
P.p5_map=function(h){var nar=(h.clientWidth||800)<600,W=nar?420:600,H=nar?620:330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);
  var zone=v.tail>=0.25?'anger':v.open>=1.05?'fear':'sad';var p={bIn:0.5,bOut:v.tail,bGap:0.4,open:v.open,pupil:v.open>=1.05?0.75:1,gx:v.away?0.7:0,mC:-0.3,sweat:zone==='fear'?1:0};
  face(s,nar?210:140,140,74,p,{mark:'moa'});var mx=nar?60:300,my=nar?330:30,mw=nar?320:270,mh=nar?250:260;
  function X(o){return mx+(o-0.6)/(1.35-0.6)*mw;}function Y(t){return my+(0.6-t)/1.2*mh;}
  el('rect',{x:mx,y:Y(0.6),width:mw,height:Y(0.25)-Y(0.6),fill:'#fbe3e2'},s);el('rect',{x:mx,y:Y(0.25),width:X(1.05)-mx,height:Y(-0.6)-Y(0.25),fill:'#e2eafb'},s);el('rect',{x:X(1.05),y:Y(0.25),width:mx+mw-X(1.05),height:Y(-0.6)-Y(0.25),fill:'#e3f3e7'},s);
  el('rect',{x:mx,y:my,width:mw,height:mh,fill:'none',stroke:'#9aa5b1'},s);lab(s,mx+mw/2,Y(0.45),'Gʻazab hududi',{fill:C.red});lab(s,(mx+X(1.05))/2,Y(-0.2),'Qaygʻu hududi',{fill:C.blue});lab(s,(X(1.05)+mx+mw)/2,Y(-0.2),'Xavotir hududi',{fill:C.green});
  ktxt(s,mx+mw/2,my+mh+18,'Koʻz ochilishi →',{size:12,anchor:'middle'});ktxt(s,mx-6,my+10,'Uchi↑',{size:12,anchor:'end'});el('circle',{cx:X(v.open),cy:Y(v.tail),r:8,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  out(h).innerHTML=rd({anger:'Gʻazab tomon — qosh uchi tepaga koʻtarildi',fear:'Xavotir (zaif qoʻrquv)'+(v.away?' — nigoh olib qochilib, xavotir kuchaydi':''),sad:'Qaygʻu — koʻzni kattaroq ochib koʻring'}[zone])+' · koʻz ochilishi '+f2(v.open,2)+', uchi '+num(v.tail,2)+'.';}
  allIn(h,draw);draw();};
P.p5_flee=function(h){FPANEL(h,{map:function(v){var p={bIn:0.85,bOut:0.1,bGap:0.5,open:1.25,pupil:0.65,mO:0.3,mC:-0.4,mW:1.1};if(v.turn){p.tilt=-8;p.gx=-0.9;}if(v.squeeze)p.eyeAsym=1;if(v.wave)p.wave=0.7;if(v.lower){p.mO=0.45;p.teeth=1;}return p;},opt:{mark:'moa'},
  extra:function(s,l,v){var n=(v.squeeze?1:0)+(v.turn?1:0)+(v.wave?1:0)+(v.lower?1:0);ktxt(s,330,60,'Qochish signali '+n+'ta',{size:16,fill:C.navy,weight:'bold'});if(v.turn){arrow(s,330,100,400,100,{stroke:C.orange});ktxt(s,410,105,'Bosh',{size:12.5});arrow(s,470,130,400,130,{stroke:C.teal});ktxt(s,480,135,'Nigoh',{size:12.5});}},
  info:function(ps,v){var n=(v.squeeze?1:0)+(v.turn?1:0)+(v.wave?1:0)+(v.lower?1:0);var t=n===0?'Taranglikda qarayotgan yuz — qochish signalini yoqing':n===1?'Qoʻrqqan (zaif–oʻrta)':'Seskanish (oʻrta qoʻrquv)';if(v.turn)t+=' · bosh burilsa ham nigoh obyektda';return rd(t);}});};
P.p5_despair=function(h){FPANEL(h,{map:function(v){var p=mixFace('fear','sad',v.w);if(v.hand)p.hand='cheek';if(v.pale)p.dark=0.7;p.tear=v.w<0.5?1:0;return p;},opt:{mark:'moa'},
  extra:function(s,l,v){if(v.ring){var p=l[0][3];[-1,1].forEach(function(sd){var ex=170+sd*0.4*88,ey=150+0.06*88;for(var k=1;k<=2;k++)el('circle',{cx:ex,cy:ey+4,r:k*4,fill:'none',stroke:'#fff','stroke-width':1.4},s);});}
    var o=v.w*1.3+(1-v.w)*0.7;gauge(s,330,60,200,'Qoʻrquv ulushi',v.w,0,1,C.green);gauge(s,330,110,200,'Aralash koʻz ochilishi',o,0.7,1.3,C.navy,f2(o,2));ktxt(s,330,165,f2(v.w,2)+' × 1.3 + '+f2(1-v.w,2)+' × 0.7 = '+f2(o,2),{size:12.5});},
  info:function(ps,v){var t=v.w>=0.6?'Dahshatli umidsizlik':v.w<=0.4?'Karaxt umidsizlik':'Umidsizlik';t+=(v.hand||v.pale)?' (kuchli)':' (oʻrta) — qoʻl yoki rang oʻchishi qoʻshilsa, kuchli boʻladi';return rd(t);}});};

/* ---------- 6부 혐오 ---------- */
P.p6_three=function(h){FPANEL(h,{map:function(v){var p={open:1.05};if(v.furrow){p.bIn=-0.5;p.bOut=-0.1;p.bGap=0.7;}if(v.under){p.open=0.6;p.low=0.6;}if(v.chin)p.mC=-0.4;if(v.lip){p.mAsym=0.4;p.noseWr=0.7;p.mO=0.08;p.teeth=1;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.chin)pth(s,'M'+P2(170-14,150+0.82*88)+' q14,6 28,0',{stroke:'#2a2f3a',w:1.6,op:.75});if(v.under)[-1,1].forEach(function(sd){pth(s,'M'+P2(170+sd*0.4*88-16,150+0.28*88)+' q16,6 32,0',{stroke:'#2a2f3a',w:1.5,op:.7});});
    var n=(v.furrow?1:0)+(v.under?1:0)+(v.chin?1:0);ktxt(s,330,60,'Uch nuqta '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['Qosh orasida tik ajin',v.furrow],['Koʻz ostida egri chiziq (qisiq koʻz)',v.under],['Pastki lab ostida ajin',v.chin],['Yuqori lab va burun qanoti koʻtariladi',v.lip]].forEach(function(r,i){ktxt(s,330,95+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var n=(v.furrow?1:0)+(v.under?1:0)+(v.chin?1:0);var t=v.under?(n>=3||v.lip?'Nafrat (jirkanish)':'Nafrat tomon'):v.furrow?'Gʻazab — koʻz katta ochiq, faqat qosh orasi yigʻilgan':(v.chin||v.lip)?'Aft burishishi':'ifodasiz';return rd(t);}});};
P.p6_gaze=function(h){FPANEL(h,{map:function(v){var p={open:0.55,bIn:-0.2,bGap:0.3};if(v.gaze==='away')p.gx=0.8;if(v.gaze==='closed'){p.open=0.05;p.cc=0;p.mO=0.15;p.bIn=0.2;}if(v.gaze==='down'){p.pitch=0.6;p.gy=0.5;}if(v.smirk){p.mC=0.3;p.mAsym=0.6;}if(v.sweat)p.sweat=1;return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'Nigoh·bosh: '+{away:'Chetga qochirilgan',closed:'Koʻz yumib uh tortish',down:'Bosh koʻtarib, pastga qarash',front:'Toʻgʻriga'}[v.gaze],{size:14,fill:C.navy,weight:'bold'});ktxt(s,330,90,'Lab uchi: '+(v.smirk?'Bir tomoni koʻtarilgan':'Oʻzgarishsiz')+' · ter: '+(v.sweat?'Bor':'Yoʻq'),{size:13});},
  info:function(ps,v){var t={away:v.sweat?'Bezor (noqulaylik aralash)':'Bezish',closed:'Hafsala pirligi',down:v.smirk?'Mensimaslik':'Yuqoridan qarash (kibr)',front:v.smirk?'Masxara kulgisi':v.sweat?'Bezish':'Befarqlik — tersiz boʻlsa, jahldor ham koʻrinadi'}[v.gaze];return rd(t);}});};
P.p6_map=function(h){var nar=(h.clientWidth||800)<600,W=nar?420:600,H=nar?620:330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);
  var sc=(v.open-0.85)*2-(v.turn-0.5)*1.2;var zone=sc>0.25?'anger':sc<-0.25?'disgust':'mix';var p={bIn:-0.6,bOut:-0.1,bGap:0.7,open:v.open,low:v.open<0.8?0.5:0.1,tilt:v.turn*12,gx:-v.turn*0.6,mC:-0.4,noseWr:zone==='disgust'?0.6:0,teeth:zone==='anger'?1:0,mO:zone==='anger'?0.12:0};
  face(s,nar?210:140,140,74,p,{mark:'haru'});var mx=nar?60:300,my=nar?330:30,mw=nar?320:270,mh=nar?250:260;
  function X(o){return mx+(o-0.4)/0.9*mw;}function Y(t){return my+t*mh;}
  for(var i=0;i<30;i++)for(var j=0;j<26;j++){var o=0.4+0.9*(i+0.5)/30,t=(j+0.5)/26,q=(o-0.85)*2-(t-0.5)*1.2;el('rect',{x:mx+i*mw/30,y:my+j*mh/26,width:mw/30+0.5,height:mh/26+0.5,fill:q>0.25?'#fbe3e2':q<-0.25?'#ece6f7':'#f6efe2'},s);}
  el('rect',{x:mx,y:my,width:mw,height:mh,fill:'none',stroke:'#9aa5b1'},s);lab(s,mx+mw*0.8,my+mh*0.15,'Gʻazab hududi',{fill:C.red});lab(s,mx+mw*0.22,my+mh*0.85,'Nafrat hududi',{fill:C.purple});
  ktxt(s,mx+mw/2,my+mh+18,'Koʻz ochilishi →',{size:12,anchor:'middle'});ktxt(s,mx-6,my+mh,'Burilish↓',{size:12,anchor:'end'});el('circle',{cx:X(v.open),cy:Y(v.turn),r:8,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  out(h).innerHTML=rd({anger:'Gʻazab — yaqinlashib, katta ochilgan koʻz',disgust:'Nafrat — tisarilib, qisilgan koʻz',mix:'Gʻazab aralash nafrat — qaysi biri oldinda boʻlishini tanlang'}[zone])+' · koʻz '+f2(v.open,2)+', burilish '+f2(v.turn,2)+'.';}
  allIn(h,draw);draw();};
P.p6_strong=function(h){FPANEL(h,{map:function(v){if(v.way==='nausea')return {bIn:0.8,bOut:0.1,bGap:0.5,open:1.25,pupil:0.7,hand:'mouth',dark:0.4,sweat:1,tilt:-6};var p=mixFace('disgust','anger',v.w);p.teeth=1;p.mO=0.3;p.wave=0.3;p.mW=1.15;p.tilt=8*v.w;return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.way==='attack'){var o=v.w*0.6+(1-v.w)*1.05;gauge(s,330,60,200,'Nafrat ulushi',v.w,0,1,C.purple);gauge(s,330,110,200,'Aralash koʻz ochilishi',o,0.6,1.05,C.navy,f2(o,2));ktxt(s,330,165,f2(v.w,2)+' × 0.6 + '+f2(1-v.w,2)+' × 1.05 = '+f2(o,2),{size:12.5});}else{ktxt(s,330,60,'Koʻngil aynish tarmogʻi',{size:16,fill:C.navy,weight:'bold'});ktxt(s,330,90,'Qoʻl ogʻizda · qosh 八 shakl · koʻz katta',{size:13});ktxt(s,330,115,'(nafrat ulushi ishlatilmaydi)',{size:12.5});}},
  info:function(ps,v){if(v.way==='nausea')return rd('Koʻngil aynishi (kuchli nafrat) — qoʻl ogʻizga bordi');var t=v.w>=0.6?'Jirkanib jahl (nafrat oldinda)':v.w<=0.4?'Gʻazab oldinda turgan yuz':'Nafrat va gʻazab teng';return rd(t);}});};

/* ---------- 7부 그림자와 AI ---------- */
P.p7_shadow=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var cx=170,cy=150,R=88;
  var p=v.emo==='sad'?intens('sad',6):v.emo==='fear'?intens('fear',7):intens('anger',6);if(v.emo==='sad')p.pitch=-0.4;var mk=v.emo==='sad'?'haru':v.emo==='fear'?'moa':'doctor';face(s,cx,cy,R,p,{mark:mk});
  if(v.on){var dfs=el('defs',{},s);var cp=el('clipPath',{id:'shc'},dfs);el('ellipse',{cx:cx,cy:cy+0.05*R,rx:R,ry:1.08*R},cp);var g=el('g',{'clip-path':'url(#shc)'},s);
    if(v.emo==='sad')el('rect',{x:cx,y:cy-1.2*R,width:R*1.2,height:2.5*R,fill:'#1b2040',opacity:0.38},g);
    if(v.emo==='fear'){[-1,1].forEach(function(sd){shadowBlob(g,cx+sd*0.4*R,cy-0.12*R,0.3*R,0.12*R,0.4);shadowBlob(g,cx+sd*0.15*R,cy+0.38*R,0.07*R,0.14*R,0.35);shadowBlob(g,cx+sd*0.9*R,cy-0.2*R,0.12*R,0.3*R,0.3);});}
    if(v.emo==='anger')el('path',{d:'M'+P2(cx-R,cy-0.2*R)+' L'+P2(cx-0.1*R,cy-1.1*R)+' L'+P2(cx-0.4*R,cy+1.1*R)+' L'+P2(cx-R,cy+1.1*R)+'Z',fill:'#1b2040',opacity:0.35},g);
    if(v.emo==='fear')shadowBlob(s,cx,cy+1.2*R,0.45*R,0.18*R,0.45);}
  if(v.flat)el('rect',{x:0,y:0,width:W,height:H,fill:'#1b2040',opacity:0.35},s);
  ktxt(s,340,60,{sad:'Qaygʻu: egik yuzning yarmi',fear:'Qoʻrquv: koʻz kosasi, burun yoni, chakka, boʻyin',anger:'Gʻazab: yon orqadan yorugʻlik'}[v.emo],{size:13.5,fill:C.navy,weight:'bold'});ktxt(s,340,90,'Soya: '+(v.on?'Mos joy':'Yoʻq')+(v.flat?' · hammasi qorongʻi':''),{size:13});
  out(h).innerHTML=v.flat?'Butun yuzni qoraytirsangiz, hissiyot kuchaymaydi — sahna tunga aylanadi.':v.on?'Ayni ifoda bir pogʻona kuchliroq koʻrinadi — soya hissiyotga mos joyga qoʻyildi.':'Soya yoʻq, yuz yassi. Mos joyga soya yoqib koʻring.';}
  allIn(h,draw);draw();};
P.p7_under=function(h){FPANEL(h,{map:function(v){return {mC:0.5,low:0.3,open:0.9,under:Math.max(0,-v.light)*0.95,hl:v.nohl?0:1};},opt:{},
  extra:function(s,l,v){var y=v.light>=0?20:300;el('circle',{cx:300,cy:y,r:12,fill:'#f2b705',stroke:'#c98a00'},s);arrow(s,300,v.light>=0?36:284,230,150,{stroke:'#c98a00',dash:'5 4'});ktxt(s,330,60,'Yorugʻlik: '+(v.light>0.2?'Tepadan':v.light<-0.2?'Pastdan':'Old yaqinidan'),{size:15,fill:C.navy,weight:'bold'});ktxt(s,330,90,'Ifoda: ayni tabassum',{size:13});},
  info:function(ps,v){return rd(v.light<-0.3?(v.nohl?'Vahimali tabassum (yovuz rol)':'Shum tabassum'):'Iliq tabassum')+' — ifoda qismlarining birortasi ham oʻzgartirilmadi.';}});};
var PT={joy:[['lips closed, only the mouth corners slightly lifted, eyes calm and NOT curved','DO NOT: no teeth, no open mouth'],['lower eyelids lifted by the cheeks, outer brow tips lowered, mouth corners up, lips slightly open','keep the head straight'],['eyes closed in upward crescents, mouth open with the corners up','SPREAD: head tilted back, hands clasped near the chest, light sparkles']],
 anger:[['brows slightly drawn together, mouth firmly closed with the corners down, glancing away','DO NOT: no teeth, no shouting'],['inner brows pressed down onto the eyes, small irises with white around them, long furrow lines','keep the body still'],['mouth wide open in a shout with the corners pulled DOWN, brows pressed low','SPREAD: body leaning forward, seen from above, strong shadows on the brows and neck']],
 sad:[['inner brows slightly raised, small closed mouth','DO NOT: no tears; SPREAD only: head lowered, eyes looking down'],['inner brows raised, lips pressed, tears welling but not falling','keep the face composed'],['eyes squeezed shut, inner brows raised high, mouth stretched wide sideways showing teeth, nose and cheeks flushed','SPREAD: one hand on the cheek, two-line tear streaks']],
 surprise:[['lips closed, both eyebrows lifted above the eyes, gaze toward the source','DO NOT: no open mouth'],['brows arched high, small irises with white around them, jaw dropped so the face is longer','keep the hands down'],['brows high, small irises, jaw dropped','SPREAD: upper body recoiling backward, one hand to the mouth, hair flicking up']],
 fear:[['eyes slightly wider than usual, inner brows drawn together, outer ends NOT raised, mouth corners slanting down','DO NOT: no tears; gaze darting aside'],['worried slanted brows with furrow, eyes wide, trembling wavy lips','head turned away while the eyes still look at the threat'],['eyes wide with tiny trembling irises, deep furrows, mouth stretched sideways','SPREAD: both hands gripping the cheeks, pale face, deep shadows in the eye sockets']],
 disgust:[['half-lidded eyes, slight furrow','DO NOT: no bared teeth; gaze turned aside, one sweat drop'],['eyes narrowed with a curved line under each eye, furrow between the brows, upper lip raised, crease below the lower lip','head pulled back and turned slightly away'],['narrowed glaring eyes, bared clenched teeth','SPREAD: shoulders hunched, leaning away, head turned']]};
var INTW=['slight (2 of 10)','clear (5 of 10)','overwhelming (9 of 10)'];
P.p7_prompt=function(h){var W=560,H=300;function draw(){var v=vals(h);var t=+v.lv,j=lvIdx(t),e=v.emo;var got=v.parts?t:5+0.5*(t-5);var s=svgOf(h,W,H);bg(s,W,H);face(s,150,135,80,intens(e,Math.round(got)),{mark:MK[MODEL[e]]});
  gauge(s,320,60,210,'Soʻralgan kuch',t,0,10,C.blue,f2(t,0));gauge(s,320,110,210,'Chiqqan kuch (misol)',got,0,10,v.parts?C.green:C.red,f2(got,1));ktxt(s,320,170,v.parts?'Qism qatori bor → soʻralgandek':'Faqat soʻz → 5 + 0.5 × ('+t+' − 5) = '+f2(got,1),{size:12.5});ktxt(s,320,195,LVK[lvIdx(got)]+' · '+LVN[e][lvIdx(got)],{size:15,fill:C.navy,weight:'bold'});
  var lines=['Emotion: '+({joy:'joy',anger:'anger',sad:'sadness',surprise:'surprise',fear:'fear',disgust:'disgust'}[e])+'.','Intensity: '+INTW[j]+'.'];if(v.parts){lines.push('Key parts: '+PT[e][j][0]+'.');lines.push(PT[e][j][1]+'.');}
  out(h).innerHTML='<div class="promptbox" style="margin-top:6px"><b>Ifoda matni ('+(v.parts?'toʻrt qator':'ikki qator')+')</b><pre>'+lines.join('\n')+'</pre></div>';}
  allIn(h,draw);draw();};
P.p7_sheet=function(h){var W=560,H=300;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var n=v.n,p=v.p,prob=Math.pow(p,n);var r=rng(7);
  for(var i=0;i<18;i++){var x=20+(i%6)*44,y=30+Math.floor(i/6)*70;var on=i<n;var ok=r()<p;el('rect',{x:x,y:y,width:38,height:60,rx:6,fill:!on?'#f2f4f7':ok?'#e8f6ec':'#fde8e7',stroke:!on?'#d5dbe2':ok?C.green:C.red},s);if(on)ktxt(s,x+19,y+36,ok?'✓':'✗',{size:18,anchor:'middle',fill:ok?C.green:C.red,weight:'bold'});}
  ktxt(s,20,H-40,'Bir misol (tasodifiy): mos boʻlsa ✓, doimiy belgi buzilsa ✗',{size:12,fill:C.muted});
  gauge(s,310,60,220,'Bitta rasm toʻgʻri chiqish ehtimoli p',p,0.8,0.99,C.teal,f2(p,2));gauge(s,310,115,220,n+'-ta rasmning hammasi toʻgʻri chiqish ehtimoli',prob,0,1,prob>=0.8?C.green:prob>=0.5?C.orange:C.red,f2(prob,2));ktxt(s,310,180,f2(p,2)+'^'+n+' ≈ '+f2(prob,2),{size:14,fill:C.navy,weight:'bold'});
  out(h).innerHTML=n+'-ta rasmda yuz bir xil chiqish ehtimoli = '+f2(p,2)+'^'+n+' ≈ <b>'+f2(prob,2)+'</b>. '+(prob<0.6?'Hammasini birdan yaratsangiz, qayerdadir xato chiqishi ehtimoli katta — tayanch rasmni biriktirib, bittadan qisman tuzating.':'Tayanch rasm va qisman tuzatish bilan oshirilgan ehtimol (misol).');}
  allIn(h,draw);draw();};

/* ---------- 8부 실패 사례 실험실 ---------- */
var CHK=['① Hissiyot — kalit signal bormi','② Qism yoʻnalishi — lab uchi, qosh, chap-oʻng','③ Kuch — zaif·oʻrta·kuchli toʻgʻrimi','④ Yorugʻlik·belgi — soya joyi, ter, koʻz yoshi','⑤ Doimiy belgi — soch bezagi, koʻzoynak, kiyim'];
var FCASE=[[1,'Qoʻrquvning katta koʻzi yoʻq, qaygʻuga oʻtib ketgan','eyes open WIDE with white visible above and below small irises',{e:'fear',m:'moa',p:{open:0.6,pupil:1}}],
 [1,'Nafratning qisiq koʻzi oʻrniga gʻazabning baqraygan koʻzi','eyes NARROWED, head pulled back and turned slightly away, upper lip raised',{e:'disgust',m:'haru',p:{open:1.1,low:0,noseWr:0,gx:0,tilt:0}}],
 [2,'Baqirayotgan ogʻizning uchlari tepaga koʻtarilgan','the shouting mouth corners pulled DOWN, body leaning forward',{e:'anger',t:9,m:'doctor',p:{mC:0.6}}],
 [2,'Lab uchi faqat bir tomonda koʻtarilib, mazax boʻlib qolgan','BOTH mouth corners lifted evenly and slightly, eyes calm',{e:'joy',t:2,m:'',p:{mAsym:0.7,open:0.6,low:0.5,mC:0.3}}],
 [3,'Sal tabassum oʻrniga 6~7 kuchli kulgi','lips CLOSED, no teeth, only the corners slightly lifted',{e:'joy',t:7,m:'moa',p:{}}],
 [3,'Yosh koʻp, yuz esa xotirjam','the face crumples — eyes squeezed shut, mouth wide sideways, flushed nose',{e:'sad',t:2,m:'haru',p:{tear:2}}],
 [4,'Yorugʻ, yassi nur; soya ham, ter ham yoʻq','low side light, deep shadows in the eye sockets and under the chin, cold sweat',{e:'fear',t:7,m:'moa',p:{sweat:0,dark:0,under:0}}],
 [5,'Kuchli ifodada Haru tugunlari va toʻq koʻk tolasi buzilgan','keep EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs',{e:'surprise',t:8,m:'',p:{}}]];
P.p8_order=function(h){var step=0,last=-1;var W=560,H=330;function draw(){var v=vals(h);var k=+v.case;if(k!==last){step=0;last=k;}var F=FCASE[k];var s=svgOf(h,W,H);bg(s,W,H);
  var fc=F[3],p=ext(intens(fc.e,fc.t||5),fc.p);face(s,120,140,72,p,{mark:fc.m});
  CHK.forEach(function(t,i){var y=40+i*52,st=i<step?(i+1===F[0]?'fail':'pass'):'todo';var g=el('g',{style:'cursor:pointer'},s);el('rect',{x:250,y:y-22,width:290,height:40,rx:8,fill:st==='fail'?'#fde8e7':st==='pass'?'#e8f6ec':'#fff',stroke:st==='fail'?C.red:st==='pass'?C.green:'#d5dbe2'},g);
    ktxt(g,262,y+3,t,{size:12.5,fill:C.ink});if(st!=='todo')ktxt(g,528,y+3,st==='fail'?'✗ ilk toʻxtash':'✓',{size:12.5,anchor:'end',fill:st==='fail'?C.red:C.green,weight:'bold'});
    g.addEventListener('click',function(){if(i===step&&step<F[0]){step++;draw();}});});
  out(h).innerHTML=step<F[0]?'Yuqoridan boshlab <b>'+(step+1)+'-qator</b>ni bosib tekshiring.':'Ilk toʻxtagan joy: <b>'+CHK[F[0]-1]+'</b> — '+F[1]+'. Tuzatiladigan bitta boʻlak: <code>'+F[2]+'</code> (qolgan qatorlar tuzatgandan keyin qayta koʻriladi)';}
  allIn(h,draw);draw();};
P.p8_drift=function(h){FPANEL(h,{map:function(v){var p={bIn:0.85,bOut:0.85,open:1.3,mO:0.6,mW:0.7};if(v.big){p.pupil=1.1;p.hl=3;}if(v.mouth){p.mO=1;p.mW=1.25;}if(v.puff)p.puff=1;return p;},opt:function(v){return {mark:'moa',nonose:v.short};},
  extra:function(s,l,v){if(v.tear)[-1,1].forEach(function(sd){for(var k=0;k<3;k++)el('circle',{cx:170+sd*(70+k*12),cy:150+k*16,r:7-k,fill:'#7cc4ec',stroke:'#3d86b8'},s);});
    var n=(v.big?1:0)+(v.mouth?1:0)+(v.tear?1:0)+(v.puff?1:0)+(v.short?1:0);gauge(s,330,60,200,'Yosh koʻrsatadigan ishoralar',n,0,5,n>=3?C.red:n>=2?C.orange:C.teal,n+' / 5');ktxt(s,330,120,n>=3?'Katta yoshli qahramon bolaga oʻxshay boshladi':'Hali katta yoshli deb oʻqiladi',{size:13,fill:n>=3?C.red:C.ink,weight:'bold'});},
  info:function(ps,v){var n=(v.big?1:0)+(v.mouth?1:0)+(v.tear?1:0)+(v.puff?1:0)+(v.short?1:0);return 'Yosh koʻrsatuvchi signallar '+n+' / 5. '+(n>=3?'Boʻrttirishni yuzda emas, yoyilishda (bosh, qoʻl, soya) qiling va matnga katta yosh hamda mutanosiblikni yozing.':'Bittalab yana yoqib koʻring. Uchtasi qoʻshilsa, yosh kichik koʻrinadi (misol).');}});};
/* ===================== 실전 연습장 (08 감정 세기 편) ===================== */
function practice(){tpl();var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'assemble');
  assemble();guessDesk();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 세기 조립대: 목표(감정 × 세기)마다 판정 규칙 */
var ASM={smile:['Zaif sevinch · tabassum','joy',2,'moa',function(v){return [['Lab uchi sal (0.2~0.6)',v.mC>=0.2&&v.mC<=0.6],['Ogʻiz yopiq (0.1 dan kam)',v.mO<0.1],['Koʻz oʻzgarmaydi (0.85 va koʻp)',v.open>=0.85],['Yosh va ter yoʻq',v.tear===0&&v.sweat===0]];}],
 glare:['Oʻrta gʻazab · xoʻmrayish','anger',5,'doctor',function(v){return [['Qosh ichki uchi pastda (−0.5 va kam)',v.bIn<=-0.5],['Qosh chimirilgan (0.5 va yuqori)',v.bGap>=0.5],['Koʻz katta (1.0 va koʻp)',v.open>=1.0],['Ogʻiz katta ochilmaydi (0.3 dan kam)',v.mO<0.3]];}],
 anxious:['Zaif qoʻrquv · xavotir','fear',2,'moa',function(v){return [['Qosh ichki uchi tepada (0.3 va koʻp)',v.bIn>=0.3],['Qosh uchi oʻzgarmaydi (−0.4~0.15)',v.bOut>=-0.4&&v.bOut<=0.15],['Koʻz katta (1.05 va koʻp)',v.open>=1.05],['Ogʻiz yopiq, lab uchi sal pastda',v.mO<0.15&&v.mC<=0&&v.mC>=-0.5]];}],
 sob:['Kuchli qaygʻu · hoʻngrash','sad',9,'haru',function(v){return [['Qosh ichki uchi juda tepada (0.6 va koʻp)',v.bIn>=0.6],['Koʻz mahkam yumuq (0.3 va kam)',v.open<=0.3],['Ogʻiz katta ochiq (0.5 va koʻp)',v.mO>=0.5],['Lab uchi pastda (−0.2 va kam)',v.mC<=-0.2]];}]};
function assemble(){var S=document.getElementById('assemble');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,A=ASM[tk];var v={};['bIn','bOut','bGap','open','gy','mC','mO','tear','sweat'].forEach(function(n){v[n]=+q(n).value;});var it=A[4](v);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;
    board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'Toʻgʻri':'Hali',x[1]];}));
    var s=sv(S,'.g1',430,320,'Mening yuzim');face(s,215,140,80,{bIn:v.bIn,bOut:v.bOut,bGap:v.bGap,open:v.open,cc:1,gy:v.gy,mC:v.mC,mO:v.mO,teeth:v.mO>=0.5?1:0,tear:v.tear,sweat:v.sweat},{mark:MK[A[3]]});lab(s,215,312,'Mening yuzim');
    var s2=sv(S,'.g2',360,320,'Maqsad namunasi');face(s2,180,140,80,intens(A[1],A[2]),{mark:MK[A[3]]});lab(s2,180,312,'Maqsad: '+A[0]+(hit[tk]?' ✓':''));
    var M=[!!hit.smile,!!hit.sob,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Maqsad: '+A[0]+'. Mos bandlar '+it.filter(function(x){return x[1];}).length+' / 4.'],['moa','e10','Moa',all?'Baholovchilar buni '+A[0]+'deb oʻqidi!':'Hali mos kelmagan qismlar bor. Yuqoridagi taxtadagi qizil chiziqlarga qarang.'],['fruitfly','e09','Pashsha',{smile:'Zaif sevinchda faqat lab uchlari. Ogʻizni yop.',glare:'Xoʻmrayishda qosh boshini koʻzga yopishtir, koʻzni katta qil.',anxious:'Xavotirda koʻz katta, qosh uchi oʻzgarmaydi.',sob:'Hoʻngrashda yuz buziladi. Koʻz mahkam yumuq, ogʻiz katta.'}[tk]]]);}
  wire(S,upd);upd();}

/* 감정 감별대: 무작위 얼굴의 감정과 세기를 맞히기 */
function guessDesk(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+3);var TT=[2,5,9];var cur=null,pe=null,pl=null,streak=0,seenE={},both=0,wrong=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+EMOK.map(function(e){return '<button type="button" data-e="'+e+'">'+EMN[e]+'</button>';}).join('')+'</div><div class="opts lrow" style="margin-top:6px">'+[0,1,2].map(function(j){return '<button type="button" data-l="'+j+'">'+LVK[j]+'</button>';}).join('')+'</div>';
  function next(){var e=EMOK[Math.floor(r()*6)],j=Math.floor(r()*3);cur=[e,j];pe=null;pl=null;box.querySelectorAll('button').forEach(function(b){b.classList.remove('on','ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',430,300,'Topiladigan yuz');var m=['moa','haru','doctor','sia'][Math.floor((EMOK.indexOf(cur[0])+cur[1])%4)];face(s,215,130,80,intens(cur[0],TT[cur[1]]),{mark:MK[m]});S.querySelector('.g1').setAttribute('data-ans',cur[0]+','+cur[1]);upd();}
  function judge(){if(pe==null||pl==null)return;touched=true;var okE=pe===cur[0],okL=+pl===cur[1];if(okE){streak++;seenE[cur[0]]=1;if(okL)both++;}else{streak=0;wrong++;}
    box.querySelectorAll('[data-e]').forEach(function(b){if(b.dataset.e===pe)b.classList.add(okE?'ok':'no');});box.querySelectorAll('[data-l]').forEach(function(b){if(b.dataset.l===pl)b.classList.add(okL?'ok':'no');});
    var said='Javob: '+EMN[cur[0]]+' · '+LVK[cur[1]]+' ('+LVN[cur[0]][cur[1]]+')';upd(said);setTimeout(next,600);}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){pe=b.dataset.e;box.querySelectorAll('[data-e]').forEach(function(x){x.classList.toggle('on',x===b);});judge();});});
  box.querySelectorAll('[data-l]').forEach(function(b){b.addEventListener('click',function(){pl=b.dataset.l;box.querySelectorAll('[data-l]').forEach(function(x){x.classList.toggle('on',x===b);});judge();});});
  function upd(said){var n=Object.keys(seenE).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri hissiyot',streak,streak>=3],['Topilgan hissiyot',n+' / 6',n===6],['Kuchi ham topildi',both,both>=5],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n===6,both>=5];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',360,200,'Topilgan hissiyot');EMOK.forEach(function(e,i){el('rect',{x:16+(i%3)*112,y:20+Math.floor(i/3)*88,width:102,height:72,rx:8,fill:seenE[e]?'#e8f6ec':'#f2f4f7',stroke:seenE[e]?C.green:'#d5dbe2'},s2);ktxt(s2,67+(i%3)*112,62+Math.floor(i/3)*88,EMN[e]+(seenE[e]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','Doktor',said||'Bitta hissiyot va bitta kuchni tanlang. Avval kalit signalga qarang.'],['haru','e10','Haru','Koʻz kattaligi, qosh boshi, lab uchi tartibida qarash oson.'],['fruitfly','e09','Pashsha','Kuchni yoyilishdan bil. Bosh yoki qoʻl qimirlasa — kuchli.']]);}
  next();}

/* 감정 문장 공방 */
var XK=['emo','lv','key','spread','light','who','frame'],XN={emo:'Hissiyot',lv:'kuch',key:'Kalit qism',spread:'Yoyilish·taqiq',light:'Yorugʻlik',who:'Shaxs va doimiylar',frame:'Kompozitsiya va fon'};
var KEYOK={joy:'lowlid',anger:'innerdown',sad:'innerup',surprise:'arch',fear:'wide',disgust:'narrow'};
var KEYTXT={lowlid:'lower eyelids lifted by the cheeks, outer brow tips lowered, mouth corners pulled up',innerdown:'inner brows pressed down onto the eyes, eyes wide, furrow lines',innerup:'inner ends of the brows raised and drawn together, mouth corners down',arch:'brows arched high far above the eyes, small irises, jaw dropped',wide:'eyes WIDE with white around small irises, worried slanted brows with furrow',narrow:'eyes narrowed with a curved line beneath, furrow, upper lip raised, chin crease'};
function wsPrompt(o){var L=[],score=0,miss=[],warn=[];
  if(o.emo){score++;L.push('Emotion: '+({joy:'joy',anger:'anger',sad:'sadness',surprise:'surprise',fear:'fear',disgust:'disgust'}[o.emo])+'.');}else miss.push('Hissiyot');
  if(o.lv!==''){score++;L.push('Intensity: '+INTW[+o.lv]+'.');}else miss.push('kuch');
  if(o.key){score++;L.push('Key parts: '+KEYTXT[o.key]+'.');if(o.emo&&KEYOK[o.emo]!==o.key)warn.push('Kalit qism '+EMN[o.emo]+'-ga mos emas — qoʻshni hissiyot deb oʻqilishi mumkin.');}else miss.push('Kalit qism');
  if(o.spread){score++;L.push(o.spread==='forbid'?'DO NOT: no teeth, no tears, no open mouth.':o.spread==='spread'?'SPREAD: head and hands move (tilted head, hands to the face).':'(no extra movement)');
    if(o.lv==='0'&&o.spread==='spread')warn.push('Zaif kuchga yoyilish qoʻshsangiz, kuch oshib ketadi.');if(o.lv==='2'&&o.spread==='forbid')warn.push('Kuchli darajaga taqiq qatori qoʻshsangiz, kuch bosiladi.');}else miss.push('Yoyilish·taqiq');
  if(o.light){score++;L.push(o.light==='match'?'Lighting: shadows placed to fit the emotion.':o.light==='under'?'Lighting: from below the chin.':'Lighting: soft even light.');if(o.light==='under'&&(o.emo==='joy'||o.emo==='sad')&&o.lv!=='2')warn.push('Pastdan tushgan yorugʻlik '+EMN[o.emo]+'-ni shum tusga kiritadi (ataylab boʻlmasa, olib tashlang).');}else miss.push('Yorugʻlik');
  if(o.who){score++;L.push(o.who==='haru'?'Character: Haru (adult in her twenties) — EXACTLY TWO hair buns, ONE navy streak in the CENTER of the bangs; attach the reference sheet.':'Character: Haru.');if(o.who==='name')warn.push('Faqat ism yozilsa, kuchli ifodada doimiy belgilar buziladi.');}else miss.push('Shaxs');
  if(o.frame){score++;L.push(o.frame==='bust'?'Bust portrait, plain white background.':'(framing not set)');}else miss.push('Kompozitsiya');
  return {text:L.join('\n'),score:score,miss:miss,warn:warn};}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  var SEL={emo:[['','(tanlang)']].concat(EMOK.map(function(e){return [e,EMN[e]];})),lv:[['','(tanlang)'],['0','Kuchsiz'],['1','Oʻrta'],['2','Kuchli']],key:[['','(tanlang)'],['lowlid','Pastki qovoq·lab uchi'],['innerdown','Qosh boshi pastda, koʻzga yopishgan'],['innerup','Qosh boshi koʻtarilgan (八 shakl)'],['arch','Uch yoy·kichik qorachiq'],['wide','Katta koʻz + 八 shakl + qosh orasi'],['narrow','Qisiq koʻz + uch nuqta']],
    spread:[['','(tanlang)'],['forbid','Taqiq qatori (tish, yosh, ochiq ogʻiz yoʻq)'],['none','Oʻzgarishsiz'],['spread','Yoyilish (bosh·qoʻl)']],light:[['','(tanlang)'],['flat','Tekis yorugʻlik'],['match','Hissiyotga mos soya'],['under','Pastdan tushgan yorugʻlik']],who:[['','(tanlang)'],['haru','Haru (doimiy belgi + tayanch varaq)'],['name','Faqat ism']],frame:[['','(tanlang)'],['bust','Koʻkrakdan yuqori, oq fon'],['none','(yozilmagan)']]};
  box.innerHTML=XK.map(function(k){return '<label>'+XN[k]+' <select name="'+k+'">'+SEL[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]');var hitA=false,hitB=false;
  function get(){var o={};XK.forEach(function(k){o[k]=S.querySelector('[name='+k+']').value;});return o;}
  function upd(e){if(e)touched=true;var o=get(),r=wsPrompt(o);var add=job.value==='edit'?'\nInpaint ONLY the brows, eyes, mouth and cheeks; keep the hair buns, navy streak, clothes and framing unchanged.':job.value==='sheet'?'\nMatch the framing of the other portraits in the 18-expression sheet.':'';S.querySelector('.g1 pre').textContent=r.text+add;
    var need={key:o.who==='haru'&&o.frame==='bust',edit:o.who==='haru'&&!!o.emo,sheet:o.who==='haru'&&o.lv!==''&&o.frame==='bust'}[job.value];
    if(touched&&o.emo==='sad'&&o.lv==='0'&&o.key==='innerup'&&o.spread==='forbid')hitA=true;
    if(touched&&o.emo==='fear'&&o.lv==='2'&&o.key==='wide'&&o.spread==='spread'&&o.light==='match')hitB=true;
    board(S.querySelector('.board'),[['Tekshiruv roʻyxati',r.score+' / 7',r.score===7],['Soʻralgan holatga moslash',need?'Toʻgʻri':'Yetishmaydi',need],['Ziddiyat ogohlantirishi',r.warn.length+'ta',r.warn.length===0],['Zaif qaygʻu·kuchli qoʻrquv',(hitA?'Qaygʻu ✓ ':'Qaygʻu · ')+(hitB?'Qoʻrquv ✓':'qoʻrquv'),hitA&&hitB]]);
    var s=sv(S,'.g2',360,300,'Gap boʻyicha chizilgan namuna');var em=o.emo||'joy',t=o.lv===''?5:[2,5,9][+o.lv];var p=o.emo?intens(em,t):FP();if(o.emo&&o.key&&KEYOK[em]!==o.key)p=ext(p,{open:o.key==='wide'?1.3:o.key==='narrow'?0.55:p.open});if(o.light==='under')p.under=0.6;face(s,180,130,74,p,{mark:o.who==='haru'?'haru':''});
    var M=[r.score===7&&r.warn.length===0,hitA,hitB];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Soʻralgan holat: '+job.options[job.selectedIndex].text+'. '+(need?'Kerakli boʻlaklar bor.':'Bu holatga zarur boʻlak yetishmaydi (avval shaxs, doimiylar va kompozitsiya).')],['haru','e10','Haru','Tekshiruv roʻyxati '+r.score+' / 7'+(r.miss.length?', yetishmaydi: '+r.miss.join(', '):'!')],['fruitfly','e09','Pashsha',r.warn.length?r.warn[0]:'Ziddiyat yoʻq. Boʻlaklar bir-biriga mos.']]);}
  wire(S,upd);var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='Nusxa olindi';},function(){cp.textContent='Oʻzingiz belgilab nusxa oling';});});upd();}

/* 진단 데스크 */
var DESK_CA=['① Kalit signal yoʻq (katta koʻz)','① Kalit signal almashgan (qisiq koʻz)','② Lab uchi yoʻnalishi teskari','② Lab uchlari nosimmetrik','③ Kuch haddan ortiq','③ Yuz kuchi zaif (faqat yosh)','④ Yorugʻlik·belgi yoʻq','⑤ Doimiy belgi buzilgan'];
var DESK_SYM=['Qoʻrqqan yuz soʻralgan, ammo koʻz yarim yumilib, qaygʻuli koʻrinadi','Jirkangan yuz soʻralgan, ammo koʻzini baqraytirib, toʻgʻriga xoʻmrayadi','Baqirayotgan qahr, ammo lab uchlari koʻtarilib, qattiq kulayotgandek','Xush kelibsiz tabassumi, ammo bir lab uchi koʻtarilib, mazax qilayotgandek','Sokin sahnadagi sal tabassum, ammo tishlari koʻrinib keng kuladi','Hoʻngrash sahnasi, ammo yuz xotirjam, faqat yosh sharsharadek oqadi','Chiroq oʻchgan yoʻlakdagi qoʻrquv sahnasi, ammo yorugʻ old nur, soya yoʻq','Uch ifoda rasmidan birida tugun bitta, birida toʻq koʻk tola yoʻq'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='Alomat: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});upd();}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri',streak,streak>=3],['Topilgan turlar',n+' / 8',n===8],['Topildi',right,right>0],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=sv(S,'.g2',360,200,'Topilgan xato turlari');CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    var F=FCASE[cur][3];var s1=sv(S,'.g1',430,240,'Alomatli yuz');face(s1,215,110,72,ext(intens(F.e,F.t||5),F.p),{mark:F.m,body:false});
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Tartib: ① hissiyot → ② qism yoʻnalishi → ③ kuch → ④ yorugʻlik·belgi → ⑤ doimiy belgi.'],['sia','e10','Sia','Ketma-ket '+streak+'ta, topilgan turlar '+n+' / 8.'],['x2','e09','Baholovchi X2',wrong?'Xato qilganlaringizni 8-qismdagi xato kartalaridan qayta koʻring.':'Hali bitta ham xato yoʻq!']]);}
  next();}

/* 빈 표정 시트 18장 (practice/sheet.html) */
var SHEET_TXT={joy:[['Oʻzgarishsiz','Oʻzgarmaydi (koʻz kulmaydi)','Faqat lab uchi','Yoʻq'],['Uchi pastga','Pastki qovoq koʻtariladi','Lab uchi·sal ochiq','Och qizarish'],['Uchi pastga','Yarim oydek yumuq','Katta ochiq·lab uchi tepada','Bosh orqaga·qoʻl·yaltirash']],
 anger:[['Boshi sal pastga','Odatiy','Mahkam yumuq','Yoʻq'],['Boshi pastda, koʻzga yopishgan','Koʻz oqi keng','Bitta qoziq tish','Qosh orasi ajini uzun'],['Boshi pastda','Kichik qora qorachiq','Baqiriq·lab uchi pastda','Tana oldinga·soya']],
 sad:[['Boshi sal tepaga','Nigoh pastda','Kichik yumuq','Bosh egik'],['Boshi tepada (八 shakl)','Koʻzda yosh','Mahkam yumuq·tish qisilgan','(bir tomchi yosh)'],['Boshi juda tepada','Mahkam yumilgan','Yonga katta ochiq','Burun·yonoq qizil·ikki qator yosh']],
 surprise:[['Ikkalasi tepada','Sal katta·obyektga','Yumish','Yoʻq'],['Baland yumaloq','Kichik qora qorachiq','Iyak tushib, boʻyiga','Yuz uzayadi'],['Baland','Kichik qora qorachiq','Keng ochish','Tana orqaga·qoʻl·soch']],
 fear:[['Boshi yigʻilgan·uchi oʻzgarmas','Katta·nigoh chetda','Lab uchi qiyshiq','Bir tomchi ter'],['八 shakl·qosh orasi','Bir koʻz yumuq·koʻz qiri','Titroq ogʻiz','Bosh burilgan'],['Chuqur qosh orasi','Aylana ichida·katta','Yonga tortilgan','Qoʻl yonoqda·rang oʻchgan']],
 disgust:[['Sal yigʻilgan','Yarim ochiq·chetga','Yumish','Bir tomchi ter'],['Qoshlar orasidagi ajin','Qisiq·koʻz osti egri','Ustki lab koʻtarilgan·iyak ajini','Bosh chetga'],['Chuqur ajin','Qisib koʻtarilgan','Tish gʻijirlatib koʻrsatish','Yelka qisilgan·qoʻl ogʻizda']]};
function tpl(){var T=document.getElementById('tpl');if(!T)return;var sheet=T.querySelector('.tsheet');var mode='blank';var TT=[2,5,9];
  function render(){sheet.innerHTML='';EMOK.forEach(function(e){[0,1,2].forEach(function(j){var d=document.createElement('div');d.className='tcut';
      var svg=el('svg',{viewBox:'0 0 240 200',role:'img','aria-label':EMN[e]+' '+LVK[j]+' rasm oʻrni'});el('rect',{x:0,y:0,width:240,height:200,fill:'#fff'},svg);
      if(mode==='sample')face(svg,120,95,52,intens(e,TT[j]),{mark:'haru',body:false});else{el('rect',{x:1,y:1,width:238,height:198,fill:'#fff',stroke:'#3a3f47','stroke-width':2},svg);el('ellipse',{cx:120,cy:100,rx:52,ry:62,fill:'none',stroke:'#d5dbe2','stroke-dasharray':'5 5','stroke-width':1.5},svg);ln(svg,68,104,172,104,{stroke:'#e3e8ee',w:1});ln(svg,120,38,120,162,{stroke:'#e3e8ee',w:1});ktxt(svg,8,18,EMN[e]+' · '+LVK[j],{size:12,fill:'#9aa5b1'});}
      d.appendChild(svg);var labs=['Ifoda','Qosh','Koʻz','Ogʻiz','Yoyilish·belgi'];var vals=mode==='sample'?[EMN[e]+' '+LVK[j]+' · '+LVN[e][j]].concat(SHEET_TXT[e][j]):['','','','',''];
      d.insertAdjacentHTML('beforeend',labs.map(function(l,k){return '<div class="trow'+(k?' small':'')+'"><b>'+l+'</b><span>'+vals[k]+'</span></div>';}).join(''));sheet.appendChild(d);});});}
  T.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.mode;T.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===b);});
    var f=T.querySelector('.thead');f.querySelectorAll('[data-sample]').forEach(function(x){x.textContent=mode==='sample'?x.dataset.sample:'';});render();});});
  var pr=T.querySelector('[data-print]');if(pr)pr.addEventListener('click',function(){window.print();});render();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Nusxa olindi';},function(){b.textContent='Oʻzingiz belgilab nusxa oling';});else b.textContent='Oʻzingiz belgilab nusxa oling';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Tushuncha qidirish (mas.: qosh, qizarish, aralashtirish)';inp.setAttribute('aria-label','Bilimlar indeksida qidirish');
  var TY={Concept:'Tushuncha',Method:'Usul',Analogy:'Oʻxshatish',Application:'Qoʻllanishi',OpenQuestion:'Ochiq savollar'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Qoʻshni: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">Izohni koʻrish →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Tajribani yuklab boʻlmadi.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
