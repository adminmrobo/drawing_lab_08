/* ===================== 실험 패널 (08 감정 세기 편 · 1~8부, 목차) ===================== */
function ext(p,o){var q=FP(p);for(var k in o)q[k]=o[k];return q;}
function tag(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+txt+'</span>';}
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
function rd(t){return '<b>평가단이 읽은 표정</b>: '+t;}
var MK={moa:'moa',haru:'haru',doctor:'doctor',sia:''};
var EMN={joy:'기쁨',anger:'분노',sad:'슬픔',surprise:'놀람',fear:'공포',disgust:'혐오'};
var EMC={joy:'#e8a317',anger:'#c9302c',sad:'#2458d6',surprise:'#2fa4a0',fear:'#13733a',disgust:'#6b4fb0'};
var MODEL={joy:'moa',anger:'doctor',sad:'haru',surprise:'sia',fear:'moa',disgust:'haru'};
function shadowBlob(s,cx,cy,rx,ry,op){el('ellipse',{cx:cx,cy:cy,rx:rx,ry:ry,fill:'#1b2040',opacity:op==null?0.32:op},s);}

/* ---------- 목차: 감정 × 세기 지도 ---------- */
P.p0_grid=function(h){var nar=(h.clientWidth||800)<600,cur=null;var TT=[2,5,9];
  var c=ctl(h);c.innerHTML='<label>모델 <select name="who"><option value="each" selected>감정마다 그 부의 모델</option><option value="moa">모두 모아</option><option value="haru">모두 하루</option></select></label>';
  function draw(){var who=c.querySelector('select').value;var W=nar?440:780,H=nar?1010:470;var s=svgOf(h,W,H,'감정 × 세기 지도 — 기본 감정 여섯의 약·중·강');bg(s,W,H);
    EMOK.forEach(function(e,i){TT.forEach(function(t,j){var x,y;if(nar){x=110+j*120;y=70+i*160;}else{x=95+i*120;y=95+j*135;}
      var g=el('g',{style:'cursor:pointer'},s);var m=who==='each'?MODEL[e]:who;el('rect',{x:x-55,y:y-62,width:110,height:128,rx:10,fill:(cur&&cur[0]===e&&cur[1]===j)?'#fff7ec':'#fff',stroke:EMC[e],'stroke-width':(cur&&cur[0]===e&&cur[1]===j)?3:1.3},g);
      face(g,x,y-6,33,intens(e,t),{mark:MK[m],body:false});ktxt(g,x,y+60,LVN[e][j],{size:12,anchor:'middle',fill:C.ink});
      g.addEventListener('click',function(){cur=[e,j];draw();});});});
    if(nar){['약','중','강'].forEach(function(t,j){lab(s,110+j*120,18,t+' (세기 '+TT[j]+')',{size:13});});EMOK.forEach(function(e,i){ktxt(s,6,70+i*160-6,EMN[e],{size:12.5,fill:EMC[e],weight:'bold'});});}
    else{EMOK.forEach(function(e,i){lab(s,95+i*120,18,EMN[e],{size:14,fill:EMC[e]});});['약','중','강'].forEach(function(t,j){ktxt(s,W-8,95+j*135-50,t,{size:13,anchor:'end',fill:C.muted,weight:'bold'});});}
    out(h).innerHTML=cur?'<b>'+EMN[cur[0]]+' · '+LVK[cur[1]]+' — '+LVN[cur[0]][cur[1]]+'</b> (세기 '+TT[cur[1]]+'). 이 얼굴을 자세히 배우는 곳: <a href="'+['01_joy','02_anger','03_sad','04_surprise','05_fear','06_disgust'][EMOK.indexOf(cur[0])]+'.html">'+(EMOK.indexOf(cur[0])+1)+'부</a>':'얼굴을 눌러 보세요. 위에서 아래로(좁은 화면은 왼쪽에서 오른쪽으로) 약 → 중 → 강입니다. 강(세기 9)에서는 얼굴 밖으로 번짐(고개·손·기호)이 붙습니다.';}
  c.querySelector('select').addEventListener('change',draw);draw();};

/* ---------- 1부 기쁨 ---------- */
P.p1_signals=function(h){FPANEL(h,{map:function(v){var p={};if(v.low){p.low=0.7;p.open=0.8;}if(v.brow){p.bIn=0.2;p.bOut=-0.15;}if(v.mouth){p.mC=0.9;p.mO=0.3;}if(v.cheek)p.blush=0.3;return p;},opt:{mark:'moa'},
  extra:function(s,l,v){var x=330;var n=(v.low?1:0)+(v.brow?1:0)+(v.mouth?1:0);ktxt(s,x,60,'켜진 신호 '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['아래 눈꺼풀',v.low],['눈썹 꼬리',v.brow],['입꼬리',v.mouth]].forEach(function(r,i){ktxt(s,x,100+i*30,(r[1]?'● ':'○ ')+r[0],{size:14,fill:r[1]?C.green:C.muted});});ktxt(s,x,210,'볼 솟음: '+(v.cheek?'켬':'끔'),{size:13});},
  info:function(ps,v){var n=(v.low?1:0)+(v.brow?1:0)+(v.mouth?1:0);var t=n===0?'무표정':!v.mouth?(v.low?'눈만 웃음 — 졸린 듯하거나 눈웃음만':'무표정에 가까움'):n===1?'웃는 척(억지웃음) — 입만 웃음':n===2?(v.low?'미소':'어색한 미소(눈이 안 웃음)'):'기쁨 — 세 신호가 모두 켜졌습니다';return rd(t)+'. 기쁨의 열쇠는 아래 눈꺼풀, 위 눈꺼풀은 거의 그대로입니다.';}});};
P.p1_knob=function(h){FPANEL(h,{map:function(v){return intens('joy',v.t);},opt:{mark:'moa'},
  extra:function(s,l,v){var x=320,w=210,k=v.t/5;var mc=k*0.9,lo=k*0.7;gauge(s,x,50,w,'입꼬리 (계산값 '+f2(mc,2)+')',Math.min(mc,1),0,1,C.teal);gauge(s,x,100,w,'아래 눈꺼풀 (계산값 '+f2(lo,2)+')',Math.min(lo,1),0,1,C.teal);
    var ov=Math.max(0,mc-1);gauge(s,x,150,w,'넘친 몫(입꼬리)',ov,0,0.8,ov>0?C.red:C.muted,f2(ov,2));ktxt(s,x,220,lvName('joy',v.t),{size:17,fill:C.navy,weight:'bold'});ktxt(s,x,245,'세기 '+v.t+' → 모든 부품 × '+f2(k,2),{size:13});if(spreadN(v.t))ktxt(s,x,270,'번짐 '+spreadN(v.t)+'층 (4단계)',{size:13,fill:C.red,weight:'bold'});},
  info:function(ps,v){var k=v.t/5,mc=k*0.9;return '세기 '+v.t+': 입꼬리 = '+f2(v.t,0)+' ÷ 5 × 0.9 = '+f2(mc,2)+(mc>1?' → 한계 1을 넘쳐 '+f2(mc-1,2)+'이(가) 얼굴 밖으로 번집니다':'')+'. 지금은 <b>'+lvName('joy',v.t)+'</b>.';}});};
P.p1_smile=function(h){FPANEL(h,{map:function(v){return {mC:v.mc,mW:v.mw,low:v.eye?0.6:0,open:v.eye?0.8:1,tilt:v.tilt?10:0,pitch:v.look?-0.25:0,gy:v.look?-0.6:0};},opt:{mark:'moa'},
  extra:function(s,l,v){gauge(s,330,60,200,'입꼬리',v.mc,0,0.8,C.teal);gauge(s,330,110,200,'입 폭',v.mw,0.7,1.25,C.blue);ktxt(s,330,175,'눈 웃음: '+(v.eye?'켬(세기가 올라감)':'끔'),{size:13});ktxt(s,330,200,'양념: '+([v.tilt?'고개 기울임':'',v.look?'올려다보기':''].filter(Boolean).join(' · ')||'없음'),{size:13});},
  info:function(ps,v){var t=v.mc<0.25?'무표정에 가까움 — 입꼬리를 조금 더 올려 보세요':v.eye?'웃음(세기 중) — 눈까지 웃어 약한 기쁨을 넘었습니다':(v.tilt||v.look)?'상냥한 미소(약한 기쁨)':'미소(약한 기쁨) — 눈은 그대로인데도 웃음으로 읽힙니다';if(v.mc>=0.25&&v.mw>=1.15&&!v.eye)t+=' · 입 폭이 넓어 미소가 강조됨';return rd(t);}});};
P.p1_burst=function(h){FPANEL(h,{map:function(v){return intens('joy',v.t);},opt:{mark:'moa'},
  extra:function(s,l,v){if(v.deform){var cx=170,cy=150,R=88;[-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.06*R+(v.t>=7?-0.35*0.12*R:0);el('ellipse',{cx:ex,cy:ey,rx:0.3*R,ry:0.22*R,fill:'#fff6ef'},s);pth(s,'M'+P2(ex-0.18*R*sd*-1,ey-0.12*R)+' L'+P2(ex+0.15*R*sd*-1,ey)+' L'+P2(ex-0.18*R*sd*-1,ey+0.12*R),{stroke:'#2a2f3a',w:R*0.05});});}
    var n=spreadN(v.t);var x=330;ktxt(s,x,50,'번짐 층 '+n+' / 4',{size:16,fill:C.navy,weight:'bold'});['고개가 뒤로 젖혀짐','아래 눈꺼풀 끝까지 — 눈 감김','손이 올라옴','기호(반짝·홍조)'].forEach(function(t,i){ktxt(s,x,85+i*30,(i<n?'● ':'○ ')+(i+1)+'층 '+t,{size:13.5,fill:i<n?C.red:C.muted});});ktxt(s,x,225,lvName('joy',v.t),{size:15,fill:C.ink,weight:'bold'});if(v.deform)ktxt(s,x,250,'데포르메: 눈을 ><로(개그 장면)',{size:12.5,fill:C.orange});},
  info:function(ps,v){var n=spreadN(v.t);return '번짐 층 수 = 최대(0, '+v.t+' − 6) = '+n+'. '+(n?'입은 이미 한계라 더 커지지 않고, 얼굴 밖이 움직입니다.':'세기 6까지는 얼굴 안에서 해결됩니다.')+(v.deform?' 데포르메는 마지막 층(기호)으로만 씁니다.':'');}});};

/* ---------- 2부 분노 ---------- */
function gapRatio(bIn,open,bGap){return (0.37-0.2*open+0.18*bIn-0.02*bGap)/0.17;}
P.p2_gap=function(h){FPANEL(h,{map:function(v){return {bIn:v.bin,bOut:v.bin<0?-0.5*v.bin:0,bGap:v.furrow?0.8:0,open:v.open,low:v.bin<-0.4?0.2:0};},opt:{mark:'doctor'},
  extra:function(s,l,v){var r=Math.max(0,gapRatio(v.bin,v.open,v.furrow?0.8:0));gauge(s,330,70,200,'눈썹–눈 거리 비율',Math.min(r,2),0,2,r<=0.5?C.red:r>=1.3?C.teal:C.blue,f2(r,2));ktxt(s,330,130,'1 = 무표정 거리',{size:12.5});ktxt(s,330,150,'0.5 이하: 분노 쪽 · 1.3 이상: 놀람 쪽',{size:12.5});ktxt(s,330,190,'미간 주름: '+(v.furrow?'있음':'없음'),{size:13});},
  info:function(ps,v){var r=Math.max(0,gapRatio(v.bin,v.open,v.furrow?0.8:0));var t=r<=0.5?(v.open>=0.95?'분노 — 눈썹 머리가 눈에 붙었습니다':'찡그림 — 눈을 가늘게 떠 분노보다 혐오·아픔 쪽'):r>=1.3?'놀람 쪽 — 눈썹이 눈에서 멀어졌습니다':v.bin<-0.2?'진지함·집중 — 아직 거리가 남았습니다':'무표정';return rd(t)+' · 거리 비율 '+f2(r,2)+'.';}});};
P.p2_weak=function(h){FPANEL(h,{map:function(v){var p={};if(v.furrow){p.bIn=-0.3;p.bGap=0.5;}if(v.press){p.mC=-0.3;p.wave=0;}if(v.away)p.gx=0.8;if(v.tail)p.bOut=0.4;if(v.puff){p.pout=1;p.puff=1;}return p;},opt:{mark:'doctor'},
  extra:function(s,l,v){var n=(v.furrow?1:0)+(v.press?1:0)+(v.away?1:0)+(v.tail?1:0);ktxt(s,330,60,'켜진 신호 '+n+'개',{size:16,fill:C.navy,weight:'bold'});ktxt(s,330,90,'입: 다묾(약한 분노의 약속)',{size:13});},
  info:function(ps,v){var n=(v.furrow?1:0)+(v.press?1:0)+(v.away?1:0)+(v.tail?1:0);var t=v.puff?'토라짐 — 귀엽게 토라진 화(성인은 한쪽만 살짝)':n<=1?'무표정에 가까움 — 신호를 하나 더 겹쳐 보세요':n===2?'불쾌(약한 분노)':'짜증(약~중) — 셋 이상 겹치면 세기가 오릅니다';if(v.away&&!v.puff&&n>=2)t+=' · 시선을 피해 불쾌가 강조됨';return rd(t);}});};
P.p2_glare=function(h){FPANEL(h,{map:function(v){var p={bIn:-0.8,bOut:0.4,bGap:0.8,open:1.1,pupil:v.pupil,hl:v.pupil<0.75?0:1,mC:-0.3};if(v.fang){p.mO=0.15;p.mAsym=0.5;p.teeth=1;}return p;},opt:{mark:'doctor'},
  extra:function(s,l,v){var dia=7.8*v.pupil,r=(10-dia)/10;gauge(s,330,60,200,'흰자 비율',r,0,0.6,r>=0.45?C.red:C.teal,f2(r,2));ktxt(s,330,115,'눈 높이 10, 검은자 지름 '+f2(dia,1),{size:12.5});ktxt(s,330,135,'(10 − '+f2(dia,1)+') ÷ 10 = '+f2(r,2),{size:12.5});
    if(v.long)[-1,1].forEach(function(sd){pth(s,'M'+P2(170+sd*5,150-0.36*88)+' q'+P2(sd*3,-20)+' '+P2(sd*1,-48),{stroke:'#2a2f3a',w:1.6,op:.75});});},
  info:function(ps,v){var r=(10-7.8*v.pupil)/10;var t=r>=0.55?'노려봄을 넘어 광기·공포 쪽 — 눈썹 방향을 함께 보세요':r>=0.45?'노려봄(중간 분노)':'화났지만 눈빛이 순함';if(r>=0.45&&v.fang)t+=' · 송곳니로 공격성이 커짐';if(r>=0.45&&!v.fang&&!v.long)t+=' · 차갑게 화난 얼굴';return rd(t)+' · 흰자 비율 '+f2(r,2)+'.';}});};
P.p2_rage=function(h){FPANEL(h,{map:function(v){return {bIn:-0.9,bOut:0.45,bGap:0.9,furrow:1,open:1.1,pupil:0.65,mO:v.mo,mC:v.mc,teeth:1,tongue:1,mW:1.05,pitch:v.lean?-0.35:0,under:v.shade?0.35:0};},opt:{mark:'doctor'},
  extra:function(s,l,v){ktxt(s,330,60,'입꼬리 '+num(v.mc,1),{size:16,fill:v.mc>0.05?C.red:C.green,weight:'bold'});ktxt(s,330,90,v.mc>0.05?'양 끝이 위 → 웃음 쪽':'양 끝이 아래 → 외침',{size:13});ktxt(s,330,120,'몸: '+(v.lean?'앞으로(위에서 내려다본 구도)':'곧게'),{size:13});if(v.lean)arrow(s,330,150,400,150,{stroke:C.orange});},
  info:function(ps,v){var t=v.mc>0.05?(v.mo>=0.6?'크게 웃음·놀람처럼 보임 — 입꼬리를 내려 보세요':'비웃음처럼 보임'):v.mo>=0.6?(v.lean?'격노(강한 분노)':'외침(중~강) — 몸을 앞으로 보내 보세요'):'노려보며 말함(중)';if(v.mc<=0.05&&v.mo>=0.6&&v.lean&&v.shade)t+=' · 그림자로 긴장감까지';return rd(t);}});};

/* ---------- 3부 슬픔 ---------- */
P.p3_brow=function(h){FPANEL(h,{map:function(v){return {bIn:v.bin,bOut:v.bout,mC:v.mouth?-0.6:0,open:v.bin>=0.4?0.8:(v.bout<=-0.3?0.6:1),bGap:v.bin>=0.6?0.3:0};},opt:{mark:'haru'},
  extra:function(s,l,v){var sl=v.bin-v.bout;gauge(s,330,60,200,'눈썹 기울기(안쪽 − 바깥쪽)',sl,-2,2,sl>0?C.blue:C.red,num(sl,2));ktxt(s,330,115,num(v.bin,2)+' − ('+num(v.bout,2)+') = '+num(sl,2),{size:12.5});ktxt(s,330,140,'+ 八자 · − 치켜뜬 눈썹',{size:12.5});},
  info:function(ps,v){var sl=v.bin-v.bout;var t=v.bin>=0.4&&sl>0.3?'슬픔 — 눈썹 머리가 올라갔습니다':v.bin<0.15&&v.bout<=-0.3?'졸음·피곤에 가까움 — 꼬리만 내려가고 머리는 그대로':sl<-0.3?'분노·진지 쪽 — 반대 방향':'무표정에 가까움';return rd(t)+' · 기울기 '+num(sl,2)+'.';}});};
P.p3_down=function(h){FPANEL(h,{map:function(v){var p={pitch:v.head?-0.4:0,gy:v.gaze?0.8:0,bIn:v.brow?0.45:0,bOut:v.brow?-0.2:0};if(v.mouth==='small'){p.mC=-0.25;p.mW=0.75;}if(v.mouth==='he'){p.mC=-1;p.mW=1.2;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'고개 '+(v.head?'숙임':'그대로')+' · 시선 '+(v.gaze?'아래':'정면'),{size:14,fill:C.navy,weight:'bold'});ktxt(s,330,90,'八자 '+(v.brow?'조금':'없음')+' · 입 '+{small:'작게 다묾',he:'ヘ자 크게',flat:'그대로'}[v.mouth],{size:13});},
  info:function(ps,v){var t=v.mouth==='he'?'우스꽝스러운 시무룩 — 입이 너무 커서 세기보다 익살이 앞섬':v.head&&v.gaze&&v.brow?'시무룩(약한 슬픔)':(v.head||v.gaze)?'기운 없음 — 八자를 조금 더하면 시무룩이 분명해집니다':v.brow?'살짝 슬픔':'무표정';return rd(t);}});};
P.p3_hold=function(h){FPANEL(h,{map:function(v){var p={bIn:0.7,bOut:-0.3,open:0.8,low:v.low,tear:v.tear?1:0};if(v.teeth){p.mO=0.15;p.teeth=1;p.mW=1.15;p.mC=-0.3;}else if(v.close){p.mC=-0.35;p.wave=0.2;}if(v.low>=0.5){p.bGap=0.6;p.noseWr=0.4;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'힘을 준 곳: '+(v.teeth?'입(이 악물기)':v.close?'입술(꼭 다묾)':'없음'),{size:14,fill:C.navy,weight:'bold'});gauge(s,330,90,200,'아래 눈꺼풀',v.low,0,0.8,v.low>=0.5?C.red:C.teal);},
  info:function(ps,v){var t=v.low>=0.5?'찡그림 — 슬픔보다 아픔·혐오 쪽으로 기움':v.teeth?'분함이 섞인 슬픔':v.close&&v.low<0.3?'쓸쓸함':'슬픔';if(v.tear&&v.low<0.5)t+=' · 눈물이 맺힘';return rd(t);}});};
P.p3_tears=function(h){FPANEL(h,{map:function(v){var p=intens('sad',v.face);p.tear=v.tear>=6?2:v.tear>=2?1:0;if(p.hand==='cheek'&&v.face<10)p.hand='';return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.tear>=9)[-1,1].forEach(function(sd){for(var k=0;k<3;k++)pth(s,'M'+P2(170+sd*(50+k*7),165)+' q'+P2(sd*4,40)+' '+P2(sd*(2+k*2),95),{stroke:'#5aa9e6',w:3,op:.7});});
    var r=0.8*v.face+0.2*v.tear;gauge(s,330,50,200,'얼굴 세기',v.face,0,10,C.blue,f2(v.face,0));gauge(s,330,95,200,'눈물 양',v.tear,0,10,'#5aa9e6',f2(v.tear,0));gauge(s,330,150,200,'읽힌 세기',r,0,10,C.navy,f2(r,1));ktxt(s,330,200,'0.8 × '+v.face+' + 0.2 × '+v.tear+' = '+f2(r,1),{size:12.5});ktxt(s,330,225,'→ '+LVK[lvIdx(r)],{size:16,fill:C.navy,weight:'bold'});},
  info:function(ps,v){var r=0.8*v.face+0.2*v.tear;var t=v.face<=3&&v.tear>=8?'얼굴은 잔잔한데 눈물만 많아 어색함 — 얼굴부터 무너뜨려 보세요':lvName('sad',Math.round(r));return rd(t)+' · 읽힌 세기 '+f2(r,1)+'.';}});};

/* ---------- 4부 놀람 ---------- */
P.p4_arch=function(h){FPANEL(h,{map:function(v){return {bIn:v.brow?0.9:0,bOut:v.brow?0.85:0,open:v.lid?1.3:1,pupil:v.small?0.68:1,hl:v.small?1:1,mO:v.lip?0.6:0,mW:v.lip?0.7:1};},opt:{},
  extra:function(s,l,v){var n=(v.brow?1:0)+(v.lid?1:0)+(v.lip?1:0);ktxt(s,330,60,'켜진 산 '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['눈썹 산',v.brow],['위 눈꺼풀 산',v.lid],['윗입술 산',v.lip],['검은자 작게',v.small]].forEach(function(r,i){ktxt(s,330,95+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var n=(v.brow?1:0)+(v.lid?1:0)+(v.lip?1:0);var t=v.brow?(n===3?(v.small?'놀람(분명함) — 세 산과 작은 검은자':'놀람 — 검은자를 줄이면 더 놀라 보입니다'):'놀람'):v.lip&&!v.lid?'노래·하품처럼 보임 — 눈썹 산이 없습니다':v.lid?'멍함·긴장 — 눈썹이 그대로입니다':'무표정';return rd(t);}});};
P.p4_still=function(h){FPANEL(h,{map:function(v){var p={bIn:v.brow,bOut:v.brow*0.9,bAsym:v.asym,open:1+v.brow*0.2,gx:v.look?0.8:0,pitch:v.look?0.15:0};if(v.mouth==='o'){p.mO=0.3;p.mW=0.5;}if(v.mouth==='drop')p.mO=0.2;return p;},opt:{},
  extra:function(s,l,v){gauge(s,330,60,200,'눈썹 높이(양쪽)',v.brow,0,1,C.teal);gauge(s,330,110,200,'한쪽만 더',v.asym,0,1,v.asym>=0.4?C.orange:C.muted);ktxt(s,330,170,'입: '+{closed:'다묾',o:'작은 O',drop:'턱 살짝'}[v.mouth]+' · 시선: '+(v.look?'대상 쪽':'정면'),{size:13});},
  info:function(ps,v){var t=v.asym>=0.4?'의문 — 좌우 눈썹이 달라졌습니다':v.brow>=0.4?(v.mouth==='closed'?'멈칫(약한 놀람) — 입을 다물었는데도 놀람':'놀람'):'무표정 — 눈썹을 올려 보세요';if(v.mouth==='o'&&v.brow<0.4)t='휘파람·감탄처럼 보임';return rd(t);}});};
P.p4_jaw=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var m=v.m,u=1.6;
  function head(cx,drop,label){var top=40,eyeY=top+45*u*0.6,len=100+drop;var y0=top,y1=top+len*u*0.9;
    pth(s,'M'+P2(cx-55,y0+30)+' C'+P2(cx-58,y0-10)+' '+P2(cx+58,y0-10)+' '+P2(cx+55,y0+30)+' L'+P2(cx+52,y1-40)+' Q'+P2(cx+35,y1)+' '+P2(cx,y1+4)+' Q'+P2(cx-35,y1)+' '+P2(cx-52,y1-40)+' Z',{stroke:C.ink,w:2.2,fill:'#fff6ef'});
    [-1,1].forEach(function(sd){el('circle',{cx:cx+sd*22,cy:eyeY,r:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);el('circle',{cx:cx+sd*22,cy:eyeY,r:4,fill:'#2b3550'},s);pth(s,'M'+P2(cx+sd*10,eyeY-22)+' Q'+P2(cx+sd*22,eyeY-30)+' '+P2(cx+sd*34,eyeY-24),{stroke:C.ink,w:3});});
    var noseY=eyeY+30;pth(s,'M'+P2(cx+2,noseY-8)+' l-4,8 l4,1',{stroke:C.ink,w:2});var mTop=noseY+14,mh=m*u*0.9;el('ellipse',{cx:cx,cy:mTop+mh/2,rx:14,ry:Math.max(1.5,mh/2),fill:'#8a3442',stroke:C.ink,'stroke-width':2},s);
    var chinGap=y1-(mTop+mh);lab(s,cx,H-14,label+' — 얼굴 길이 '+f2(len,0),{size:12.5});if(chinGap<14)ktxt(s,cx,y1+22,'턱이 눌림',{size:12,anchor:'middle',fill:C.red,weight:'bold'});}
  head(140,0,'윤곽 그대로');head(400,0.7*m,'턱을 내림');
  out(h).innerHTML='입 세로 '+m+' → 놀란 얼굴 길이 = 100 + 0.7 × '+m+' = <b>'+f2(100+0.7*m,0)+'</b>. 윤곽을 그대로 두면 입이 커질수록 턱이 눌려 어색해집니다.';}
  allIn(h,draw);draw();};
P.p4_body=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var p=intens('surprise',8);p.hand=v.hand?'mouth':'';p.shake=0;
  if(v.gag){p.pupil=0.55;p.mO=1;p.mW=1.25;p.hl=0;}var rot=v.dir==='back'?-12:v.dir==='front'?10:0;var g=el('g',{transform:'rotate('+rot+' 170 300)'},s);face(g,170,140,80,p,{});
  if(v.hair)for(var i=0;i<5;i++)pth(g,'M'+P2(120+i*25,52)+' l'+P2(-6+i*3,-26),{stroke:'#3d4250',w:4});
  if(v.dir!=='still')arrow(s,v.dir==='back'?70:270,250,v.dir==='back'?20:320,250,{stroke:C.orange});
  ktxt(s,340,60,'몸: '+{back:'뒤로 물러남',front:'앞으로 내밂',still:'그대로'}[v.dir],{size:15,fill:C.navy,weight:'bold'});ktxt(s,340,90,'손: '+(v.hand?'입 쪽':'없음')+' · 머리카락: '+(v.hair?'튀어 오름':'그대로'),{size:13});if(v.gag)ktxt(s,340,120,'얼굴만 과장(개그)',{size:13,fill:C.orange,weight:'bold'});
  var t=v.gag?'개그 — 얼굴만 과장해 장면의 무게가 가벼워짐':v.dir==='back'?((v.hand||v.hair)?'충격(경악) — 강한 놀람':'충격 쪽 — 손이나 머리카락을 더해 보세요'):v.dir==='front'?'흥미 섞인 놀람(강)':(v.hand?'놀람(중) — 몸 방향을 정하면 강이 됩니다':'깜짝(중)');out(h).innerHTML=rd(t);}
  allIn(h,draw);draw();};

/* ---------- 5부 공포 ---------- */
P.p5_mix=function(h){FPANEL(h,{map:function(v){var p={};if(v.eye){p.open=1.3;p.pupil=0.65;}if(v.brow){p.bIn=0.85;p.bOut=-0.1;}if(v.furrow)p.bGap=0.6;if(v.mouth){p.mO=0.4;p.mC=-0.45;p.mW=1.15;}if(v.sweat)p.sweat=1;if(v.eye&&!v.brow){p.bIn=0.9;p.bOut=0.85;}return p;},opt:{mark:'moa'},
  extra:function(s,l,v){[['크게 뜬 눈(놀람)',v.eye],['八자 눈썹(슬픔)',v.brow],['미간 주름',v.furrow],['입 옆으로',v.mouth],['땀(양념)',v.sweat]].forEach(function(r,i){ktxt(s,330,60+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var t=v.eye&&v.brow&&v.furrow?'공포 — 세 조각이 모였습니다':v.eye&&v.brow?'공포 쪽 — 미간 주름을 더하면 분명해집니다':v.eye?(v.sweat?'놀라서 더운 얼굴(놀람)':'놀람'):v.brow?'슬픔':v.furrow?'찡그림':'무표정';return rd(t);}});};
P.p5_map=function(h){var nar=(h.clientWidth||800)<600,W=nar?420:600,H=nar?620:330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);
  var zone=v.tail>=0.25?'anger':v.open>=1.05?'fear':'sad';var p={bIn:0.5,bOut:v.tail,bGap:0.4,open:v.open,pupil:v.open>=1.05?0.75:1,gx:v.away?0.7:0,mC:-0.3,sweat:zone==='fear'?1:0};
  face(s,nar?210:140,140,74,p,{mark:'moa'});var mx=nar?60:300,my=nar?330:30,mw=nar?320:270,mh=nar?250:260;
  function X(o){return mx+(o-0.6)/(1.35-0.6)*mw;}function Y(t){return my+(0.6-t)/1.2*mh;}
  el('rect',{x:mx,y:Y(0.6),width:mw,height:Y(0.25)-Y(0.6),fill:'#fbe3e2'},s);el('rect',{x:mx,y:Y(0.25),width:X(1.05)-mx,height:Y(-0.6)-Y(0.25),fill:'#e2eafb'},s);el('rect',{x:X(1.05),y:Y(0.25),width:mx+mw-X(1.05),height:Y(-0.6)-Y(0.25),fill:'#e3f3e7'},s);
  el('rect',{x:mx,y:my,width:mw,height:mh,fill:'none',stroke:'#9aa5b1'},s);lab(s,mx+mw/2,Y(0.45),'분노 땅',{fill:C.red});lab(s,(mx+X(1.05))/2,Y(-0.2),'슬픔 땅',{fill:C.blue});lab(s,(X(1.05)+mx+mw)/2,Y(-0.2),'불안 땅',{fill:C.green});
  ktxt(s,mx+mw/2,my+mh+18,'눈 뜬 정도 →',{size:12,anchor:'middle'});ktxt(s,mx-6,my+10,'꼬리↑',{size:12,anchor:'end'});el('circle',{cx:X(v.open),cy:Y(v.tail),r:8,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  out(h).innerHTML=rd({anger:'분노 쪽 — 눈썹 꼬리가 치켜 올라갔습니다',fear:'불안(약한 공포)'+(v.away?' — 시선을 피해 불안이 강조됨':''),sad:'슬픔 — 눈을 더 크게 떠 보세요'}[zone])+' · 눈 뜬 정도 '+f2(v.open,2)+', 꼬리 '+num(v.tail,2)+'.';}
  allIn(h,draw);draw();};
P.p5_flee=function(h){FPANEL(h,{map:function(v){var p={bIn:0.85,bOut:0.1,bGap:0.5,open:1.25,pupil:0.65,mO:0.3,mC:-0.4,mW:1.1};if(v.turn){p.tilt=-8;p.gx=-0.9;}if(v.squeeze)p.eyeAsym=1;if(v.wave)p.wave=0.7;if(v.lower){p.mO=0.45;p.teeth=1;}return p;},opt:{mark:'moa'},
  extra:function(s,l,v){var n=(v.squeeze?1:0)+(v.turn?1:0)+(v.wave?1:0)+(v.lower?1:0);ktxt(s,330,60,'도피 신호 '+n+'개',{size:16,fill:C.navy,weight:'bold'});if(v.turn){arrow(s,330,100,400,100,{stroke:C.orange});ktxt(s,410,105,'고개',{size:12.5});arrow(s,470,130,400,130,{stroke:C.teal});ktxt(s,480,135,'시선',{size:12.5});}},
  info:function(ps,v){var n=(v.squeeze?1:0)+(v.turn?1:0)+(v.wave?1:0)+(v.lower?1:0);var t=n===0?'긴장해서 보는 얼굴 — 도피 신호를 켜 보세요':n===1?'겁먹음(약~중)':'오싹함(중간 공포)';if(v.turn)t+=' · 고개는 돌려도 시선은 대상에';return rd(t);}});};
P.p5_despair=function(h){FPANEL(h,{map:function(v){var p=mixFace('fear','sad',v.w);if(v.hand)p.hand='cheek';if(v.pale)p.dark=0.7;p.tear=v.w<0.5?1:0;return p;},opt:{mark:'moa'},
  extra:function(s,l,v){if(v.ring){var p=l[0][3];[-1,1].forEach(function(sd){var ex=170+sd*0.4*88,ey=150+0.06*88;for(var k=1;k<=2;k++)el('circle',{cx:ex,cy:ey+4,r:k*4,fill:'none',stroke:'#fff','stroke-width':1.4},s);});}
    var o=v.w*1.3+(1-v.w)*0.7;gauge(s,330,60,200,'공포 비율',v.w,0,1,C.green);gauge(s,330,110,200,'섞은 눈 뜬 정도',o,0.7,1.3,C.navy,f2(o,2));ktxt(s,330,165,f2(v.w,2)+' × 1.3 + '+f2(1-v.w,2)+' × 0.7 = '+f2(o,2),{size:12.5});},
  info:function(ps,v){var t=v.w>=0.6?'겁에 질린 절망':v.w<=0.4?'넋이 나간 절망':'절망';t+=(v.hand||v.pale)?' (강)':' (중) — 손이나 핏기를 더하면 강이 됩니다';return rd(t);}});};

/* ---------- 6부 혐오 ---------- */
P.p6_three=function(h){FPANEL(h,{map:function(v){var p={open:1.05};if(v.furrow){p.bIn=-0.5;p.bOut=-0.1;p.bGap=0.7;}if(v.under){p.open=0.6;p.low=0.6;}if(v.chin)p.mC=-0.4;if(v.lip){p.mAsym=0.4;p.noseWr=0.7;p.mO=0.08;p.teeth=1;}return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.chin)pth(s,'M'+P2(170-14,150+0.82*88)+' q14,6 28,0',{stroke:'#2a2f3a',w:1.6,op:.75});if(v.under)[-1,1].forEach(function(sd){pth(s,'M'+P2(170+sd*0.4*88-16,150+0.28*88)+' q16,6 32,0',{stroke:'#2a2f3a',w:1.5,op:.7});});
    var n=(v.furrow?1:0)+(v.under?1:0)+(v.chin?1:0);ktxt(s,330,60,'세 점 '+n+' / 3',{size:16,fill:C.navy,weight:'bold'});[['미간 세로 주름',v.furrow],['눈 밑 곡선(가는 눈)',v.under],['아랫입술 아래 주름',v.chin],['윗입술 들림·콧방울',v.lip]].forEach(function(r,i){ktxt(s,330,95+i*28,(r[1]?'● ':'○ ')+r[0],{size:13.5,fill:r[1]?C.green:C.muted});});},
  info:function(ps,v){var n=(v.furrow?1:0)+(v.under?1:0)+(v.chin?1:0);var t=v.under?(n>=3||v.lip?'혐오(역겨움)':'혐오 쪽'):v.furrow?'분노 — 눈을 크게 뜬 채 미간만 모였습니다':(v.chin||v.lip)?'찡그림':'무표정';return rd(t);}});};
P.p6_gaze=function(h){FPANEL(h,{map:function(v){var p={open:0.55,bIn:-0.2,bGap:0.3};if(v.gaze==='away')p.gx=0.8;if(v.gaze==='closed'){p.open=0.05;p.cc=0;p.mO=0.15;p.bIn=0.2;}if(v.gaze==='down'){p.pitch=0.6;p.gy=0.5;}if(v.smirk){p.mC=0.3;p.mAsym=0.6;}if(v.sweat)p.sweat=1;return p;},opt:{mark:'haru'},
  extra:function(s,l,v){ktxt(s,330,60,'시선·고개: '+{away:'옆으로 피함',closed:'눈 감고 한숨',down:'들고 내려다봄',front:'정면'}[v.gaze],{size:14,fill:C.navy,weight:'bold'});ktxt(s,330,90,'입꼬리: '+(v.smirk?'한쪽만 올림':'그대로')+' · 땀: '+(v.sweat?'있음':'없음'),{size:13});},
  info:function(ps,v){var t={away:v.sweat?'질림(곤란함이 섞임)':'질림',closed:'어이없음',down:v.smirk?'경멸':'내려다봄(거만)',front:v.smirk?'비웃음':v.sweat?'질림':'시큰둥 — 땀이 없으면 화난 듯도 보임'}[v.gaze];return rd(t);}});};
P.p6_map=function(h){var nar=(h.clientWidth||800)<600,W=nar?420:600,H=nar?620:330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);
  var sc=(v.open-0.85)*2-(v.turn-0.5)*1.2;var zone=sc>0.25?'anger':sc<-0.25?'disgust':'mix';var p={bIn:-0.6,bOut:-0.1,bGap:0.7,open:v.open,low:v.open<0.8?0.5:0.1,tilt:v.turn*12,gx:-v.turn*0.6,mC:-0.4,noseWr:zone==='disgust'?0.6:0,teeth:zone==='anger'?1:0,mO:zone==='anger'?0.12:0};
  face(s,nar?210:140,140,74,p,{mark:'haru'});var mx=nar?60:300,my=nar?330:30,mw=nar?320:270,mh=nar?250:260;
  function X(o){return mx+(o-0.4)/0.9*mw;}function Y(t){return my+t*mh;}
  for(var i=0;i<30;i++)for(var j=0;j<26;j++){var o=0.4+0.9*(i+0.5)/30,t=(j+0.5)/26,q=(o-0.85)*2-(t-0.5)*1.2;el('rect',{x:mx+i*mw/30,y:my+j*mh/26,width:mw/30+0.5,height:mh/26+0.5,fill:q>0.25?'#fbe3e2':q<-0.25?'#ece6f7':'#f6efe2'},s);}
  el('rect',{x:mx,y:my,width:mw,height:mh,fill:'none',stroke:'#9aa5b1'},s);lab(s,mx+mw*0.8,my+mh*0.15,'분노 땅',{fill:C.red});lab(s,mx+mw*0.22,my+mh*0.85,'혐오 땅',{fill:C.purple});
  ktxt(s,mx+mw/2,my+mh+18,'눈 뜬 정도 →',{size:12,anchor:'middle'});ktxt(s,mx-6,my+mh,'비킴↓',{size:12,anchor:'end'});el('circle',{cx:X(v.open),cy:Y(v.turn),r:8,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  out(h).innerHTML=rd({anger:'분노 — 다가가며 크게 뜬 눈',disgust:'혐오 — 물러나며 가늘게 뜬 눈',mix:'화가 섞인 혐오 — 어느 쪽을 앞세울지 정하세요'}[zone])+' · 눈 '+f2(v.open,2)+', 비킴 '+f2(v.turn,2)+'.';}
  allIn(h,draw);draw();};
P.p6_strong=function(h){FPANEL(h,{map:function(v){if(v.way==='nausea')return {bIn:0.8,bOut:0.1,bGap:0.5,open:1.25,pupil:0.7,hand:'mouth',dark:0.4,sweat:1,tilt:-6};var p=mixFace('disgust','anger',v.w);p.teeth=1;p.mO=0.3;p.wave=0.3;p.mW=1.15;p.tilt=8*v.w;return p;},opt:{mark:'haru'},
  extra:function(s,l,v){if(v.way==='attack'){var o=v.w*0.6+(1-v.w)*1.05;gauge(s,330,60,200,'혐오 비율',v.w,0,1,C.purple);gauge(s,330,110,200,'섞은 눈 뜬 정도',o,0.6,1.05,C.navy,f2(o,2));ktxt(s,330,165,f2(v.w,2)+' × 0.6 + '+f2(1-v.w,2)+' × 1.05 = '+f2(o,2),{size:12.5});}else{ktxt(s,330,60,'구역질 갈래',{size:16,fill:C.navy,weight:'bold'});ktxt(s,330,90,'손이 입으로 · 눈썹 八자 · 눈 크게',{size:13});ktxt(s,330,115,'(혐오 비율은 쓰지 않음)',{size:12.5});}},
  info:function(ps,v){if(v.way==='nausea')return rd('구역질(강한 혐오) — 손이 입으로 갔습니다');var t=v.w>=0.6?'역겨워서 화남(혐오가 앞섬)':v.w<=0.4?'화가 앞선 얼굴(분노 쪽)':'혐오와 분노 반반';return rd(t);}});};

/* ---------- 7부 그림자와 AI ---------- */
P.p7_shadow=function(h){var W=560,H=330;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var cx=170,cy=150,R=88;
  var p=v.emo==='sad'?intens('sad',6):v.emo==='fear'?intens('fear',7):intens('anger',6);if(v.emo==='sad')p.pitch=-0.4;var mk=v.emo==='sad'?'haru':v.emo==='fear'?'moa':'doctor';face(s,cx,cy,R,p,{mark:mk});
  if(v.on){var dfs=el('defs',{},s);var cp=el('clipPath',{id:'shc'},dfs);el('ellipse',{cx:cx,cy:cy+0.05*R,rx:R,ry:1.08*R},cp);var g=el('g',{'clip-path':'url(#shc)'},s);
    if(v.emo==='sad')el('rect',{x:cx,y:cy-1.2*R,width:R*1.2,height:2.5*R,fill:'#1b2040',opacity:0.38},g);
    if(v.emo==='fear'){[-1,1].forEach(function(sd){shadowBlob(g,cx+sd*0.4*R,cy-0.12*R,0.3*R,0.12*R,0.4);shadowBlob(g,cx+sd*0.15*R,cy+0.38*R,0.07*R,0.14*R,0.35);shadowBlob(g,cx+sd*0.9*R,cy-0.2*R,0.12*R,0.3*R,0.3);});}
    if(v.emo==='anger')el('path',{d:'M'+P2(cx-R,cy-0.2*R)+' L'+P2(cx-0.1*R,cy-1.1*R)+' L'+P2(cx-0.4*R,cy+1.1*R)+' L'+P2(cx-R,cy+1.1*R)+'Z',fill:'#1b2040',opacity:0.35},g);
    if(v.emo==='fear')shadowBlob(s,cx,cy+1.2*R,0.45*R,0.18*R,0.45);}
  if(v.flat)el('rect',{x:0,y:0,width:W,height:H,fill:'#1b2040',opacity:0.35},s);
  ktxt(s,340,60,{sad:'슬픔: 숙인 얼굴의 반쪽',fear:'공포: 눈두덩·코 옆·관자놀이·목',anger:'분노: 비스듬한 뒤쪽 빛'}[v.emo],{size:13.5,fill:C.navy,weight:'bold'});ktxt(s,340,90,'그림자: '+(v.on?'맞는 자리':'없음')+(v.flat?' · 전체 어둡게':''),{size:13});
  out(h).innerHTML=v.flat?'얼굴 전체를 어둡게 하면 감정이 커지는 게 아니라 장면이 밤이 됩니다.':v.on?'같은 표정이 한 단계 강하게 보입니다 — 그림자를 감정에 맞는 자리에 넣었습니다.':'그림자가 없어 평평합니다. 맞는 자리에 그림자를 켜 보세요.';}
  allIn(h,draw);draw();};
P.p7_under=function(h){FPANEL(h,{map:function(v){return {mC:0.5,low:0.3,open:0.9,under:Math.max(0,-v.light)*0.95,hl:v.nohl?0:1};},opt:{},
  extra:function(s,l,v){var y=v.light>=0?20:300;el('circle',{cx:300,cy:y,r:12,fill:'#f2b705',stroke:'#c98a00'},s);arrow(s,300,v.light>=0?36:284,230,150,{stroke:'#c98a00',dash:'5 4'});ktxt(s,330,60,'빛: '+(v.light>0.2?'위에서':v.light<-0.2?'아래에서':'정면 가까이'),{size:15,fill:C.navy,weight:'bold'});ktxt(s,330,90,'표정: 같은 미소',{size:13});},
  info:function(ps,v){return rd(v.light<-0.3?(v.nohl?'섬뜩한 미소(악역)':'불길한 미소'):'따뜻한 미소')+' — 표정 부품은 하나도 바꾸지 않았습니다.';}});};
var PT={joy:[['lips closed, only the mouth corners slightly lifted, eyes calm and NOT curved','DO NOT: no teeth, no open mouth'],['lower eyelids lifted by the cheeks, outer brow tips lowered, mouth corners up, lips slightly open','keep the head straight'],['eyes closed in upward crescents, mouth open with the corners up','SPREAD: head tilted back, hands clasped near the chest, light sparkles']],
 anger:[['brows slightly drawn together, mouth firmly closed with the corners down, glancing away','DO NOT: no teeth, no shouting'],['inner brows pressed down onto the eyes, small irises with white around them, long furrow lines','keep the body still'],['mouth wide open in a shout with the corners pulled DOWN, brows pressed low','SPREAD: body leaning forward, seen from above, strong shadows on the brows and neck']],
 sad:[['inner brows slightly raised, small closed mouth','DO NOT: no tears; SPREAD only: head lowered, eyes looking down'],['inner brows raised, lips pressed, tears welling but not falling','keep the face composed'],['eyes squeezed shut, inner brows raised high, mouth stretched wide sideways showing teeth, nose and cheeks flushed','SPREAD: one hand on the cheek, two-line tear streaks']],
 surprise:[['lips closed, both eyebrows lifted above the eyes, gaze toward the source','DO NOT: no open mouth'],['brows arched high, small irises with white around them, jaw dropped so the face is longer','keep the hands down'],['brows high, small irises, jaw dropped','SPREAD: upper body recoiling backward, one hand to the mouth, hair flicking up']],
 fear:[['eyes slightly wider than usual, inner brows drawn together, outer ends NOT raised, mouth corners slanting down','DO NOT: no tears; gaze darting aside'],['worried slanted brows with furrow, eyes wide, trembling wavy lips','head turned away while the eyes still look at the threat'],['eyes wide with tiny trembling irises, deep furrows, mouth stretched sideways','SPREAD: both hands gripping the cheeks, pale face, deep shadows in the eye sockets']],
 disgust:[['half-lidded eyes, slight furrow','DO NOT: no bared teeth; gaze turned aside, one sweat drop'],['eyes narrowed with a curved line under each eye, furrow between the brows, upper lip raised, crease below the lower lip','head pulled back and turned slightly away'],['narrowed glaring eyes, bared clenched teeth','SPREAD: shoulders hunched, leaning away, head turned']]};
var INTW=['slight (2 of 10)','clear (5 of 10)','overwhelming (9 of 10)'];
P.p7_prompt=function(h){var W=560,H=300;function draw(){var v=vals(h);var t=+v.lv,j=lvIdx(t),e=v.emo;var got=v.parts?t:5+0.5*(t-5);var s=svgOf(h,W,H);bg(s,W,H);face(s,150,135,80,intens(e,Math.round(got)),{mark:MK[MODEL[e]]});
  gauge(s,320,60,210,'요청 세기',t,0,10,C.blue,f2(t,0));gauge(s,320,110,210,'나온 세기(예시)',got,0,10,v.parts?C.green:C.red,f2(got,1));ktxt(s,320,170,v.parts?'부품 줄 있음 → 요청대로':'낱말만 → 5 + 0.5 × ('+t+' − 5) = '+f2(got,1),{size:12.5});ktxt(s,320,195,LVK[lvIdx(got)]+' · '+LVN[e][lvIdx(got)],{size:15,fill:C.navy,weight:'bold'});
  var lines=['Emotion: '+({joy:'joy',anger:'anger',sad:'sadness',surprise:'surprise',fear:'fear',disgust:'disgust'}[e])+'.','Intensity: '+INTW[j]+'.'];if(v.parts){lines.push('Key parts: '+PT[e][j][0]+'.');lines.push(PT[e][j][1]+'.');}
  out(h).innerHTML='<div class="promptbox" style="margin-top:6px"><b>표정 문장 ('+(v.parts?'네 줄':'두 줄')+')</b><pre>'+lines.join('\n')+'</pre></div>';}
  allIn(h,draw);draw();};
P.p7_sheet=function(h){var W=560,H=300;function draw(){var v=vals(h);var s=svgOf(h,W,H);bg(s,W,H);var n=v.n,p=v.p,prob=Math.pow(p,n);var r=rng(7);
  for(var i=0;i<18;i++){var x=20+(i%6)*44,y=30+Math.floor(i/6)*70;var on=i<n;var ok=r()<p;el('rect',{x:x,y:y,width:38,height:60,rx:6,fill:!on?'#f2f4f7':ok?'#e8f6ec':'#fde8e7',stroke:!on?'#d5dbe2':ok?C.green:C.red},s);if(on)ktxt(s,x+19,y+36,ok?'✓':'✗',{size:18,anchor:'middle',fill:ok?C.green:C.red,weight:'bold'});}
  ktxt(s,20,H-40,'한 예(난수): 맞으면 ✓, 고정값이 흔들리면 ✗',{size:12,fill:C.muted});
  gauge(s,310,60,220,'한 장이 맞을 확률 p',p,0.8,0.99,C.teal,f2(p,2));gauge(s,310,115,220,n+'장 모두 맞을 확률',prob,0,1,prob>=0.8?C.green:prob>=0.5?C.orange:C.red,f2(prob,2));ktxt(s,310,180,f2(p,2)+'^'+n+' ≈ '+f2(prob,2),{size:14,fill:C.navy,weight:'bold'});
  out(h).innerHTML=n+'장이 모두 같은 얼굴일 확률 = '+f2(p,2)+'^'+n+' ≈ <b>'+f2(prob,2)+'</b>. '+(prob<0.6?'한 번에 만들면 어딘가 틀릴 가능성이 큽니다 — 기준 그림을 첨부해 한 장씩 부분 수정하세요.':'기준 그림과 부분 수정으로 높인 확률입니다(예시).');}
  allIn(h,draw);draw();};

/* ---------- 8부 실패 사례 실험실 ---------- */
var CHK=['① 감정 — 열쇠 신호가 있나','② 부품 방향 — 입꼬리·눈썹 방향과 좌우','③ 세기 — 약·중·강이 맞나','④ 빛·기호 — 그림자 자리, 땀·눈물','⑤ 고정값 — 머리 장식·안경·옷'];
var FCASE=[[1,'공포의 큰 눈이 빠져 슬픔으로 넘어감','eyes open WIDE with white visible above and below small irises',{e:'fear',m:'moa',p:{open:0.6,pupil:1}}],
 [1,'혐오의 가는 눈 대신 분노의 부릅뜬 눈','eyes NARROWED, head pulled back and turned slightly away, upper lip raised',{e:'disgust',m:'haru',p:{open:1.1,low:0,noseWr:0,gx:0,tilt:0}}],
 [2,'외치는 입의 입꼬리가 위로 올라감','the shouting mouth corners pulled DOWN, body leaning forward',{e:'anger',t:9,m:'doctor',p:{mC:0.6}}],
 [2,'입꼬리가 한쪽만 올라가 비웃음이 됨','BOTH mouth corners lifted evenly and slightly, eyes calm',{e:'joy',t:2,m:'',p:{mAsym:0.7,open:0.6,low:0.5,mC:0.3}}],
 [3,'살짝 미소인데 세기 6~7의 웃음','lips CLOSED, no teeth, only the corners slightly lifted',{e:'joy',t:7,m:'moa',p:{}}],
 [3,'눈물만 많고 얼굴은 잔잔함','the face crumples — eyes squeezed shut, mouth wide sideways, flushed nose',{e:'sad',t:2,m:'haru',p:{tear:2}}],
 [4,'밝고 평평한 빛, 그림자·땀 없음','low side light, deep shadows in the eye sockets and under the chin, cold sweat',{e:'fear',t:7,m:'moa',p:{sweat:0,dark:0,under:0}}],
 [5,'강한 표정에서 하루의 번·남색 줄이 흔들림','keep EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs',{e:'surprise',t:8,m:'',p:{}}]];
P.p8_order=function(h){var step=0,last=-1;var W=560,H=330;function draw(){var v=vals(h);var k=+v.case;if(k!==last){step=0;last=k;}var F=FCASE[k];var s=svgOf(h,W,H);bg(s,W,H);
  var fc=F[3],p=ext(intens(fc.e,fc.t||5),fc.p);face(s,120,140,72,p,{mark:fc.m});
  CHK.forEach(function(t,i){var y=40+i*52,st=i<step?(i+1===F[0]?'fail':'pass'):'todo';var g=el('g',{style:'cursor:pointer'},s);el('rect',{x:250,y:y-22,width:290,height:40,rx:8,fill:st==='fail'?'#fde8e7':st==='pass'?'#e8f6ec':'#fff',stroke:st==='fail'?C.red:st==='pass'?C.green:'#d5dbe2'},g);
    ktxt(g,262,y+3,t,{size:12.5,fill:C.ink});if(st!=='todo')ktxt(g,528,y+3,st==='fail'?'✗ 처음 걸림':'✓',{size:12.5,anchor:'end',fill:st==='fail'?C.red:C.green,weight:'bold'});
    g.addEventListener('click',function(){if(i===step&&step<F[0]){step++;draw();}});});
  out(h).innerHTML=step<F[0]?'위에서부터 <b>'+(step+1)+'번 줄</b>을 눌러 짚어 보세요.':'처음 걸린 곳: <b>'+CHK[F[0]-1]+'</b> — '+F[1]+'. 고치는 조각 하나: <code>'+F[2]+'</code> (나머지 줄은 고친 뒤 다시 봅니다)';}
  allIn(h,draw);draw();};
P.p8_drift=function(h){FPANEL(h,{map:function(v){var p={bIn:0.85,bOut:0.85,open:1.3,mO:0.6,mW:0.7};if(v.big){p.pupil=1.1;p.hl=3;}if(v.mouth){p.mO=1;p.mW=1.25;}if(v.puff)p.puff=1;return p;},opt:function(v){return {mark:'moa',nonose:v.short};},
  extra:function(s,l,v){if(v.tear)[-1,1].forEach(function(sd){for(var k=0;k<3;k++)el('circle',{cx:170+sd*(70+k*12),cy:150+k*16,r:7-k,fill:'#7cc4ec',stroke:'#3d86b8'},s);});
    var n=(v.big?1:0)+(v.mouth?1:0)+(v.tear?1:0)+(v.puff?1:0)+(v.short?1:0);gauge(s,330,60,200,'어려 보이는 신호',n,0,5,n>=3?C.red:n>=2?C.orange:C.teal,n+' / 5');ktxt(s,330,120,n>=3?'성인 캐릭터가 아이처럼 보이기 시작':'아직 성인으로 읽힘',{size:13,fill:n>=3?C.red:C.ink,weight:'bold'});},
  info:function(ps,v){var n=(v.big?1:0)+(v.mouth?1:0)+(v.tear?1:0)+(v.puff?1:0)+(v.short?1:0);return '어려 보이는 신호 '+n+' / 5. '+(n>=3?'과장은 얼굴 대신 번짐(고개·손·그림자)으로 하고, 문장에 성인 나이와 비율을 적으세요.':'하나씩 더 켜 보세요. 셋이 겹치면 나이가 내려가 보입니다(예시).');}});};
