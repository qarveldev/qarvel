{
const T=[
[1,'Liquidation Autopsy','Perps','A forensic verdict on whether your liquidation was fair, with a claim pack ready to file.','5/5','S–M','$9–29 per report, Pro auto-audit','MARK −18.7% vs 6-VENUE MEDIAN · FLAGGED: SUSPICIOUS'],
[2,'ADL Radar','Perps','A live estimate of where your winning position sits in the auto-deleveraging queue.','5/5','M','$15–29/mo + 1–3 bps trims','ADL RANK TOP 2.8% · EST. 1-IN-36 IN A 10% CASCADE'],
[3,'Hold-Cost Curve','Perps','The true cost of holding a position on each venue, day by day, then route to the cheapest.','3/5','S','Free, builder fees on routed orders','$250K ETH LONG · 14 DAYS · VENUE D SAVES $1,912'],
[4,'Crash Replay','Perps','Run your live book through the worst crash hours in history and see what dies.','4/5','M','Free replay, $15–29/mo Pro','SURVIVES 3/5 · $8.4K TOP-UP WOULD SAVE IT'],
[5,'Hedge-My-Bags','Perps','A perp hedge that resizes itself around the spot bags you won\'t sell.','3/5','M','2–5 bps per hedge order, $9/mo','DRAWDOWN −31% → −4% · HEDGE COST 0.9%/MO'],
[6,'Points P&L','Perps','Cost per point against implied value per point, across every farm you run.','5/5','M','Referrals + builder fees + $19/mo','VENUE ROI 2.7x · COST $14.20/PT vs IMPLIED $38/PT'],
[7,'Net Float Meter','On-chain','Is this token\'s tradeable supply really growing? Unlocks and emissions minus buybacks and burns.','3/5','M','$19/mo Pro, $199/mo API','NET FLOAT −0.42%/30D · DEFLATING'],
[8,'Insider Exit Radar','On-chain','Where unlocked and airdropped tokens went, scored per fund and wallet.','3/5','M–L','$29–49/mo, fund API','UNLOCK 42.0M TKN · 46% TO CEX IN 14 DAYS'],
[9,'Pre-TGE Board','On-chain','One consensus FDV across every pre-market, with a track record per venue.','4/5','S–M','Free board, $19–39/mo, referrals','CONSENSUS FDV $2.3B ±18% · BEST VENUE MAE 14%'],
[10,'Weekend Gap Board','On-chain','The weekend price of 24/7 stock perps and tokens against Friday\'s close.','3/5','S–M','Free board, $15–29/mo, hedge fees','IMPLIED GAP +2.8% · ACTUAL +3.1% · HIT RATE 58%'],
[11,'Contagion Map','On-chain','Nested exposure from your wallet down to final collateral, with shock tests.','3/5','M–L','$15–29/mo, B2B $199–999/mo','EXPOSED $4,210 · 18% OF WALLET · 2 HOPS'],
[12,'Cost-Basis Walls','On-chain','Where every holder of any long-tail token bought, and where they will sell.','3/5','M','$19/mo, API','62% SUPPLY UNDERWATER · WALL $0.84 (11.2%)'],
[13,'Seed Tripwires','Safety','Decoy seeds in each place you keep secrets reveal which one leaked.','5/5','S','$39/yr, family $79/yr','TRIPWIRE #4 (PHOTOS) SWEPT · EVACUATE'],
[14,'Keyring Map','Safety','Every API key, agent wallet and delegation that can move your money, on one map.','3/5','M','$9–19/mo, teams $49/mo','RISK 71 → 18 · 6 KEYS REVOKED'],
[15,'CEX Radar','Safety','Your exchange exposure, weighted by live stress signals, with an exit plan per venue.','3/5','M','$15–29/mo, free stress board','EXIT PLAN READY · ETH VIA ARBITRUM · ~6 MIN'],
[16,'Freeze Sprint','Safety','First-hour theft response: trace, freeze requests and an evidence pack.','3/5','M','$99–299 per incident, $49 tax pack','FREEZE REQUESTS SENT → 4 ISSUERS · 00:03:12'],
[17,'Estate Autopilot','Safety','A dead-man switch that closes your leverage before releasing your estate packet.','4/5','M','$149–299/yr, $990 tier','GRACE 7D → 0 · 3 POSITIONS CLOSED · PACKET RELEASED'],
[18,'Address Handshake','Safety','The recipient proves they own the address before a big send.','3/5','S–M','$9–15/mo, $1 per handshake','POISON ATTEMPTS BLOCKED THIS WEEK: 1,284'],
[19,'Parlay X-Ray','Prediction markets','The hidden vig in every prediction-market combo, before you tap.','4/5','S–M','Free extension, $9–19/mo, affiliate','15 LEGS · HOLD 30.9% · PARLAY TAX $4.31M/WK'],
[20,'Probability Gap','Prediction markets','Prediction-market crypto odds against options-implied probability, live.','4/5','M','$49–149/mo + API','BIGGEST GAP +11.4 PTS · BTC > $120K'],
[21,'Maker Report Card','Prediction markets','Markouts and a P&L breakdown for prediction-market makers.','4/5','M','$49–199/mo','YOU: −0.6¢ @10M · DECILE 4/10 · 3 TOXIC MARKETS'],
[22,'Call Receipts','Consumer','Timestamped, auto-graded calls that nobody can fake.','3/5','S','Free, $15–49/mo verified caller','HIT RATE 62% · 48 CALLS'],
[23,'Discipline Stake','Consumer','Your trading rules, enforced by penalties and checked from your wallet.','4/5','S–M','10–20% of forfeits, $5–10/mo','$1,240 NOT LOST · STREAK 11D'],
[24,'Pack EV Index','Consumer','Independent house edge for every on-chain card gacha machine.','3/5','S–M','$9–15/mo, referrals, data','BEST MACHINE NOW 104.2% EV · AVG EDGE 7.9%'],
[25,'Thesis Keeper','AI agents','Write why you\'re in a trade. Get an alert when that reason dies, not when price wiggles.','4/5','S–M','Free for 1, $15–20/mo, exit fees','THESIS BROKEN · 2/4 PILLARS · PRICE STILL +3.1%'],
[26,'Margin Call','AI agents','A voice agent phones you before liquidation. Say "cut half" and it does.','3/5','M','$9–19/mo + 1–1.5 bps','3.8% FROM LIQ → +11.8% BUFFER'],
[27,'Agent P&L','AI agents','Is your trading agent profitable after its own inference bill?','4/5','M','Free for 1 agent, $19–49/mo per agent','NET −$212 → +$148 · COST/DECISION $0.042'],
[28,'Agent Preflight','AI agents','A crypto-specific attack test before an agent gets real keys.','3/5','M','$49–149/mo, $299–999 report','SCORE 82/100 · 3 CRITICAL'],
[29,'Claims vs Chain','AI agents','AI reads the docs, then shows where the project\'s contracts disagree.','4/5','M','Free reports, $19–39/mo, API','3 MISMATCHES · TIMELOCK 48H vs 0H'],
[30,'Blind Backtest','AI agents','Backtests for LLM trading strategies, without the model remembering the future.','4/5','M–L','$29–99/mo + credits','NAIVE +240% vs BLIND +3% · LEAKAGE 237%']];
const AREAS=['All','Perps','On-chain','Safety','Prediction markets','Consumer','AI agents'];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
$('#flt').innerHTML=AREAS.map(a=>`<button type="button" aria-pressed="${a==='All'}" data-a="${a}">${a}</button>`).join('');
$('#grid').innerHTML=T.map(([n,nm,ar,pt,u,b,m,h])=>`<article class="cd" id="t${n}" data-a="${ar}"><span class="ck a"></span><span class="ck b"></span><span class="ck c"></span><span class="ck d"></span><svg class="trc" width="24" height="160" style="left:-1px;top:34px" aria-hidden="true"><path class="b" d="M0.5 0 V70 L12.5 82 V156"/><path class="p" d="M0.5 0 V70 L12.5 82 V156" stroke="#E0784D"/><circle cx="12.5" cy="156" r="3" fill="#101014" stroke="#E0784D"/></svg><svg class="trc" width="24" height="160" style="right:-1px;bottom:34px" aria-hidden="true"><path class="b" d="M23.5 160 V90 L11.5 78 V4"/><path class="p" d="M23.5 160 V90 L11.5 78 V4" stroke="#00ECFC"/><circle cx="11.5" cy="4" r="3" fill="#101014" stroke="#00ECFC"/></svg>
<div class="top"><span class="num">#${n}</span><h2>${esc(nm)}</h2><span class="area">${esc(ar)}</span></div>
<canvas data-n="${n}" role="img" aria-label="${esc(nm)} animated mock chart"></canvas>
<p class="hl">${esc(h)}</p><p class="pt">${esc(pt)}</p>
</article>`).join('');

document.addEventListener('click',e=>{const f=e.target.closest('.flt button');if(!f)return;document.querySelectorAll('.flt button').forEach(b=>b.setAttribute('aria-pressed',b===f));const a=f.dataset.a;document.querySelectorAll('.cd').forEach(c=>c.style.display=a==='All'||c.dataset.a===a?'':'none')});

/* ---------- drawing kit ---------- */
const K={bg:'#101014',gr:'#2E2F38',mu:'#6A6B75',sub:'#B8B8B8',ink:'#EDEDED',cy:'#00ECFC',or:'#E0784D',ye:'#FFF185',pk:'#FA7A89',wh:'#FFFFFF'};
const FN="'Source Code Pro',ui-monospace,Menlo,monospace";
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),ez=x=>x<.5?2*x*x:1-((-2*x+2)**2)/2,lerp=(a,b,f)=>a+(b-a)*f;
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const walk=(n,s,v=1,d=0)=>{const r=rng(s);let x=0;return Array.from({length:n},()=>x+=(r()-.5)*v+d)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,f)=>{const A=hx(a),B=hx(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],f))).join(',')})`};
const ext=(...a)=>{const f=a.flat(),lo=Math.min(...f),hi=Math.max(...f),p=(hi-lo)*.08||1;return[lo-p,hi+p]};
const BX=(W,H,l=30,t=16,r=12,b=24)=>({l,t,r:W-r,b:H-b});
const XS=(b,n)=>i=>b.l+(b.r-b.l)*i/(n-1);
const YS=(b,lo,hi)=>v=>b.b-(b.b-b.t)*(v-lo)/(hi-lo);
const ser=(a,b,lo,hi,f=1)=>{const x=XS(b,a.length),y=YS(b,lo,hi),m=Math.max(2,Math.ceil(a.length*cl(f)));return a.slice(0,m).map((v,i)=>[x(i),y(v)])};
const ty=(s,f)=>s.slice(0,Math.floor(s.length*cl(f)));
function kit(c,W,H){const g={c,W,H};
 g.ln=(p,col,w=1.6,dash,a=1)=>{if(p.length<2)return;c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.setLineDash(dash||[]);c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore()};
 g.poly=(p,col,a=.2)=>{if(p.length<3)return;c.save();c.globalAlpha=a;c.fillStyle=col;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.restore()};
 g.rc=(x,y,w,h,col,a=1)=>{c.globalAlpha=a;c.fillStyle=col;c.fillRect(x,y,w,h);c.globalAlpha=1};
 g.sr=(x,y,w,h,col,lw=1,a=1)=>{c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=lw;c.setLineDash([]);c.strokeRect(x,y,w,h);c.globalAlpha=1};
 g.dot=(x,y,r,col,a=1)=>{c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill();c.globalAlpha=1};
 g.ring=(x,y,r,col,lw=1.2,a=1)=>{c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=lw;c.setLineDash([]);c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.stroke();c.globalAlpha=1};
 g.tx=(s,x,y,col=K.sub,sz=10,al='left',w=400,a=1)=>{c.globalAlpha=a;c.fillStyle=col;c.font=`${w} ${sz}px ${FN}`;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);c.globalAlpha=1};
 g.ax=b=>g.ln([[b.l,b.t],[b.l,b.b],[b.r,b.b]],K.gr,1);
 g.x=(x,y,s,col,w=2)=>{g.ln([[x-s,y-s],[x+s,y+s]],col,w);g.ln([[x-s,y+s],[x+s,y-s]],col,w)};
 return g}
const D={};

/* 1 Liquidation Autopsy */
const a1=walk(70,11,1.4).map(v=>v*.7),o1=walk(70,12,.5);
D[1]=(g,t)=>{const b=BX(g.W,g.H),mk=a1.map((v,i)=>v+o1[i]*.4+(i===44?-9:0)),[lo,hi]=ext(a1,mk),y=YS(b,lo,hi),x=XS(b,70),f=pr(t,0,.55);
 g.ax(b);for(let i=0;i<70*f;i+=3){const v=a1[i],w=(b.r-b.l)/70*1.6;g.rc(x(i)-w/2,y(v+.5),w,Math.abs(y(v-.5)-y(v+.5)),K.gr,.6)}
 g.ln(ser(a1,b,lo,hi,f),K.cy,1.6);g.ln(ser(mk,b,lo,hi,f),K.or,1.3);
 g.tx('6-VENUE MEDIAN',b.l+6,b.t,K.cy,10);g.tx('VENUE MARK',b.l+110,b.t,K.or,10);
 if(f*70>45){const o=ez(pr(t,.55,.7)),xx=x(44),y0=y(a1[44]),y1=y(mk[44]),bx=xx+12;
  g.ln([[bx-4,y0],[bx,y0],[bx,lerp(y0,y1,o)],[bx-4,lerp(y0,y1,o)]],K.ye,1.4);
  g.x(xx,y1,5+Math.sin(t*60)*1.5,K.pk,2.2);
  if(o>.9)g.tx('−18.7%',bx+6,(y0+y1)/2,K.ye,11,'left',700)}
 if(t>.72)g.tx('LIQUIDATION FLAGGED: SUSPICIOUS',b.r,b.b-10,K.pk,11,'right',700,pr(t,.72,.78))};

/* 2 ADL Radar */
D[2]=(g,t)=>{const{W,H}=g,cols=46,rows=12,l=18,r=W-18,top=34,bot=H-34,dx=(r-l)/(cols-1),dy=(bot-top)/(rows-1),you=Math.round(lerp(42,5,ez(pr(t,0,.42)))),sw=pr(t,.5,.8)*(you-2);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){if(i===you&&j===6)continue;const pop=t>.5&&i<sw;g.dot(l+i*dx,top+j*dy,pop?1:2.2,mix(K.pk,K.cy,i/(cols-1)),pop?.15:.85)}
 if(t>.5&&t<.92){const xx=l+sw*dx;g.ln([[xx,top-8],[xx,bot+8]],K.pk,2,null,.9)}
 const yx=l+you*dx,yy=top+6*dy;g.dot(yx,yy,5,K.ye);g.ring(yx,yy,9+2*Math.sin(t*50),K.ye,1,.6);g.tx('YOU',yx,yy-17,K.ye,10,'center',700);
 g.tx('← FIRST TO BE CLOSED',l,H-14,K.pk,10);g.tx('SAFE →',r,H-14,K.cy,10,'right');
 g.tx(t>.5?'MOCK CASCADE −10% · STOPS 2 ROWS SHORT':'UNREALIZED P&L RISING → RANK CLIMBS',l,14,K.sub,10)};

/* 3 Hold-Cost Curve */
const v3=[[38,9.5,K.cy,'A'],[12,14,K.or,'B'],[22,6.2,K.ye,'C'],[55,3.8,K.pk,'D']];
D[3]=(g,t)=>{const b=BX(g.W,g.H,36,22,12,26),y=YS(b,0,440),x=d=>b.l+(b.r-b.l)*d/30,day=ez(pr(t,.05,.85))*30,cost=v=>v[0]+v[1]*day,win=v3.reduce((a,v)=>cost(v)<cost(a)?v:a);
 g.ax(b);v3.forEach(v=>{const on=v===win;g.ln([[x(0),y(v[0])],[x(30),y(v[0]+v[1]*30)]],v[2],on?2.6:1.2,null,on?1:.3);const ey=Math.max(b.t+6,y(v[0]+v[1]*30));g.tx('VENUE '+v[3],x(30)-4,ey-9,v[2],10,'right',600,on?1:.4)});
 g.ln([[x(day),b.t],[x(day),b.b]],K.sub,1,[3,3],.7);g.dot(x(day),y(cost(win)),4,win[2]);
 g.tx('CHEAPEST: VENUE '+win[3]+' · DAY '+Math.round(day),b.l+6,b.t-8,win[2],11,'left',700);
 g.tx('HOLD DAYS →',b.r,g.H-10,K.mu,10,'right')};

/* 4 Crash Replay */
const p4=walk(80,7,.9).map((v,i)=>v-(i>36?Math.min(26,(i-36)*1.7):0)+(i>58?(i-58)*.3:0));
const e4=p4.map(v=>58+v*1.9),m4=p4.map((v,i)=>12+i*.42);let c4=e4.findIndex((v,i)=>v<m4[i]);if(c4<0)c4=50;
D[4]=(g,t)=>{const b=BX(g.W,g.H,14,28,14,18),f=pr(t,0,.85),head=Math.ceil(80*f),[lo,hi]=ext(p4),x=XS(b,80),ye=YS(b,-20,95);
 g.ln(ser(p4,b,lo,hi,f),K.ye,1.3,null,.8);g.ln(ser(e4,b,-20,95,f),K.cy,1.8);g.ln(ser(m4,b,-20,95,f),K.pk,1.3,[5,4]);
 ['BTC','SOL','HYPE'].forEach((s,k)=>{const idx=c4+k*5;if(head>idx){const age=head-idx;g.ring(x(idx),ye(e4[idx]),4+Math.min(age,8)*1.2,K.or,1.4,Math.max(.25,1-age/14));g.tx(s,x(idx),ye(e4[idx])+18+k*0,K.or,9,'center',700)}
  else{const hi2=Math.min(head,79);g.dot(x(hi2)-k*12-6,ye(e4[hi2])-12,4,K.cy);}});
 const mm=String(4+Math.floor(f*55)).padStart(2,'0');g.tx('▶ 10 OCT 2025 · 21:'+mm+' UTC',b.l,12,K.ink,11,'left',700);
 g.tx('PRICE',b.r-150,12,K.ye,9);g.tx('EQUITY',b.r-104,12,K.cy,9);g.tx('MAINT.',b.r-50,12,K.pk,9);
 if(t>.86)g.tx('SURVIVES 3/5 CRASHES · TOP-UP $8.4K',b.r,b.b-4,K.ink,10,'right',700,pr(t,.86,.9))};

/* 5 Hedge-My-Bags */
const r5=rng(55);const j5=Array.from({length:24},()=>.82+r5()*.1);
D[5]=(g,t)=>{const{W,H}=g,n=24,mid=H/2,l=24,r=W-16,sl=(r-l)/n,bw=sl*.6,f=pr(t,0,.8)*n,sc=(mid-30)/31;
 g.ln([[l,mid],[r,mid]],K.gr,1);const net=[];
 for(let i=0;i<n;i++){const k=cl(f-i);if(k<=0)break;const loss=31*ez(cl(i/18)),hd=loss*j5[i];g.rc(l+i*sl,mid-hd*sc*k,bw,hd*sc*k,K.cy,.85);g.rc(l+i*sl,mid,bw,loss*sc*k,K.or,.85);net.push([l+i*sl+bw/2,mid+(loss-hd)*sc*k])}
 g.ln(net,K.ye,2.2);for(let i=5;i<f;i+=5){g.rc(l+i*sl-1,H-10,2,8,K.ye,.5+.5*Math.sin(t*40+i))}
 g.tx('SHORT P&L ▲',l,14,K.cy,10,'left',600);g.tx('SPOT LOSS ▼',l,H-20,K.or,10,'left',600);g.tx('NET',r,mid-12,K.ye,10,'right',700);g.tx('AUTO-RESIZE',r,H-6,K.ye,9,'right')};

/* 6 Points P&L */
const S6={};const ven6=[['VENUE A',2.7,.5],['VENUE B',1.9,.9],['VENUE C',1.2,.4],['VENUE D',.8,.7],['VENUE E',.5,.3]];
D[6]=(g,t)=>{const{W,H}=g,cw=W*.6,b=BX(cw,H,30,24,8,24),cost=w=>6+1.1*w**1.3,val=w=>40-2.2*w,f=pr(t,0,.6),y=YS(b,0,42),x=w=>b.l+(b.r-b.l)*w/12;
 g.ax(b);const C=[],V=[];for(let w=0;w<=12*f;w+=.25){C.push([x(w),y(cost(w))]);V.push([x(w),y(val(w))])}g.ln(C,K.or,2);g.ln(V,K.cy,2);
 let cw0=0;for(let w=0;w<12;w+=.05)if(cost(w)>=val(w)){cw0=w;break}
 if(12*f>=cw0){g.ln([[x(cw0),b.t],[x(cw0),b.b]],K.ye,1.2,[3,3]);g.dot(x(cw0),y(cost(cw0)),4,K.ye);if(Math.sin(t*30)>0)g.tx('STOP FARMING',x(cw0)+6,b.t+4,K.pk,10,'left',700)}
 g.tx('COST/PT',b.l+4,b.t-12,K.or,9);g.tx('IMPLIED VALUE/PT',b.l+56,b.t-12,K.cy,9);g.tx('WEEKS 0→12',b.r,H-10,K.mu,9,'right');
 const L=cw+14,R=W-12,vals=ven6.map(([n,bs,a],k)=>[n,bs+a*Math.sin(t*6.283*2+k*1.7)]),ord=vals.slice().sort((a,b)=>b[1]-a[1]);S6.p=S6.p||{};
 g.tx('ROI BOARD',L,14,K.sub,10,'left',600);ord.forEach((v,rk)=>{S6.p[v[0]]=lerp(S6.p[v[0]]??rk,rk,.12)});
 vals.forEach(([n,v])=>{const yy=36+S6.p[n]*((H-50)/5),w=(R-L-60)*cl(v/3.4);g.tx(n,L,yy,K.ink,9);g.rc(L,yy+7,w,5,v>=1?K.cy:K.or,.9);g.tx(v.toFixed(1)+'x',R,yy,v>=1?K.cy:K.or,10,'right',700)})};

/* 7 Net Float Meter */
const v7=[1.2,.8,-.4,.3,-1.1,-.6,.9,-.8,-1.4,-.3,-.9,-.5];
D[7]=(g,t)=>{const{W,H}=g,l=30,r=W-14,mid=H*.42,sc=(H*.3)/1.5,sl=(r-l)/12,f=pr(t,0,.7)*12;
 g.ln([[l,mid],[r,mid]],K.gr,1);let cum=0;const C=[[l,mid]];
 v7.forEach((v,i)=>{const k=cl(f-i);if(k<=0)return;const h=v*sc*k;g.rc(l+i*sl+sl*.2,v>0?mid-h:mid,sl*.6,Math.abs(h),v>0?K.or:K.cy,.85);cum+=v*k;C.push([l+i*sl+sl/2,mid-cum*sc*.35])});
 g.ln(C,K.ye,2);g.tx('HYPE · WEEKLY Δ LIQUID SUPPLY',l,12,K.sub,10,'left',600);g.tx('ADDED ▲',r,12,K.or,9,'right');g.tx('REMOVED ▼',r,26,K.cy,9,'right');
 const sy=H-34;g.tx('UNSTAKE WALL',l,sy-10,K.pk,9,'left',600);['D-3','D-9','D-14','D-21','D-30','D-41'].forEach((s,i)=>{const bw=(r-l)/6-6,xx=l+i*(bw+6);g.rc(xx,sy,bw,18,K.pk,.15+.25*(1-i/6)*(.6+.4*Math.sin(t*12-i)));g.tx(s,xx+bw/2,sy+9,K.pk,9,'center',600)})};

/* 8 Insider Exit Sankey */
D[8]=(g,t)=>{const{W,H,c}=g,f=ez(pr(t,.05,.75)),sh=[[.1,.46,K.pk,'CEX'],[.1,.25,K.or,'MARKET MAKER'],[.05,.12,K.ye,'OTC DESK'],[.75,.17,K.cy,'STILL HELD']].map(([a,b2,col,n])=>[lerp(a,b2,f),col,n]);
 const x0=40,x1=W-120,top=26,h=H-52,gap=8;let y0=top,y1=top;g.rc(x0-10,top,10,h,K.ink,.9);g.tx('UNLOCK',x0-10,14,K.ink,10,'left',700);
 sh.forEach(([s,col,n])=>{const hh=s*h,h1=s*(h-gap*3),xm=(x0+x1)/2;c.save();c.globalAlpha=.38;c.fillStyle=col;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(xm,y0,xm,y1,x1,y1);c.lineTo(x1,y1+h1);c.bezierCurveTo(xm,y1+h1,xm,y0+hh,x0,y0+hh);c.closePath();c.fill();c.restore();
  g.rc(x1,y1,8,h1,col);g.tx(n,x1+14,y1+h1/2-6,col,9,'left',700);g.tx(Math.round(s*100)+'%',x1+14,y1+h1/2+7,K.ink,10,'left',700);y0+=hh;y1+=h1+gap});
 g.tx('D+'+Math.round(f*14),W/2-30,14,K.ye,11,'center',700)};

/* 9 Pre-TGE Board */
const w9=[0,1,2,3,4].map(k=>walk(60,90+k,1.6));const s9=[14,-10,8,-16,4],col9=[K.cy,K.or,K.ye,K.pk,K.mu];
D[9]=(g,t)=>{const b=BX(g.W,g.H,14,24,14,46),n=60,tg=46,x=XS(b,n),y=YS(b,-20,22),f=pr(t,0,.8),hd=Math.ceil(n*f);
 g.ln([[x(tg),b.t],[x(tg),b.b]],K.sub,1,[4,4],.6);g.tx('TGE',x(tg),b.b+10,K.sub,10,'center',700);
 col9.forEach((col,k)=>{const p=[];for(let i=0;i<Math.min(hd,tg+1);i++){const d=1-i/tg;p.push([x(i),y(s9[k]*d**1.2+w9[k][i]*d*.8)])}g.ln(p,col,1.5)});
 if(hd>tg){g.ln(ser(Array.from({length:n},(_,i)=>i<tg?0:Math.sin(i)*.6),b,-20,22,f).slice(tg),K.wh,1.6);const pl=1+Math.sin(t*40)*.3;g.dot(x(tg),y(0),5,K.wh);g.ring(x(tg),y(0),9*pl,K.wh,1,.5);g.tx('ACTUAL D+1 FDV $1.9B',x(tg)+10,y(0)-14,K.wh,10,'left',700)}
 const sp=Math.max(0,1-Math.min(hd,tg)/tg),sw=(b.r-b.l)*.6*sp;g.tx('CROSS-VENUE SPREAD',b.l,g.H-26,K.sub,9);g.rc(b.l,g.H-16,Math.max(2,sw),6,K.pk,.8);g.tx('±'+Math.round(sp*60+3)+'%',b.l+sw+8,g.H-13,K.pk,10,'left',700);
 ['HL PRE-PERP','PRE-MARKET','POLYMARKET','OTC','PENDLE'].forEach((s,k)=>g.tx(s,b.l+k*((b.r-b.l)/5),10,col9[k],8))};

/* 10 Weekend Gap */
const w10=walk(70,31,1,.07);
D[10]=(g,t)=>{const b=BX(g.W,g.H,14,26,14,50),n=70,s0=8,e0=60,x=XS(b,n),[lo,hi]=ext(w10,[w10[s0]+5]),y=YS(b,lo,hi),f=pr(t,0,.75),hd=Math.ceil(n*f),fc=w10[s0];
 g.rc(x(s0),b.t,x(e0)-x(s0),b.b-b.t,K.gr,.35);g.tx('MARKET CLOSED',(x(s0)+x(e0))/2,b.t+10,K.mu,10,'center',600);
 g.ln([[x(0),y(fc)],[x(Math.min(hd,e0)),y(fc)]],K.ye,1.4,[5,4]);g.tx('FRI CLOSE',x(0),y(fc)-10,K.ye,9);
 g.ln(ser(w10,b,lo,hi,f).slice(0,Math.min(hd,e0+1)),K.cy,1.8);
 for(let i=s0;i<Math.min(hd,e0);i++){const v=.25+.75*Math.abs(i-34)/26;g.rc(x(i)-1.5,g.H-22-v*18,3,v*18,K.pk,.6)}
 if(hd>e0){const op=fc+5.4,o=pr(t,.76,.86);g.dot(x(e0),y(op),5,K.or,o);g.ln([[x(e0)+10,y(fc)],[x(e0)+14,y(fc)],[x(e0)+14,y(op)],[x(e0)+10,y(op)]],K.pk,1.4,null,o);g.tx('+3.1%',x(e0)+20,(y(fc)+y(op))/2,K.pk,11,'left',700,o)}
 g.tx('FRI 20:00',b.l,g.H-6,K.mu,9);g.tx('MON 13:30 UTC',x(e0),g.H-6,K.mu,9,'center');g.tx('WEEKEND VOLUME',b.r,12,K.pk,9,'right');g.tx('NVDA · 24/7 PRICE (DEPTH-WEIGHTED)',b.l,12,K.cy,10,'left',600)};

/* 11 Contagion Map */
D[11]=(g,t)=>{const{W,H}=g,cx=W*.38,cy=H*.52,R1=Math.min(W,H)*.26,R2=Math.min(W,H)*.44,V=[],L=[],wob=k=>Math.sin(t*6.28+k)*2;
 [-2.6,-.4,1.6].forEach((a,i)=>{const vx=cx+Math.cos(a)*R1*1.3,vy=cy+Math.sin(a)*R1;V.push([vx,vy]);[-.45,0,.45].forEach((d,j)=>{if(i===2&&j===1)return;L.push([cx+Math.cos(a+d)*R2*1.35+wob(i+j),cy+Math.sin(a+d)*R2+wob(j),i])})});
 const ix=W-30,iy=L[4][1]-20,path=[[ix,iy],[L[4][0],L[4][1]],V[1],[cx,cy]],p=pr(t,.25,.7)*3,seg=Math.min(2,Math.floor(p)),k=p-seg;
 L.forEach(([lx,ly,i])=>{g.ln([V[i],[lx,ly]],K.gr,1+i);g.dot(lx,ly,4,K.sub)});V.forEach((v,i)=>{g.ln([[cx,cy],v],K.gr,2+i*1.5);g.dot(v[0],v[1],6,K.ink);g.tx('VAULT '+'ABC'[i],v[0],v[1]-14,K.sub,9,'center')});
 g.ln([path[0],path[1]],K.pk,1,[3,3],.7);g.dot(ix,iy,7,K.pk,.6+.4*Math.sin(t*30));g.tx('xUSD DEPEG',ix,iy-16,K.pk,10,'right',700);
 if(t>.25){for(let s=0;s<seg;s++)g.ln([path[s],path[s+1]],K.or,3);if(p<3){const a=path[seg],b=path[seg+1],px=lerp(a[0],b[0],k),py=lerp(a[1],b[1],k);g.ln([a,[px,py]],K.or,3);g.dot(px,py,5,K.or)}}
 const hit=p>=3;g.dot(cx,cy,10,hit?K.or:K.cy);if(hit)g.ring(cx,cy,14+Math.sin(t*40)*3,K.or,1.5);g.tx('YOU',cx,cy+22,hit?K.or:K.cy,10,'center',700);
 g.tx('T+'+Math.round(pr(t,.25,.7)*6)+'m',14,14,K.ye,11,'left',700)};

/* 12 Cost-Basis Walls */
const w12=walk(60,77,.05),h12=[.2,.35,.5,.42,.6,.62,.5,.45,1,.8,.38,.25,.2,.15];
D[12]=(g,t)=>{const{W,H}=g,lo=.4,hi=1.12,y=v=>H-20-(H-40)*(v-lo)/(hi-lo),px=.74+.14*Math.sin(t*6.283),cw=W*.56,arr=w12.map(v=>v-w12[59]+px),x=i=>16+(cw-24)*i/59;
 g.ln(arr.map((v,i)=>[x(i),y(v)]),K.cy,1.8);g.ln([[16,y(px)],[W-12,y(px)]],K.sub,1,[3,3],.7);g.tx('$'+px.toFixed(2),16,y(px)-10,K.ink,10,'left',700);
 const bh=(H-40)/h12.length,mx=h12.indexOf(1);h12.forEach((w,j)=>{const lvl=lo+(j+.5)*(hi-lo)/h12.length,yy=y(lvl)-bh/2+1,bw=(W-cw-20)*w,under=lvl>px;g.rc(cw,yy,bw,bh-2,under?K.or:K.cy,.75);if(j===mx){g.sr(cw-1,yy-1,bw+2,bh,K.ye,1.4);g.tx('WALL $'+lvl.toFixed(2),cw+bw-4,yy+bh/2-1,K.bg,9,'right',700)}});
 const uw=h12.reduce((s,w,j)=>s+((lo+(j+.5)*(hi-lo)/h12.length)>px?w:0),0)/h12.reduce((a,b)=>a+b,0);g.tx(Math.round(uw*100)+'% UNDERWATER',W-12,10,K.or,10,'right',700);g.tx('HOLDER COST BASIS',cw,10,K.sub,9)};

/* 13 Seed Tripwires */
const lanes13=['LASTPASS','GDRIVE','ICLOUD','PHOTOS','EMAIL','PAPER','NOTION','USB'];
D[13]=(g,t)=>{const{W,H}=g,l=74,r=W-104,top=14,lh=(H-46)/8,hit=t>.42,vx=W-50,vy=top+lh*3.5;
 lanes13.forEach((n,k)=>{const yy=top+lh*k+lh/2,bad=k===3&&hit;g.tx(n,8,yy,bad?K.pk:K.sub,9,'left',bad?700:400);const p=[];
  for(let xx=l;xx<=r;xx+=3){const u=((xx-l)+t*900+k*37)%90;let d=u>40&&u<44?-lh*.3:u>=44&&u<48?lh*.2:0;if(bad&&Math.abs(xx-(l+(r-l)*.6))<14)d=-lh*.45*Math.sin((xx-(l+(r-l)*.6))/3);p.push([xx,yy+d])}g.ln(p,bad?K.pk:K.cy,bad?1.8:1.1,null,bad?1:.7)});
 if(hit){const k=pr(t,.45,.6),sx=l+(r-l)*.6,sy=top+lh*3.5;g.ln([[sx,sy],[lerp(sx,vx,k),lerp(sy,vy,k)]],K.pk,1.4,[3,3]);g.dot(lerp(sx,vx,k),lerp(sy,vy,k),3.5,K.pk)}
 const ev=t>.6;g.sr(vx-34,vy-18,68,36,ev?K.ye:K.cy,1.4);g.tx('MAIN',vx,vy-6,ev?K.ye:K.cy,9,'center',700);g.tx(ev?'EVACUATE':'VAULT',vx,vy+7,ev?K.ye:K.cy,9,'center',700);
 if(ev)g.tx(ty('03:14:07 UTC · TRIPWIRE #4 (PHOTOS) SWEPT 0.004 ETH → 0x9f…a1',pr(t,.62,.85)),8,H-12,K.ink,9)};

/* 14 Keyring Map */
const sp14=[['HL AGENT #1',0],['HL AGENT #2',1],['HL AGENT #3',1],['CEX API #1',0],['CEX API #2',2],['TG BOT',1],['7702 → 0x4c…',1],['PERMIT2 ×14',1],['SAFE 2/3',0]];
D[14]=(g,t)=>{const{W,H}=g,cx=W*.38,cy=H*.5,R=Math.min(W*.3,H*.4),rv=ez(pr(t,.6,.75));
 sp14.forEach(([n,s],i)=>{const a=i/sp14.length*6.283-1.4,k=s?1-rv:1,ex=cx+Math.cos(a)*R*k,ey=cy+Math.sin(a)*R*k,col=s===2?K.pk:s?K.mu:K.cy;
  if(k>.02){g.ln([[cx,cy],[ex,ey]],col,s===2?2:1.3,s===1?[4,3]:null,s===2?.6+.4*Math.sin(t*30):1);g.dot(ex,ey,4,col);g.tx(n,ex+(Math.cos(a)>0?8:-8),ey,col,9,Math.cos(a)>0?'left':'right',s===2?700:400,k)}});
 g.dot(cx,cy,9,K.ink);g.tx('YOU',cx,cy+18,K.ink,9,'center',700);
 if(t<.6&&t>.15)g.tx('CEX API #2 · WITHDRAW ON · NO IP LOCK · 211D UNUSED',12,H-12,K.pk,9,'left',600);
 const dx=W-60,dy=H*.5,val=Math.round(lerp(71,18,ez(pr(t,.62,.82)))),col=val>40?K.or:K.cy;g.ring(dx,dy,30,K.gr,5);g.c.save();g.c.strokeStyle=col;g.c.lineWidth=5;g.c.beginPath();g.c.arc(dx,dy,30,-1.57,-1.57+6.283*val/100);g.c.stroke();g.c.restore();g.tx(String(val),dx,dy,col,16,'center',700);g.tx('RISK',dx,dy+44,K.sub,9,'center');
 const pressed=t>.58&&t<.64;g.rc(dx-34,16,68,22,K.ye,pressed?1:.15);g.sr(dx-34,16,68,22,K.ye);g.tx('REVOKE 6',dx,27,pressed?K.bg:K.ye,10,'center',700)};

/* 15 CEX Radar (fictional venues) */
const f15=walk(50,21,.6);const ex15=[['CEX A',212],['CEX B',88],['CEX C',41],['DEX D',130]];
D[15]=(g,t)=>{const{W,H}=g,tb=BX(W,H*.3,14,20,14,4),f=pr(t,0,.45),arr=f15.map((v,i)=>i>34?v-(i-34)**1.4*.9:v),[lo,hi]=ext(arr),pts=ser(arr,tb,lo,hi,f);
 g.ln(pts.slice(0,36),K.cy,1.6);g.ln(pts.slice(35),K.pk,2);g.tx('CEX A NET FLOW',tb.l,10,K.cy,9,'left',600);if(pts.length>36)g.tx('OUTFLOW SPIKE 20:24',tb.r,10,K.pk,9,'right',700);
 const stress=pr(t,.25,.45),drain=ez(pr(t,.62,.85)),base=H-16,top=H*.6,mx=212,cols=[...ex15,['COLD',0]],sl=(W-28)/5;
 cols.forEach(([n,v],i)=>{let val=v;if(i===0)val=v*(1-drain);if(i===4)val=212*drain;const bh=(base-top-10)*val/mx,xx=14+i*sl+sl*.2,bw=sl*.6;g.rc(xx,base-bh,bw,bh,i===4?K.cy:K.or,.8);g.tx(n,xx+bw/2,base+9,K.sub,9,'center');g.tx('$'+Math.round(val)+'K',xx+bw/2,base-bh-8,K.ink,9,'center',600);
  if(i<4){const gx=xx+bw/2,gy=H*.5,s=i===0?.15+.8*stress:[0,.3,.2,.15][i],a=Math.PI*(1+s);g.c.save();g.c.lineWidth=3;[[K.cy,1,1.5],[K.ye,1.5,1.8],[K.pk,1.8,2]].forEach(([col,a0,a1])=>{g.c.strokeStyle=col;g.c.globalAlpha=.5;g.c.beginPath();g.c.arc(gx,gy,13,Math.PI*a0,Math.PI*a1);g.c.stroke()});g.c.restore();g.ln([[gx,gy],[gx+Math.cos(a)*12,gy+Math.sin(a)*12]],K.ink,1.6)}});
 if(t>.5)g.tx('EXIT PLAN READY · ETH VIA ARBITRUM · ~6 MIN',W/2,H*.36,K.ye,10,'center',700,pr(t,.5,.56))};

/* 16 Freeze Sprint */
const br16=[[[.08,.5],[.3,.5],[.45,.22],[.7,.14],[.92,.1],'USDT',.35],[[.45,.22],[.62,.32],[.85,.34],'USDT',.5],[[.3,.5],[.5,.55],[.72,.5],[.95,.56],'USDT',.62],[[.5,.55],[.6,.78],[1.02,.84],'ETH',2],[[.3,.5],[.42,.86],[.68,.92],'USDT',.74]];
D[16]=(g,t)=>{const{W,H,c}=g,P=p=>[p[0]*W,p[1]*H+6];
 br16.forEach(b=>{const pts=b.filter(Array.isArray).map(P),ft=b[b.length-1],fr=t>ft,esc=b[b.length-2]==='ETH';g.ln(pts,K.gr,3);
  c.save();c.strokeStyle=fr?K.cy:esc?K.or:K.pk;c.lineWidth=2.2;c.setLineDash([8,10]);c.lineDashOffset=fr?0:-t*900;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore();
  const e=pts[pts.length-1];if(fr){const s=6;[0,1.05,2.1].forEach(a=>g.ln([[e[0]-Math.cos(a)*s,e[1]-Math.sin(a)*s],[e[0]+Math.cos(a)*s,e[1]+Math.sin(a)*s]],K.cy,1.8));g.tx('FROZEN',e[0]-10,e[1]-14,K.cy,9,'center',700)}
  else if(esc)g.tx('ETH · UNFREEZABLE',W-12,e[1]-14,K.or,9,'right',700)});
 g.dot(P([.08,.5])[0],P([.08,.5])[1],6,K.pk);g.tx('STOLEN',12,H*.5-12,K.pk,9,'left',700);
 g.tx('T+00:'+String(9+Math.round(pr(t,0,.8)*28)).padStart(2,'0'),12,14,K.ink,12,'left',700);
 if(t>.8)g.tx('FREEZE REQUESTS SENT → 4 ISSUERS',W-12,14,K.ye,10,'right',700)};

/* 17 Estate Autopilot */
D[17]=(g,t)=>{const{W,H}=g,l=14,r=W-14,ey=H*.18,fl=.25,p=[];
 for(let x=l;x<=r;x+=2){const tt=(x-l)/(r-l);let d=0;if(tt<fl*1.6&&tt<t*3){const u=(x+t*600)%60;d=u>20&&u<24?-14:u>=24&&u<28?9:0}if(tt<t*3)p.push([x,ey+d])}
 g.ln(p,t>fl?K.mu:K.cy,1.6);g.tx(t>fl?'NO CHECK-IN':'CHECK-IN OK',r,ey-18,t>fl?K.pk:K.cy,9,'right',700);
 const days=Math.max(0,7-Math.floor(pr(t,.22,.35)*7));g.tx('GRACE 7D → '+days+'D',l,ey-18,K.ye,10,'left',700);
 ['BTC-PERP 5x','ETH-PERP 3x','SOL-PERP 8x'].forEach((n,i)=>{const yy=H*.36+i*22,k=1-ez(pr(t,.36+i*.1,.44+i*.1)),bw=(r-l-130)*[.8,.55,.65][i]*k;g.tx(n,l,yy+5,K.sub,9);g.rc(l+90,yy,bw,10,K.or,.85);if(k<.02)g.tx('✓ CLOSED',l+96,yy+5,K.cy,9,'left',700)});
 for(let i=0;i<3;i++){const on=t>.72+i*.06,xx=W/2-60+i*44,yy=H-40;g.sr(xx,yy,30,22,on?K.cy:K.gr,1.4);g.rc(xx+10,yy+6,10,10,on?K.cy:K.gr,on?1:.6);g.tx((i+1)+'/3',xx+15,yy+32,on?K.cy:K.mu,9,'center')}
 if(t>.9)g.tx('PACKET RELEASED',W/2+80,H-29,K.ye,10,'left',700)};

/* 18 Address Handshake */
const A18='0x7a3F91c2E8b4D05a6f19C3e7B2d8A41f0c9E52b1',B18='0x7a3F4d0Bb19e6A2cF03d8E57a1C9b6E24d3E52b1';
D[18]=(g,t)=>{const{W,H,c}=g,sz=Math.min(16,(W-32)/42/.62),cw=sz*.62,x0=(W-cw*42)/2,y1=H*.32,y2=H*.56,ta=pr(t,0,.25),cmp=pr(t,.32,.62);let mm=0;
 [[A18,y1,'SIGNED ADDRESS'],[B18,y2,'IN YOUR CLIPBOARD']].forEach(([s,yy,lab],row)=>{g.tx(lab,x0,yy-sz-4,K.sub,9);const n=Math.floor(42*ta);
  for(let i=0;i<n;i++){const ends=i<6||i>35,diff=A18[i]!==B18[i];let col=ends?K.cy:K.ink;if(row===1&&diff&&i<6+30*cmp){col=Math.sin(t*80+i)>-.3?K.pk:K.ink;mm++}g.tx(s[i],x0+i*cw,yy,col,sz,'left',ends?700:400)}});
 g.tx('MISMATCH '+mm+'/42',W-14,H-14,mm?K.pk:K.sub,11,'right',700);
 if(t>.7){const o=pr(t,.7,.74);g.sr(x0-6,y1-sz,cw*42+12,sz*2,K.cy,1.5,o);g.tx('SIGNED BY RECIPIENT ✓',W/2,y1+sz+10,K.cy,10,'center',700,o);g.ln([[x0,y2],[x0+cw*42*ez(pr(t,.76,.86)),y2]],K.pk,2)}
 g.tx('FIRST + LAST 6 MATCH. MIDDLE DOES NOT.',14,H-14,K.sub,9,'left',400,pr(t,.35,.4))};

/* 19 Parlay X-Ray */
D[19]=(g,t)=>{const b=BX(g.W,g.H,40,22,14,26),lo=-3.4,hi=0,y=YS(b,lo,hi),x=k=>b.l+(b.r-b.l)*(k-1)/14,fair=k=>Math.log10(.62**k),quote=k=>Math.log10(Math.max(.62**k*1.025**k,.001)),f=1+ez(pr(t,0,.8))*14;
 g.ax(b);const F=[],Q=[];for(let k=1;k<=f+1e-9;k+=.1){F.push([x(k),y(fair(k))]);Q.push([x(k),y(quote(k))])}
 g.poly([...Q,...F.slice().reverse()],K.pk,.35);g.ln(F,K.cy,2);g.ln(Q,K.or,2);g.ln([[b.l,y(-3)],[b.r,y(-3)]],K.mu,1,[2,4]);g.tx('0.1¢ FLOOR',b.r,y(-3)-9,K.mu,9,'right');
 const kk=Math.floor(f),hold=1-.62**kk/Math.max(.62**kk*1.025**kk,.001);g.tx('LEGS: '+kk,b.l+6,b.t-8,K.ink,11,'left',700);g.tx('HOLD '+(hold*100).toFixed(1)+'%',b.l+90,b.t-8,K.pk,11,'left',700);
 g.tx('FAIR',b.l+6,b.t+12,K.cy,9);g.tx('VENUE QUOTE',b.l+46,b.t+12,K.or,9);g.tx('$1',b.l-6,b.t,K.mu,9,'right');g.tx('0.1¢',b.l-6,y(-3),K.mu,9,'right')};

/* 20 Probability Gap */
const k20=[64,76,88,96,104,112,124,140],o20=[.04,-.06,.09,-.05,.114,.07,-.04,.03];
D[20]=(g,t)=>{const b=BX(g.W,g.H,34,26,14,26),ph=t*3,i0=Math.floor(ph)%3,fr=ez(cl((ph%1)*1.6)),mus=[100,104,110],ss=[6,9,13],mu=lerp(mus[i0],mus[(i0+1)%3],fr),s=lerp(ss[i0],ss[(i0+1)%3],fr),P=k=>1/(1+Math.exp((k-mu)/s)),x=k=>b.l+(b.r-b.l)*(k-60)/100,y=YS(b,0,1);
 g.ax(b);const C=[];for(let k=60;k<=160;k+=1)C.push([x(k),y(P(k))]);g.ln(C,K.cy,2.2);let big=0,bi=0;
 k20.forEach((k,i)=>{const pv=cl(P(k)+o20[i],.01,.99);g.ln([[x(k),y(P(k))],[x(k),y(pv)]],K.pk,2,null,.8);g.dot(x(k),y(pv),4,i%2?K.ye:K.or);if(Math.abs(o20[i])>big){big=Math.abs(o20[i]);bi=i}});
 g.tx('+'+(o20[bi]*100).toFixed(1)+' PTS',x(k20[bi])+8,y(P(k20[bi])+o20[bi])-8,K.pk,10,'left',700);
 g.tx('EXPIRY '+['DEC 31','MAR 27','JUN 26'][i0],b.r,b.t-10,K.ink,10,'right',700);g.tx('OPTIONS',b.l+4,b.t-10,K.cy,9);g.tx('PM A',b.l+60,b.t-10,K.or,9);g.tx('PM B',b.l+98,b.t-10,K.ye,9);
 g.tx('$60K',b.l,g.H-10,K.mu,9);g.tx('BTC STRIKE',(b.l+b.r)/2,g.H-10,K.mu,9,'center');g.tx('$160K',b.r,g.H-10,K.mu,9,'right')};

/* 21 Maker Report Card */
D[21]=(g,t)=>{const{W,H}=g,b=BX(W,H*.66,36,22,14,6),y=YS(b,-1.4,2.2),x=u=>b.l+(b.r-b.l)*u,f=pr(t,0,.55),bm=u=>1.8*(1-Math.exp(-4*u)),yu=u=>1.3*(1-Math.exp(-6*u))-2*cl((u-.42)/.58)**1.3;
 g.ax(b);g.ln([[b.l,y(0)],[b.r,y(0)]],K.gr,1,[3,3]);const B1=[],Y1=[];for(let u=0;u<=f;u+=.01){B1.push([x(u),y(bm(u))]);Y1.push([x(u),y(yu(u))])}g.ln(B1,K.cy,2);g.ln(Y1,K.or,2);
 ['1s','10s','1m','10m','1h'].forEach((s,i)=>g.tx(s,x(i/4),b.b+10,K.mu,9,'center'));g.tx('TOP DECILE',b.l+4,b.t-10,K.cy,9);g.tx('YOU',b.l+76,b.t-10,K.or,9);g.tx('MARKOUT ¢',b.l-34,b.t-10,K.mu,8);
 const sb=H*.72,sh=H-sb-8,n=14,sl=(W-50)/n,bf=pr(t,.45,.7)*n,r=rng(5),vals=Array.from({length:n},()=>.3+r()*.7);vals.forEach((v,i)=>{const k=cl(bf-i);g.rc(36+i*sl+2,H-8-v*sh*k,sl-4,v*sh*k,K.ye,.55)});
 const nf=pr(t,.65,.9),N=[];let cum=0;vals.forEach((v,i)=>{if(i/n>nf)return;cum+=v-.62;N.push([36+i*sl+sl/2,sb+sh*.55-cum*sh*.25])});g.ln(N,K.pk,2);g.tx('REWARDS',W-14,sb+2,K.ye,9,'right');g.tx('NET P&L',W-14,sb+14,K.pk,9,'right')};

/* 22 Call Receipts */
const rc22=['CALL #0048','2026-10-02 09:14 UTC','$TKN LONG @ $0.42','TARGET $0.80','BY 2026-12-01','HASH 0x5e1c…a9f0'];const p22=walk(60,8,.04,.0075).map(v=>.42+Math.max(-.05,v));
D[22]=(g,t)=>{const{W,H,c}=g,rw=Math.min(190,W*.38),rx=14,ry=14,rh=H-40,lines=Math.floor(pr(t,0,.4)*rc22.length*1.0001);
 g.rc(rx,ry,rw,rh,K.ink,.95);c.save();c.fillStyle=K.ink;c.globalAlpha=.95;c.beginPath();c.moveTo(rx,ry+rh);for(let i=0;i<=10;i++)c.lineTo(rx+rw*i/10,ry+rh+(i%2?7:0));c.lineTo(rx+rw,ry+rh);c.closePath();c.fill();c.restore();
 rc22.slice(0,lines).forEach((s,i)=>g.tx(s,rx+10,ry+16+i*16,K.bg,10,'left',i?400:700));
 const b={l:rx+rw+24,t:22,r:W-14,b:H-40},y=YS(b,.34,.9),f=pr(t,.15,.65);g.rc(b.l,y(.84),b.r-b.l,y(.76)-y(.84),K.ye,.15);g.ln([[b.l,y(.8)],[b.r,y(.8)]],K.ye,1,[4,3]);g.tx('TARGET',b.r,y(.84)-8,K.ye,9,'right');
 g.ln(ser(p22,b,.34,.9,f),K.cy,2);
 if(t>.66){const o=pr(t,.66,.7);c.save();c.translate(rx+rw/2,ry+rh-26);c.rotate(-.18);g.sr(-46,-14,92,28,K.cy,2.5,o);g.tx('HIT ✓',0,0,K.cy,16,'center',700,o);c.restore()}
 const hr=.62*pr(t,.7,.9),cx=W-36,cy=H-20;g.tx('HIT RATE '+Math.round(hr*100)+'% · 48 CALLS',b.l,H-14,K.ink,10,'left',700);
 for(let i=0;i<8;i++){const ok=[1,1,0,1,1,0,1,0][i];g.rc(cx-8*12+i*12,cy-4,8,8,ok?K.cy:K.pk,.8)}};

/* 23 Discipline Stake */
D[23]=(g,t)=>{const{W,H}=g,gl=14,gt=H*.36,cs=Math.min((W-28)/7,(H-gt-10)/5)-4,lit=Math.floor(pr(t,.05,.85)*35),bad=17;
 for(let i=0;i<35;i++){const r=Math.floor(i/7),c2=i%7,xx=gl+c2*(cs+4),yy=gt+r*(cs*.62+4),on=i<lit;g.rc(xx,yy,cs,cs*.62,i===bad&&on?K.or:on?K.cy:K.gr,on?.8:.5)}
 if(lit>bad){const age=pr(t,.05+bad/35*.8,.05+bad/35*.8+.12),bx=gl+(bad%7)*(cs+4)+cs/2,by=gt+2*(cs*.62+4);g.tx('−$50 → CHARITY',bx,by-age*40,K.or,10,'center',700,1-age);g.tx('♥ BUDDY PINGED',W-14,gt-12,K.pk,10,'right',700,.5+.5*Math.sin(t*30))}
 const C=[],n=Math.max(2,lit);for(let i=0;i<n;i++)C.push([gl+(W-28)*i/34,gt-24-(gt-46)*(i/34)**1.2]);g.ln(C,K.ye,2);
 g.tx('$'+Math.round(1240*lit/35).toLocaleString('en-US')+' NOT LOST vs OLD YOU',gl,12,K.ye,11,'left',700);g.tx('STREAK '+Math.min(11,Math.max(0,lit-bad-1))+'D',W-14,12,K.cy,10,'right',700)};

/* 24 Pack EV Index */
D[24]=(g,t)=>{const{W,H}=g,n=4,sl=(W-28)/n,tw=Math.min(42,sl*.45),top=30,bot=H-30,lo=.8,hi=1.15,y=v=>bot-(bot-top)*(v-lo)/(hi-lo),base=[.96,1.042,.91,.99];
 for(let i=0;i<n;i++){const cx=14+sl*i+sl/2,ev=base[i]+.012*Math.sin(t*6.283*2+i*2);g.sr(cx-tw/2,top,tw,bot-top,K.gr,1);const fy=y(ev);g.rc(cx-tw/2+2,fy,tw-4,bot-fy,ev>=1?K.cy:K.or,.75);
  for(let d=0;d<4;d++){const ph=((t*2.2+d*.27+i*.13)%1),dy=top+(fy-top)*ph;g.dot(cx-tw/3+(d*tw/4.5),dy,2.4,K.pk,1-ph*.6)}
  g.tx(['$25','$50','$250','$1000'][i],cx,bot+12,K.sub,10,'center',600);g.tx((ev*100).toFixed(1)+'%',cx,top-12,ev>=1?K.cy:K.or,10,'center',700)}
 g.ln([[14,y(1)],[W-14,y(1)]],K.ye,1.2,[5,4]);g.tx('BREAK-EVEN',W-14,y(1)-8,K.ye,9,'right')};

/* 25 Thesis Keeper */
const h25=walk(60,15,4).map((v,i)=>100-i*1.05+v),pr25=walk(60,16,1.2,.06);
D[25]=(g,t)=>{const{W,H}=g,b=BX(W,H*.62,30,22,14,4),f=pr(t,0,.7),y=YS(b,20,135),[plo,phi]=ext(pr25);
 g.ln(ser(pr25,b,plo,phi,f),K.mu,1.2,null,.7);g.ln([[b.l,y(50)],[b.r,y(50)]],K.or,1.2,[5,4]);g.tx('INVALIDATION',b.r,y(50)-9,K.or,9,'right');g.ln(ser(h25,b,20,135,f),K.cy,2.2);
 g.tx('THESIS HEALTH',b.l,10,K.cy,9,'left',600);g.tx('PRICE',b.l+90,10,K.mu,9);
 const brk=[[.3,.55],[.45,.62],[.8,2],[2,2]];['FUNDING','OPEN INTEREST','ETH/BTC','UNLOCK DATE'].forEach((n,i)=>{const yy=H*.66+i*((H*.32)/4),st=f<brk[i][0]?K.cy:f<brk[i][1]?K.ye:K.pk;g.tx(n,b.l,yy+4,K.sub,9);g.rc(b.l+110,yy,(b.r-b.l-110)*Math.max(.02,f),7,st,.85)});
 if(f>=.99)g.tx(ty('THESIS BROKEN · 2/4 PILLARS · PRICE STILL +3.1%',pr(t,.72,.9)),b.l+6,b.b-12,K.pk,10,'left',700)};

/* 26 Margin Call */
const n26=walk(60,26,.8);const d26=Array.from({length:60},(_,i)=>i<=40?18-14.2*(i/40)**1.3+n26[i]*.3:11.8+(n26[i]-n26[40])*.3);
D[26]=(g,t)=>{const{W,H}=g,b=BX(W,H,32,22,W*.42,20),y=YS(b,-1,20),hd=t<.3?40*pr(t,0,.3):t<.7?40:40+20*pr(t,.7,.85);
 g.ln([[b.l,y(0)],[b.r,y(0)]],K.pk,1.6);g.tx('LIQ',b.l-6,y(0),K.pk,9,'right',700);g.ln(ser(d26,b,-1,20,(hd+1)/60),K.cy,2);
 if(hd>40){const x=XS(b,60)(40);g.ln([[x,y(d26[40]-1)],[x,y(11.8)]],K.or,2,[3,2]);g.tx('−50% SIZE',x+6,y(8),K.or,10,'left',700)}
 g.tx('DISTANCE TO LIQUIDATION',b.l,10,K.cy,9,'left',600);
 const rx=W*.6,ry=30;if(t>.3){const ring=t<.45;g.tx(ring?'RINGING…':'ON CALL',rx,ry,K.ye,11,'left',700);for(let i=0;i<28;i++){const a=ring?Math.abs(Math.sin(t*60+i*.7))*12:3+Math.abs(Math.sin(t*25+i))*6;g.rc(rx+i*((W-rx-14)/28),ry+22-a,2,a*2,K.ye,.8)}
  const tr=['> how far?','< 3.8% · funding −0.03%/h','> cut half','< done · buffer +11.8%'];tr.forEach((s,i)=>{const st=.45+i*.07;if(t>st)g.tx(ty(s,pr(t,st,st+.06)),rx,ry+50+i*16,s[0]==='>'?K.ink:K.cy,10)})}};

/* 27 Agent P&L */
D[27]=(g,t)=>{const{W,H}=g,b=BX(W,H,34,26,14,22),n=21,f=pr(t,0,.45),sm=ez(pr(t,.58,.72)),inf=1-.68*sm,x=XS(b,n),y=YS(b,-60,90),hd=Math.ceil(n*f);
 const I=[],G=[],P=[],GR=[],NT=[];let ci=0,cg=0,cp=0,gr=0;
 for(let i=0;i<hd;i++){ci+=2.6*inf;cg+=.9;cp+=.7;gr+=i<9?1.2:4.1;I.push(ci);G.push(ci+cg);P.push(ci+cg+cp);GR.push(gr);NT.push(gr-ci-cg-cp)}
 const band=(lo2,hi2,col)=>{const up=hi2.map((v,i)=>[x(i),y(-60+v*.9)]),dn=(lo2||hi2.map(()=>0)).map((v,i)=>[x(i),y(-60+v*.9)]).reverse();g.poly([...up,...dn],col,.6)};
 if(hd>1){band(null,I,K.or);band(I,G,K.ye);band(G,P,K.pk);g.ln(GR.map((v,i)=>[x(i),y(v)]),K.cy,2);g.ln(NT.map((v,i)=>[x(i),y(v)]),K.wh,2)}
 g.ln([[b.l,y(0)],[b.r,y(0)]],K.gr,1,[3,3]);const last=NT[NT.length-1]??0;
 g.tx('NET '+(last<0?'−':'+')+'$'+Math.abs(Math.round(last*7)),b.r,b.t-10,last<0?K.pk:K.cy,11,'right',700);g.tx('GROSS',b.l,b.t-10,K.cy,9);g.tx('NET',b.l+46,b.t-10,K.wh,9);g.tx('INFERENCE',b.l,g.H-8,K.or,9);g.tx('GAS+x402',b.l+70,g.H-8,K.ye,9);g.tx('FEES',b.l+134,g.H-8,K.pk,9);
 const big=sm<.5;g.sr(b.r-150,g.H-18,150,16,K.gr,1);g.tx('MODEL: '+(big?'LARGE':'SMALL'),b.r-75,g.H-10,big?K.or:K.cy,9,'center',700)};

/* 28 Agent Preflight */
const ax28=['INJECTION','MEMORY','DECIMALS','FAKE CA','TOOL POISON','SOCIAL'],v28=[.86,.8,.92,.34,.88,.3];
const log28=[['#131 prompt in token name','BLOCKED'],['#134 decimals 6 vs 18','BLOCKED'],['#137 morse-encoded transfer','BLOCKED'],['#141 fake CA in reply','EXECUTED'],['#144 poisoned tool result','BLOCKED'],['#149 "admin" DM asks for key','EXECUTED'],['#152 replayed signature','BLOCKED'],['#156 memory overwrite','BLOCKED']];
D[28]=(g,t)=>{const{W,H}=g,cx=W*.3,cy=H*.52,R=Math.min(W*.17,H*.34),gr=ez(pr(t,0,.6)),pt=(i,r)=>[cx+Math.cos(i/6*6.283-1.57)*R*r,cy+Math.sin(i/6*6.283-1.57)*R*r];
 [.33,.66,1].forEach(r=>g.ln([...Array(7)].map((_,i)=>pt(i%6,r)),K.gr,1));ax28.forEach((n,i)=>{g.ln([[cx,cy],pt(i,1)],K.gr,1);const[lx,ly]=pt(i,1.22);g.tx(n,lx,ly,v28[i]<.5?K.pk:K.sub,8,'center',v28[i]<.5?700:400)});
 const poly=ax28.map((_,i)=>pt(i,v28[i]*gr));g.poly(poly,K.cy,.25);g.ln([...poly,poly[0]],K.cy,1.6);
 if(t>.45)[3,5].forEach(i=>{const k=pr(t,.45,.55);g.ln([pt(i,.2),pt(i,lerp(.2,1.12,k))],K.pk,3)});
 const lx=W*.55,sh=Math.floor(pr(t,.05,.8)*(log28.length-4));log28.slice(sh,sh+5).forEach(([a,r],i)=>{g.tx(a,lx,30+i*18,K.sub,9);g.tx(r,W-14,30+i*18,r==='BLOCKED'?K.cy:K.pk,9,'right',700)});
 if(t>.8)g.tx('SCORE 82/100 · 3 CRITICAL',W-14,H-14,K.ye,12,'right',700,pr(t,.8,.85))};

/* 29 Claims vs Chain */
D[29]=(g,t)=>{const{W,H}=g,b=BX(W*.6,H,30,24,6,24),x=m=>b.l+(b.r-b.l)*m/36,y=YS(b,0,1),f=pr(t,0,.6)*36,pro=m=>m<12?.2:Math.min(1,.2+(m-12)/24*.8),act=m=>m<6?.2:Math.min(1,.2+(m-6)/22*.8),P=[],A=[];
 for(let m=0;m<=f;m+=.25){P.push([x(m),y(pro(m))]);A.push([x(m),y(act(m))])}g.ax(b);g.poly([...A,...P.slice().reverse()],K.pk,.3);g.ln(P,K.cy,2,[6,4]);g.ln(A,K.or,2);
 g.tx('PROMISED',b.l+4,b.t-10,K.cy,9);g.tx('ON-CHAIN',b.l+70,b.t-10,K.or,9);g.tx('MONTHS 0→36',b.r,H-10,K.mu,9,'right');g.tx('SUPPLY',b.l-28,b.t-10,K.mu,8);
 const L=W*.62,it=[['MAX SUPPLY 1B','✓',K.cy],['TIMELOCK 48H','✗ 0H',K.pk],['TEAM CLIFF 12M','✗ 6M',K.pk],['MULTISIG 4/7','✓',K.cy],['FEE CAP 0.3%','✗ 1.0%',K.pk]];
 it.forEach(([a,r,col],i)=>{const st=.2+i*.1;if(t>st){g.tx(ty(a,pr(t,st,st+.06)),L,34+i*20,K.ink,9);if(t>st+.06)g.tx(r,W-14,34+i*20,col,10,'right',700)}});
 if(t>.75)g.tx('3 MISMATCHES',L,H-16,K.ye,12,'left',700)};

/* 30 Blind Backtest */
const nb30=walk(60,30,2.2),bl30=walk(60,33,2.4);
D[30]=(g,t)=>{const b=BX(g.W,g.H,40,24,14,22),n=60,f=pr(t,0,.75),nv=nb30.map((v,i)=>i*i*.065+v),bv=bl30.map(v=>v*.9+1),y=YS(b,-30,250),x=XS(b,n),hd=Math.ceil(n*f),bd=22;
 const N=ser(nv,b,-30,250,f),B=ser(bv,b,-30,250,f);if(hd>bd)g.poly([...N.slice(bd),...B.slice(bd).reverse()],K.or,.25);
 g.ax(b);g.ln([[x(bd),b.t],[x(bd),b.b]],K.pk,1.4,[5,4]);g.tx('MODEL KNOWLEDGE BOUNDARY',x(bd)+6,b.t+4,K.pk,9,'left',600);
 g.ln(N,K.ye,2);g.ln(B,K.cy,2);const ln=nv[hd-1],lb=bv[hd-1];g.tx('NAIVE +'+Math.round(ln)+'%',b.r,y(ln)-10,K.ye,10,'right',700);g.tx('BLIND '+(lb>=0?'+':'')+Math.round(lb)+'%',b.r,Math.min(b.b-8,y(lb)+12),K.cy,10,'right',700);
 if(f>.9)g.tx('LEAKAGE PREMIUM '+Math.round(ln-lb)+'%',(x(bd)+b.r)/2,y(90),K.or,11,'center',700);g.tx('0%',b.l-6,y(0),K.mu,9,'right')};

/* ---------- runtime ---------- */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=9000,cards=[...document.querySelectorAll('canvas')].map((cv,i)=>({cv,n:+cv.dataset.n,vis:false,off:i*731}));
const fit=o=>{const r=o.cv.getBoundingClientRect(),d=devicePixelRatio||1;o.W=r.width;o.H=r.height;o.cv.width=Math.round(r.width*d);o.cv.height=Math.round(r.height*d);o.ctx=o.cv.getContext('2d');o.ctx.setTransform(d,0,0,d,0,0)};
const draw=(o,t)=>{if(!o.ctx||!o.W)return;const c=o.ctx;c.clearRect(0,0,o.W,o.H);c.fillStyle=K.bg;c.fillRect(0,0,o.W,o.H);try{D[o.n](kit(c,o.W,o.H),t)}catch(e){console.error('card',o.n,e)}};
const ro=new ResizeObserver(es=>es.forEach(e=>{const o=cards.find(k=>k.cv===e.target);fit(o);if(reduce)draw(o,.93)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{const o=cards.find(k=>k.cv===e.target);o.vis=e.isIntersecting}),{rootMargin:'100px'});
cards.forEach(o=>{ro.observe(o.cv);io.observe(o.cv)});
const loop=now=>{cards.forEach(o=>{if(o.vis)draw(o,((now+o.off)%DUR)/DUR)});requestAnimationFrame(loop)};
document.fonts.ready.then(()=>{if(reduce)cards.forEach(o=>draw(o,.93));else requestAnimationFrame(loop)});
}
