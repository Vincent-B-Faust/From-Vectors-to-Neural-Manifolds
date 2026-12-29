'use strict';
const Labs=(()=>{
// Each control matches one notebook parameter. Curves involving fitted parameters
// use the held-out arrays exported from that notebook, never a fresh random run.
const titles={
10:['三个发放率，一个点','Three rates, one point','Time sample','View angle (°)'],
15:['点积与投影','Projecting onto a template','Template angle (°)'],
35:['两个神经元的输入','Synaptic inputs','Rate of C (Hz)','Weight from C to cell 1'],
43:['用谐波拼回原函数','Reconstruct the signal','Highest order'],
49:['0.4 怎么没有了？','Where did 0.4 go?','Third harmonic phase (°)'],
52:['复平面上的振荡','Oscillation in the complex plane','Cycles','Decay'],
87:['哈尔小波逐级逼近','Haar approximations','Starting level'],
106:['一秒钟的枕区脑电','One second of EEG','Window'],
112:['只保留最大的几项','Keep the largest coefficients','Window','Coefficients kept'],
115:['两列向量与面积','Two columns and an area','Row 1, column 2','Row 2, column 2'],
133:['转动投影轴','Find the best axis','Angle (°)'],
157:['移动坐标原点','Moving the origin','Subtract baseline'],
172:['第 7 号单元的调谐曲线','Unit 7 tuning','Highest order on right'],
176:['两个相反的方向','Opposite directions','First harmonic','Second harmonic'],
191:['先看睡眠时的放电','Start with sleep activity','Rotation (°)','Wake colors · 0 off, 1 on'],
195:['把一个点推离圆环','Perturb the ring','Radial push','Angular push (°)','Recovery rate'],
197:['环面上的两个相位','Two phases of a torus','View angle (°)','Tilt (°)'],
208:['第 2 秒，还是第 40 厘米？','Two seconds or 40 centimeters?','Belt speed (cm/s)'],
222:['用延迟重画一个圆','A circle from delays','Delay (ms)'],
229:['数到了几个动作电位？','Count the spikes','Observed count'],
232:['由方向预测放电','Predict counts from heading','Unit number'],
239:['把神经元编号擦掉','Erase cell identities','Identities kept'],
248:['调谐强度与解码误差','Tuning and decoding error','Amplitude A','Window'],
284:['隐马尔可夫模型','Hidden Markov model','Stay probability','Repeated count'],
293:['突然转头时的卡尔曼滤波','Kalman filter during a turn','Process variance Q','Observation SD'],
303:['回头重算一次','Revisit a past estimate','Window near B'],
311:['两个动作电位的荧光','Two calcium transients','Interval (s)','Decay time (s)'],
321:['光栅出现前后的放电','Spikes around grating onset','Bin width (ms)'],
331:['先平均还是先求功率？','Which average?','Presentations'],
333:['一秒脑电，睁眼还是闭眼？','One second of EEG','Peak-to-peak limit'],
336:['把成像和放电对上时间','Synchronize frames and spikes','Start at (s)'],
338:['扣除神经毡信号','Correct for neuropil','Neuropil coefficient'],
346:['开阀和下一次舔舐','Valve or next lick?','0 valve, 1 next lick']};
const extra={10:[['采样点',0,799,1,330],['观察角度（度）',-180,180,1,-47]],15:[['模板角度（度）',-90,180,.1,6.3]],197:[['观察角度（度）',0,360,1,30],['俯仰角（度）',0,90,1,31]],222:[['延迟（毫秒）',5,500,5,125]]};
const PI=Math.PI, tau=2*PI,rad=PI/180,{sin,cos,exp,sqrt,abs,max,min}=Math;
const A='#097e76',B='#dc613b',C='#183751',L='#acbfcc',G='#d9e4e5',P='#7961ad';
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),range=(n,a=0,b=n-1)=>arr(n,i=>a+(b-a)*i/(n-1)),mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const fmt=(x,n=2)=>Number(x).toFixed(n),angle=(x,y)=>Math.atan2(y,x)/rad;
function bounds(a,zero=false){
 let l=min(...a,zero?0:Infinity),h=max(...a,zero?0:-Infinity),pad=(h-l||1)*.09;return [l-pad,h+pad]
}
function pretty(x){return abs(x)<1e-8?'0':abs(x)>=1e4||abs(x)<.01?x.toExponential(1):String(+x.toFixed(abs(x)<1?2:1))}
function panel(el,w,h,title,xs,ys,xlabel='',square=false,xt,yt,labelY=pretty){
 const canvas=document.createElement('canvas'),dpr=min(window.devicePixelRatio||1,2.5);
 canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.height=h+'px';
 canvas.setAttribute('aria-label',title+' '+xlabel);canvas.role='img';el.append(canvas);
 const g=canvas.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';
 const txt=(x,y,t,color=C,size=11,align='center',bold=400)=>{g.fillStyle=color;g.textAlign=align;g.font=bold+' '+size+'px system-ui,sans-serif';g.fillText(t,x,y,w-15)};
 let left=47,right=w-17,top=38,bot=h-39;
 if(square){const u=min((right-left)/(xs[1]-xs[0]),(bot-top)/(ys[1]-ys[0])),sw=u*(xs[1]-xs[0]),sh=u*(ys[1]-ys[0]);left+=(right-left-sw)/2;right=left+sw;top+=(bot-top-sh)/2;bot=top+sh}
 const X=x=>left+(right-left)*(x-xs[0])/(xs[1]-xs[0]),Y=y=>bot-(bot-top)*(y-ys[0])/(ys[1]-ys[0]);
 const segment=(x,y,u,v,col=G,lw=1,dash=false)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.setLineDash(dash?[4,4]:[]);g.strokeStyle=col;g.lineWidth=lw;g.stroke();g.setLineDash([])};
 txt(5,18,title,C,13,'left',600);
 if(xs[0]!==null){
  for(let t of (yt||range(5,...ys))){segment(left,Y(t),right,Y(t),t===0?L:'#e7edee');txt(left-7,Y(t)+3.5,labelY(t),'#647b8b',10,'right')}
  for(let t of (xt||range(w<290?3:5,...xs))){txt(X(t),bot+15,pretty(t),'#647b8b',10)}
  if(xs[0]<0 && xs[1]>0)segment(X(0),top,X(0),bot,G);
  txt((left+right)/2,h-4,xlabel,'#557181',11);
  if(!square){g.save();g.beginPath();g.rect(left-3,top-4,right-left+6,bot-top+8);g.clip()}
 }
 function line(x,y,col=A,lw=2,dash=false){g.beginPath();x.forEach((v,i)=>i?g.lineTo(X(v),Y(y[i])):g.moveTo(X(v),Y(y[i])));g.strokeStyle=col;g.lineWidth=lw;g.setLineDash(dash?[5,4]:[]);g.stroke();g.setLineDash([])}
 function dot(x,y,col=C,r=3.5){g.fillStyle=col;g.beginPath();g.arc(X(x),Y(y),r,0,tau);g.fill()}
 function edge(x,y,u,v,col=C,lw=1,dash=false){segment(X(x),Y(y),X(u),Y(v),col,lw,dash)}
 function bar(x,y,width,col=A,bottom=0){g.fillStyle=col;g.fillRect(X(x-width/2),Y(bottom),X(x+width/2)-X(x-width/2),Y(y)-Y(bottom))}
 function arrow(x,y,u,v,c){edge(x,y,u,v,c,2.5);const a=Math.atan2(Y(v)-Y(y),X(u)-X(x));for(let k of [-.48,.48])segment(X(u),Y(v),X(u)-8*cos(a+k),Y(v)-8*sin(a+k),c,2.2)}
 function circle(r,c=L){let t=range(160,0,tau);line(t.map(t=>r*cos(t)),t.map(t=>r*sin(t)),c,1.5)}
 function band(x,y,u,v,col){g.fillStyle=col;g.fillRect(X(x),Y(y),X(u)-X(x),Y(v)-Y(y))}
 const note=(x,y,t,c=C)=>txt(X(x),Y(y),t,c,11,'center',600);
 return {g,X,Y,txt,segment,line,dot,edge,bar,arrow,circle,note,band}
}
const bipolar=x=>x<0?'rgb('+[255+x*201,250+x*111,245+x*21].map(Math.round)+')':'rgb('+[255-x*48,250-x*185,245-x*194].map(Math.round)+')';
function draw(box,id,[v,b,k],d,en){
 const t=(z,e)=>en?e:z,cols=[87,172,222,346].includes(id)?3:[15,229,293,311].includes(id)?1:2;
 let W=box.clientWidth;if(!W)return;
 const n=W<530?1:cols===3&&W<680?1:cols;
 box.style.setProperty('--cols',n);box.replaceChildren();
 let w=Math.floor((W-12*(n-1))/n),h=n===3?211:255;
 const p=(title,x,y,label,square=false,xt,yt,labelY=pretty)=>panel(box,w,h,title,x,y,label,square,xt,yt,labelY);
 const sec=t('时间（秒）','Time (s)'),deg=t('方向（度）','Heading (°)'),bin=t('窗号','Window'),unit=t('单元编号','Unit'),theta=range(36,5,355),xt=[0,90,180,270,360];
 let a,c,x,y,q,r,f,j,z,xx,yy;
 switch(id){
 case 10:{
    let u=range(800,0,6*PI),rates=[u.map(t=>10+5*sin(t)),u.map(t=>40+8*sin(.5*t+.8)),u.map(t=>5+3*cos(1.2*t))];
    a=p('A  '+fmt(rates[0][v],1)+'     B  '+fmt(rates[1][v],1)+'     C  '+fmt(rates[2][v],1)+' Hz',[0,6*PI],[0,50],sec);
    a.edge(u[v],0,u[v],50,C,1,true);rates.forEach((s,i)=>{a.line(u,s,[A,B,C][i]);a.dot(u[v],s[v],[A,B,C][i],4)});
    c=p(t('同一时刻的三个坐标','One time, three coordinates'),[-1.9,1.9],[-1.7,1.7],'',true,[],[]);
    const project=(x,y,z)=>[x*cos(b*rad)-y*sin(b*rad),z*.84+.38*(x*sin(b*rad)+y*cos(b*rad))];
    for(let l=0;l<3;l++){let p1=[0,0,0];p1[l]=1.52;let [x,y]=project(...p1);c.arrow(0,0,x,y,L);c.note(1.12*x,1.12*y,'ABC'[l])}
    let points=u.map((_,i)=>project((rates[0][i]-10)/5,(rates[1][i]-40)/8,(rates[2][i]-5)/3));
    c.line(points.map(t=>t[0]),points.map(t=>t[1]),A,1.5);c.dot(...points[v],B,5);
    return 't = '+fmt(u[v])+' s  ·  '+t('右图各轴分别平移、缩放以便观察','Right axes centered and scaled for display');
 }
 case 15:{
    let t0=v*rad,X=cos(t0),Y=sin(t0),len=1.3*X+Y;
    a=p(t('向量与垂足','Projection onto the template'),[-2.4,2.4],[-2,2],t('神经元 1','Neuron 1'),true,[-2,-1,0,1,2]);
    a.edge(-2*X,-2*Y,2*X,2*Y,L,1,true);a.arrow(0,0,1.81*X,1.81*Y,A);a.arrow(0,0,1.3,1,C);a.edge(1.3,1,len*X,len*Y,B,1.5,true);a.dot(len*X,len*Y,B,4);a.note(1.5,1.12,'a');a.note(1.99*X,1.99*Y,'b',A);
    return 'a · b = '+fmt(1.81*len,3)+'   /   cos θ = '+fmt(len/Math.hypot(1.3,1),3)
 }
 case 35:{
    let mat=[[1,0,b],[0,1,-1]],rates=[10,40,v],out=[10+b*v,40-v];
    a=p(t('每一行做一次点乘','One dot product per row'),[0,1],[0,1],'',false,[],[]);
    // Keep this circuit schematic independent of the chart margins.
    a.g.restore();
    for(let i=0;i<3;i++){
     let Y=65+i*70;
     mat.forEach((row,j)=>{let val=row[i],col=val>0?A:B;if(!val)return;
      let Z=90+95*j;a.segment(78,Y,w-83,Z,col,1+abs(val));a.txt(82+(w-161)*.24,Y*.76+Z*.24-7,(val>0?'+':'')+val,col,12,'center',700)});
     a.txt(56,Y+4,'ABC'[i]+'   '+rates[i],C,13,'right',600);
     a.g.fillStyle=C;a.g.beginPath();a.g.arc(78,Y,7,0,tau);a.g.fill()
    }
    out.forEach((y,i)=>{a.txt(w-70,94+i*95,'y'+(i?'₂':'₁')+' = '+y,C,13,'left',600)});
    c=p(t('权重矩阵 W','Weights W'),[0,3],[0,2],'A                         B                         C',false,[],[]);
    mat.forEach((s,i)=>s.forEach((m,j)=>{c.band(j+.03,1.97-i,j+.97,1.03-i,m>0?'#c8eae3':m<0?'#ffe1d5':'#edf2f6');c.note(j+.5,1.48-i,m)}));
    return 'y₁ = 10 + ('+b+') × '+v+' = '+out[0]+'     /     y₂ = 40 − '+v+' = '+out[1]
 }
 case 43: case 49:{
    x=range(401,-PI,PI);const wave=(t,n)=>.8*cos(t)*(n>=1)+.4*cos(3*t)*(n>=3)+.3*sin(2*t)*(n>=2)+.2*sin(5*t)*(n>=5);
    y=x.map(t=>wave(t,6));z=x.map(t=>id===43?wave(t,v):wave(t+v*rad/3,6));
    a=p(id===43?t('原曲线与部分和','Original and partial sum'):t('移动记录起点','Shift the recording'),[-PI,PI],[-2,2],'t');a.line(x,y,L,2.6);a.line(x,z,C);
    if(id===43){r=y.map((a,i)=>a-z[i]);c=p(t('残差','Residual'),[-PI,PI],[-1.8,1.8],'t');c.line(x,r,B);return 'MSE = '+fmt(mean(r.slice(0,-1).map(x=>x*x)),5)}
    a=p(t('与余弦、正弦相乘','Cosine and sine products'),[-PI,PI],[-2,2],'t');for(let [fn,col] of [[cos,A],[sin,B]]){
      const ys=x.map((s,i)=>z[i]*fn(3*s));a.line(x,ys,col,1.4);
      a.g.lineTo(a.X(PI),a.Y(0));a.g.lineTo(a.X(-PI),a.Y(0));a.g.closePath();a.g.fillStyle=col+'23';a.g.fill()
    }
    let h1=.4*cos(v*rad),h2=-.4*sin(v*rad);
    c=p('a₃ = '+fmt(h1,3)+'     b₃ = '+fmt(h2,3),[-.51,.51],[-.51,.51],'a₃',true,[-.4,0,.4],[-.4,0,.4]);c.circle(.4);c.edge(h1,0,h1,h2,B,1,true);c.edge(0,h2,h1,h2,A,1,true);c.arrow(0,0,h1,h2,C);
    a=p(t('振幅与相位','Amplitude and phase'),[0,7],[0,1],'n    ·    '+t('橙点读右轴（相位）','Orange · phase on the right'),false,[1,2,3,4,5,6]);
    a.g.restore();[-180,-90,0,90,180].forEach(v=>a.txt(w-2,a.Y(.5+v/360)+3,v+'°',B,10,'right'));
    [.8,.3,.4,0,.2,0].forEach((amp,i)=>{let n=i+1,ph=(n*v/3-([2,5].includes(n)?90:0));a.bar(n,amp,.42,n===3?C:A);if(amp)a.dot(n,.5+angle(cos(ph*rad),sin(ph*rad))/360,B,4)});
    return '√(a₃² + b₃²) = '+fmt(Math.hypot(h1,h2),3)+'    ·    '+t('绿色 × cos(3t)    橙色 × sin(3t)','Teal × cos(3t)    Orange × sin(3t)')
 }
 case 52:{
    x=range(401,0,2);let g=t=>exp(-b*t*PI),r=s=>cos(tau*s)*g(s),i=s=>sin(tau*s)*g(s);
    a=p(t('复平面','Complex plane'),[-1.2,1.2],[-1.2,1.2],'Re',true);a.line(x.map(r),x.map(i),L);a.arrow(0,0,r(v),i(v),C);a.dot(r(v),i(v),B);
    c=p('Re  '+fmt(r(v))+'   /   Im  '+fmt(i(v)),[0,2],[-1.15,1.15],'t / T');c.edge(v,-1,v,1,L);[r,i].forEach((f,j)=>{c.line(x,x.map(f),j?B:A);c.dot(v,f(v),j?B:A)});return '|z| = '+fmt(g(v),3)
 }
 case 87:{
    x=range(4096,0,4095/4096);y=x.map(t=>sin(tau*t)+.4*sin(5*tau*t)+.8*(t>=.35)+.6*exp(-(((t-.72)/.04)**2)));
    function av(n){let m=4096/2**n;return arr(2**n,i=>mean(y.slice(i*m,(i+1)*m))).flatMap(v=>Array(m).fill(v))}
    for(let j of [v,v+1]){let u=av(j),w=av(j+1);[u,u.map((x,i)=>w[i]-x),w].forEach((val,i)=>{let pl=p(['A'+j,'D'+j,'A'+(j+1)+' = A'+j+' + D'+j][i],[0,1],[-1.6,2],sec);if(i!==1)pl.line(x,y,L,1);pl.line(x,val,[A,B,C][i],1.6)})}return ''
 }
 case 106:case 112:{
   const raw=d[v],base=mean(raw),center=raw.map(x=>x-base);let sc=center,details=[];
   for(let i=0;i<5;i++){details.push(arr(sc.length/2,j=>(sc[2*j]-sc[2*j+1])/sqrt(2)));sc=arr(sc.length/2,j=>(sc[2*j]+sc[2*j+1])/sqrt(2))}
   x=range(128,0,127/128);
   if(id===106){a=p('O1    Δ = '+fmt(max(...raw)-min(...raw),1),[0,1],bounds(raw),sec);a.line(x,raw,C,1.5);
      c=p('D1 → D5     log(1 + d²)',[0,1],[.5,5.5],sec,false,null,[1,2,3,4,5],n=>'D'+(6-n));details.forEach((s,i)=>s.forEach((val,j)=>{let ratio=min(1,Math.log1p(val*val)/10);c.bar((j+.5)/s.length,5.34-i,.9/s.length,'hsl('+(258-205*ratio)+',65%,'+(20+39*ratio)+'%)',4.66-i)}));return t('从上到下为 D1 至 D5，黄色最亮','D1 at top, D5 at bottom. Yellow marks the largest values.')}
   let all=sc.concat(...details.reverse()),ord=range(128).sort((i,j)=>abs(all[j])-abs(all[i])),kept=new Set(ord.slice(0,b)),u=all.map((x,i)=>kept.has(i)?x:0),rec=u.slice(0,4);
   for(let j=4;j<128;j*=2)rec=rec.flatMap((r,i)=>[(r+u[i+j])/sqrt(2),(r-u[i+j])/sqrt(2)]);
   y=ord.map(i=>abs(all[i]));a=p(t('系数的绝对值','Coefficient magnitude'),[1,128],[0,y[0]*1.05||1],'k');a.band(1,0,b,y[0],'#d4eee8');a.line(range(128,1,128),y,C);a.edge(b,0,b,y[0],A,1.5,true);
   a=p(t('去均值后与重构','Centered and reconstructed'),[0,1],bounds(center.concat(rec)),sec);a.line(x,center,L);a.line(x,rec,B,1.4);return 'MSE = '+fmt(mean(rec.map((r,i)=>(r-center[i])**2)),4)
 }
 case 115:{
    for(let j=0;j<2;j++){
     a=p(j?t('变换后','After'):t('变换前','Before'),[-2.6,2.6],[-2.6,2.6],'',true,[-2,0,2],[-2,0,2]);
     let tr=(x,y)=>j?[1.4*x+v*y,.2*x+b*y]:[x,y];for(let n=-4;n<=4;n++){a.edge(...tr(-1.1,n/4),...tr(1.1,n/4),L);a.edge(...tr(n/4,-1.1),...tr(n/4,1.1),L)}
     let pts=[[0,0],[1,0],[1,1],[0,1]].map(s=>tr(...s));a.g.beginPath();for(let [x,y] of pts)a.g.lineTo(a.X(x),a.Y(y));a.g.fillStyle='#087e7530';a.g.fill();a.arrow(0,0,...pts[1],A);a.arrow(0,0,...pts[3],B)
    }return 'det W = '+fmt(1.4*b-.2*v,3)+'    ·    W = [[1.4, '+v+'], [0.2, '+b+']]'
 }
 case 133:{
    a=p(t('投影与垂线','Projection and residuals'),[-3,3],[-3,3],'x₁',true,[-2,0,2],[-2,0,2]);x=cos(v*rad);y=sin(v*rad);a.edge(-3*x,-3*y,3*x,3*y,A,2);
    let pts=[[2,1],[1,2],[-2,-1],[-1,-2]];pts.forEach(([u,v])=>{let l=u*x+v*y;a.edge(u,v,l*x,l*y,B,1.5,true);a.dot(u,v);a.dot(l*x,l*y,A)});
    f=t=>10-8*sin(2*t*rad);c=p(t('误差平方和','Squared error')+'   '+fmt(f(v)),[0,180],[0,20],'°');c.line(range(181),range(181).map(f),C);c.dot(v,f(v),B,5);return ''
 }


 case 157:{
    for(let u of [0,v]){let o=[u,u*sqrt(2)],s=[2,sqrt(.5)],e=[0,3/sqrt(2)];
     let alpha=angle(s[0]-o[0],s[1]-o[1]),beta=angle(e[0]-o[0],e[1]-o[1]);
     a=p('O = '+fmt(u)+'     ∠ '+fmt(beta-alpha)+'°',[-.32,2.4],[-.3,2.65],'r₁',true,[0,1,2],[0,1,2]);
     a.edge(...s,...e,L,1,true);a.arrow(...o,...s,A);a.arrow(...o,...e,B);a.note(2,.91,'0°',A);a.note(0,2.3,'180°',B);a.dot(...o);
     let th=range(60,alpha*rad,beta*rad);a.line(th.map(l=>u+.29*cos(l)),th.map(l=>o[1]+.29*sin(l)),C,1)
    }return ''
 }
 case 172:{
   for(let order of [1,2,v]){a=p('n ≤ '+order+'     ·    Hz',[0,360],[-9,47],deg,false,xt);
    y=theta.map((_,j)=>mean(d.map((r,k)=>r*(1+arr(order,n=>(n===17?1:2)*cos(tau*(n+1)*(j-k)/36)).reduce((s,x)=>s+x,0)))));
    theta.forEach((t,i)=>{a.bar(t,d[i],8,G);if(y[i]<0)a.bar(t,y[i],9,B)});a.line(theta,y,A)
   }return ''
 }
 case 176:{
    a=p(t('相反方向 · 0° 与 180°','Opposite headings · 0° / 180°'),[1,24],[1,21],unit,false,[1,6,12,18,24]);
    x=range(24,1,24);[v,-v].forEach((m,i)=>{y=x.map(t=>10+m*cos(tau*(t-1)/24)+b*cos(tau*(t-1)/12));a.line(x,y,i?B:A,2,i);x.forEach((t,j)=>a.dot(t,y[j],i?B:A,2))});
    let vals=[v*v,v*v,b*b,b*b,0].sort((x,y)=>y-x);
    c=p(t('中心化后的秩  ','Centered rank  ')+vals.filter(Boolean).length,[.5,5.5],[0,55],'PC    ·    %',false,[1,2,3,4,5]);vals.forEach((r,i)=>c.bar(i+1,50*r/(v*v+b*b||1),.68,i<2?A:B));return ''
 }
 case 191:{
    a=p(t('只用睡眠数据排位置','Positions from sleep'),[-1,1],[-1,1],'x',true);c=p(t('点积与实测相关','Dot products vs. correlations'),[-.75,1],[-.75,1],t('睡眠相关系数','Sleep correlation'),true,[-.5,0,.5,1],[-.5,0,.5,1]);c.edge(-.75,-.75,1,1,L,1,true);
    let count=0,labels=[];d[0].forEach(([x,y],i)=>{let u=x*cos(v*rad)-y*sin(v*rad),r=x*sin(v*rad)+y*cos(v*rad);
     a.dot(u,r,b?'hsl('+d[1][i]+',55%,46%)':C,4);if([3,11,20].includes(i))labels.push([u,r,i+4]);
     for(let j=i+1;j<31;j++)c.dot(d[2][count++],x*d[0][j][0]+y*d[0][j][1],'#087e7688',1.8)
    });
    for (const [u,r,index] of labels){
      let x=a.X(u)+(u>=0?12:-12),y=a.Y(r)-6;
      a.g.save();a.g.fillStyle='#ffffffed';a.g.fillRect(x-8,y-11,16,14);a.txt(x,y,index,C,11,'center',600);a.g.restore();
    }
    return b?t('颜色表示清醒时的偏好角','Color shows wake preference')+'    ·    7 → '+fmt(d[1][3])+'°    /    24 → '+fmt(d[1][20])+'°':t('只显示睡眠记录','Sleep recording only')
 }
 case 195:{
    a=p(t('初始位置与扰动','Start and perturbation'),[-1.75,1.75],[-1.75,1.75],'',true,[-1,0,1],[-1,0,1]);a.circle(1);
    let pt=h=>[h*cos((b+30)*rad),h*sin((b+30)*rad)],r=s=>1+v*exp(-k*s),start=[cos(PI/6),.5];
    a.edge(...start,...pt(r(0)),C,1,true);a.edge(...pt(r(0)),...pt(r(5)),A,3);a.dot(...start);a.dot(...pt(r(0)),B,5);a.dot(...pt(r(5)),A,3.5);
    c=p(t('离圆心的距离','Distance from center'),[0,5],[.3,1.7],sec);x=range(151,0,5);c.edge(0,1,5,1,L,1,true);c.line(x,x.map(r));c.dot(0,r(0),B);
    return 'ρ(0) = '+fmt(r(0),3)+'     /     ρ(5) = '+fmt(r(5),3)
 }
 case 197:{
    let pts=[];for(let m=0;m<56;m++)for(let n=0;n<36;n++){let u=tau*m/56,z=tau*n/36,X=(2+.75*cos(z))*cos(u+v*rad),Y=(2+.75*cos(z))*sin(u+v*rad),Z=.75*sin(z);pts.push([X,Y*sin(b*rad)+Z*cos(b*rad),Z*sin(b*rad)-Y*cos(b*rad),u,z])}
    pts.sort((x,y)=>x[2]-y[2]);for(let j=0;j<2;j++){a=p(j?t('绕管的相位','Around the tube'):t('沿环的相位','Along the ring'),[-3,3],[-3,3],'',true,[],[]);pts.forEach(pt=>a.dot(pt[0],pt[1],'hsl('+(pt[3+j]/rad+175)+',62%,44%)',2))}return 'S¹ × S¹'
 }
 case 208:{
    let x=range(501,0,5);for(let n of [1,v]){let xx=x.map(x=>x*n);a=p(n===1?t('按时间画','Time'):t('按路程画','Distance'),[0,5*n],[0,1.2],n===1?'s':'cm');
     a.line(xx,x.map(t=>exp(-.5*((t-2)/.25)**2)),C);a.line(xx,x.map(t=>exp(-.5*((v*t-40)/5)**2)),B,2,true)}
    return t('深蓝 · 固定 2 秒     橙色 · 固定 40 cm','Navy · 2 s     Orange · 40 cm')+'     /     40 cm = '+fmt(40/v)+' s'
 }
 case 222:{
    for(let shift of [5,v,250]){a=p('τ = '+shift+' ms',[-1.2,1.2],[-1.2,1.2],'y(t)    ×    y(t − τ)',true,[-1,0,1],[-1,0,1]);let u=tau*shift/500;
    range(101,0,tau).forEach(x=>a.dot(sin(x),sin(x-u),bipolar(sin(x-2*u)),2.6))}return 'det = '+fmt(-sin(tau*v/500),4)
 }
 case 229:{
    a=p(t('每窗发放次数','Spikes per window'),[-.6,25.6],[0,.35],t('放电次数','Count'),false,[0,5,10,15,20,25]);a.band(v-.5,0,v+.5,.35,'#fcece2');
    return [1.91,10.815].map((m,j)=>{let r=exp(-m),g;for(let n=0;n<26;n++){if(n)r*=m/n;if(n===v)g=r;a.bar(n+(j-.5)*.36,r,.34,j?A:C)}return 'μ = '+m+'   P('+v+') = '+g.toPrecision(3)}).join('     /     ')
 }
 case 232:{
    for(let j=0;j<2;j++){x=j?range(64,0,15.75):theta;let y=d[j*2][v-4],fit=d[j*2+1][v-4];a=p(j?t('测试段 · 16 秒','Test · 16 seconds'):t('训练段 · 平均次数','Training · mean counts'),[0,j?16:360],[0,max(...y,...fit)*1.12||1],j?sec:deg,false,j?[0,4,8,12,16]:xt);
      x.forEach((u,i)=>a.bar(u,y[i],j?.18:8.5,L));a.line(x,fit)}
    return t('灰色 · 实测    绿色 · 期望次数','Gray · observed    Teal · expected')
 }
 case 239:{
    const top=1.12*max(...d[0][1],...d[0][2],...d[v][1],...d[v][2]);
    [0,v].forEach((n,j)=>{a=p((j?t('保留编号','With IDs'):t('只给总数','Total only'))+'   '+fmt(d[n][0])+'°',[0,360],[0,top],deg,false,xt);a.line(theta,d[n][1],C);a.line(theta,d[n][2],B,2,true)});
    return t('纵轴为后验概率 · A 实线，B 虚线','Posterior probability · A solid, B dashed')
 }
 case 248:{
    let [act,pred,err]=d[v];a=p(t('两圈平均误差','Mean error')+'   '+fmt(mean(err),1)+'°',[0,145],[-10,370],bin,false,[1,36,72,108,144],xt);a.edge(72.5,0,72.5,360,L,1,true);a.edge(b,0,b,360,C,1,true);
    c=p(t('本窗误差','Current error')+'  '+fmt(err[b-1],1)+'°',[-1.2,1.2],[-1.2,1.2],'',true,[],[]);c.circle(1);
    [act,pred].forEach((s,j)=>{let col=j?B:C,l=j?.8:1,u=s[b-1]*rad;s.forEach((z,i)=>a.dot(i+1,z,col,2));c.arrow(0,0,l*cos(u),l*sin(u),col)});return t('深蓝 · 实际方向     橙色 · 预测方向','Navy · actual     Orange · prediction')
 }
 case 284:{
    let prob=0,prior=[],post=[],counts=[b,b,b,0,0,b,b,b];x=range(8,1,8);
    counts.forEach(n=>{let z=prob*v+(1-prob)*(1-v);prior.push(z);let u=z*exp(-3)*4**n;prob=u/(u+1-z);post.push(prob)});
    a=p(t('每窗放电次数','Spikes per window'),[.5,8.5],[0,8.5],bin,false,x,[0,4,8]);counts.forEach((c,i)=>a.bar(i+1,c,.47,C));
    a=p(t('向右的概率','Probability of facing right'),[.5,8.5],[-.05,1.05],bin,false,x,[0,.25,.5,.75,1]);[prior,post].forEach((y,i)=>{a.line(x,y,i?A:B,2,!i);x.forEach((s,j)=>a.dot(s,y[j],i?A:B))});
    return t('第一窗 · 更新前 ','First bin · prior ')+fmt(prior[0],3)+t('    更新后 ','     posterior ')+fmt(post[0],3)
 }
 case 293:{
    x=range(60);let real=x.map(i=>i<25?80:110),obs=x.map(i=>real[i]+b*d[i]),m=80,variance=25,gain,sigma=[],filtered=obs.map((z,i)=>{if(i)variance+=v;gain=variance/(variance+b*b);m+=gain*(z-m);variance*=1-gain;sigma.push(2*sqrt(variance));return m});
    a=p(t('真实方向、观测与滤波','True heading, observations and filter'),[0,59],bounds(obs.concat([70,120])),bin+'   /   °');
    let g=a.g;g.beginPath();[x,x.slice().reverse()].forEach((xx,j)=>xx.forEach(i=>g.lineTo(a.X(i),a.Y(filtered[i]+(j?1:-1)*sigma[i]))));g.fillStyle='#0d8e792d';g.fill();
    a.line([0,25,25,59],[80,80,110,110],C,1.6,true);x.forEach(i=>a.dot(i,obs[i],B,2.5));a.line(x,filtered,A,2.2);
    return t('最后一窗','Last bin')+'    K = '+fmt(gain,4)+'    /    θ = '+fmt(m)+'°'
 }
 case 303:{
    let [f,s,meas,offset,y,z]=d[v-5762];a=p(t('36 个方向的后验概率','Posterior over 36 headings'),[0,360],[0,1.04],deg,false,xt);a.edge(meas,0,meas,1,B,1,true);a.line(theta,f,C);a.line(theta,s,A);
    c=p(t('同一片段内的相邻窗','Neighboring bins'),[-5.5,5.5],[0,360],bin,false,[-5,0,5],xt);c.edge(0,0,0,360,B,1,true);offset.forEach((x,i)=>{c.dot(x,y[i],C,4);c.dot(x,z[i],A,2.7)});
    return t('深蓝 · 滤波    绿色 · 平滑    录像 ','Navy · filter    Teal · smooth    Video ')+fmt(meas)+'°'
 }
 case 311:{
    x=range(1701,-.5,8);y=x.map(t=>t<0?0:exp(-t/b));z=x.map(t=>t<v?0:exp(-(t-v)/b));a=p(t('两次放电引起的荧光','Fluorescence after two spikes'),[-.5,8],[-.05,2.1],sec,false,[0,2,4,6,8]);a.line(x,y,A,1.6,true);a.line(x,z,B,1.6,true);a.line(x,y.map((t,i)=>t+z[i]),C);a.dot(v,1+exp(-v/b),B);return t('第二次发放前还剩 ','Remaining before the second spike ')+fmt(100*exp(-v/b),1)+'%'
 }


 case 321:{
    let count=Math.ceil(600/v),freq=Array(count).fill(0),ex=[-200,0,200,400];a=p(t('471 号单元 · 40 次呈现','Unit 471 · 40 trials'),[-200,400],[.2,40.8],'ms',false,ex,[1,11,21,31,40],n=>41-n);d.forEach((row,i)=>row.forEach(z=>{a.edge(z,40-i-.38,z,40-i+.38,C,1.1);let j=Math.floor((z+200)/v);freq[j]+=1000/(40*min(v,600-j*v))}));
    a.edge(0,0,0,41,B);c=p('PSTH   ·   '+v+' ms',[-200,400],[0,max(...freq)*1.1],'ms   /   Hz',false,ex);
    freq.forEach((h,j)=>{let w=min(v,600-j*v);c.bar(-200+j*v+w/2,h,w,A)});c.edge(0,0,0,max(...freq),B);return ''
 }
 case 331:{
    let [avg,ps,sp,total,evoked]=d[1][v-1],curves=d[0].slice(0,min(6,v));x=range(500,50,449.2);
    a=p(t('电压与平均波形','Voltage and mean'),[50,450],bounds(curves.flat().concat(avg)),'ms   /   μV');curves.forEach(s=>a.line(x,s,'#a3b4bf77',.8));a.line(x,avg,C,1.5);
    let g=ps.map(Math.log10),h=sp.map(Math.log10),low=Math.floor(min(...g,...h)),high=Math.ceil(max(...g,...h));c=p(t('先求功率与先平均电压','Power first vs voltage first'),[5,80],[low,high],'Hz    /    log₁₀ (μV²/Hz)',false,[5,20,40,60,80]);c.band(30,low,45,high,'#e2f3eb');x=range(31,5,80);c.line(x,g,A);c.line(x,h,B,1.6,true);
    return '30–45 Hz     '+t('绿色','Teal')+' '+fmt(total)+' μV²    /    '+t('橙色','Orange')+' '+fmt(evoked)+' μV²'
 }
 case 333:{
    let [closed,stable,span,alpha]=d,idx=range(117).filter(i=>stable[i]&&span[i]<v);
    function median(x){x.sort((a,b)=>a-b);return .5*(x[Math.floor(x.length/2)]+x[Math.floor((x.length-1)/2)])}
    let cut=mean([0,1].map(c=>median(idx.filter(i=>i<60&&closed[i]===c).map(i=>alpha[i])))),mat=[[0,0],[0,0]];
    let top=max(...idx.map(i=>alpha[i]))*1.1;
    a=p(t('睁眼与闭眼 · α 功率','Open and closed · α power'),[0,117],[-1,top],sec,false,[0,30,60,90,117]);a.band(60,0,117,top,'#eff3f6');a.edge(0,cut,117,cut,C,1,true);
    for(let i=0;i<117;i++){if(!idx.includes(i)){a.dot(i+.5,-.5,L,1.5);continue}a.dot(i+.5,alpha[i],closed[i]?B:A,2.4);if(i>=60)mat[closed[i]][+(alpha[i]>cut)]++}
    c=p(t('行 · 实际    列 · 预测','Rows observed, columns predicted'),[0,2],[0,2],t('睁眼                    闭眼','Open                    Closed'),false,[],[.5,1.5],n=>n<1?t('闭','Closed'):t('睁','Open'));mat.forEach((row,i)=>row.forEach((z,j)=>{c.band(j+.02,1.98-i,j+.98,1.02-i,i===j?'#bae6db':'#f8dbcd');c.note(j+.5,1.46-i,z)}));
    return t('绿色 · 睁眼   橙色 · 闭眼   阈值 ','Teal · open   Orange · closed   Threshold ')+fmt(cut)+'     /    '+t('猜对 ','Correct ')+(mat[0][0]+mat[1][1])+' / '+mat.flat().reduce((a,b)=>a+b)
 }
 case 336:{
    let [sp,ts,F]=d;[ts[0],0].forEach((off,j)=>{a=p(j?t('以电生理时钟为准','Electrophysiology clock'):t('把第一帧当作 0','Frame one set to zero'),[v,v+12],[1150,5900],sec);let ix=range(ts.length).filter(n=>ts[n]-off>=v&&ts[n]-off<v+12);if(j&&v<ts[0])a.band(v,1150,ts[0],5900,'#edf2f4');a.line(ix.map(n=>ts[n]-off),ix.map(n=>F[n]),A,1);sp.filter(q=>q>=v&&q<v+12).forEach(z=>a.edge(z,5300,z,5750,B,1.5))});
    return t('第一帧','First frame')+'   '+fmt(ts[0],6)+' s'
 }
 case 338:{
    let [traces,sizes]=d[Math.round(v*20)],m=range(161).map(i=>mean(traces.map(t=>t[i])));x=range(161,-.2,.6);
    let lim=bounds(traces.flat());a=p(t('单次放电与平均反应','Single events and mean'),[-.2,.6],lim,'s     /     ΔF/F₀ (%)');a.band(.1,lim[0],.4,lim[1],'#eef3f5');a.edge(0,...[lim[0],0,lim[1]],B,1,true);traces.forEach(s=>a.line(x,s,'#9eb5c4aa',.85));a.line(x,m,C,2.2);
    c=p(t('灰色时间段内的平均变化','Mean change in shaded interval'),[.5,12.5],bounds(sizes,true),t('第几次放电','Event')+'  /  %',false,[1,4,8,12]);sizes.forEach((s,i)=>c.bar(i+1,s,.68,s<0?B:A));
    return t('平均变化 ','Mean change ')+fmt(mean(sizes))+'%'
 }
 case 346:{
    let [ref,heat,marks,avg,author]=d[v];x=range(301,-1,2);
    a=p(t('405 nm 平均变化','405 nm reference'),[-1,2],bounds(ref),'s   /   μV',false,[-1,0,1,2]);a.line(x,ref,C,1);
    c=p(t('黑点为下一次舔舐','Black dots · next lick'),[-1,2],[0,76],sec,false,[-1,0,1,2],[.5,16.5,36.5,56.5,75.5],n=>76.5-n);
    const temp=document.createElement('canvas');temp.width=301;temp.height=76;let ctx=temp.getContext('2d');
    heat.forEach((r,i)=>r.forEach((v,j)=>{ctx.fillStyle=bipolar(max(-1,min(1,v/3)));ctx.fillRect(j,i,1,1)}));
    c.g.imageSmoothingEnabled=false;c.g.drawImage(temp,c.X(-1),c.Y(76),c.X(2)-c.X(-1),c.Y(0)-c.Y(76));marks.forEach((m,i)=>{if(m<2)c.dot(m,75.5-i,'#163349',1.65)});
    a=p(v?t('以舔舐为零点','Aligned to lick'):t('以开阀为零点','Aligned to valve'),[-1,2],bounds(avg.concat(author)),'s   /   ΔF/F (%)',false,[-1,0,1,2]);a.line(x,avg,A,2.5);a.line(x,author,B,1.4,true);
    return t('绿色 · 课堂重算   虚线 · 作者处理结果   颜色范围 ±3 个百分点','Teal · recalculated    Dashed · published    Colors ±3 percentage points')
 }
 }
}
const presets={35:[[6,2],[5,-1]],43:[[4],[5]],49:[[0],[45],[90]],52:[[1,.3]],106:[[81],[82]],112:[[81,10],[81,128]],115:[[.7,.1]],133:[[45],[135]],157:[[0],[1]],176:[[0,2],[2,0]],191:[[0,0],[90,1]],195:[[.4,30,0]],208:[[20],[40]],222:[[125],[250]],232:[[7],[18]],239:[[0],[31]],248:[[0,37]],284:[[.5,3]],293:[[0,10]],303:[[5767]],331:[[1],[100]],338:[[0],[.7]],346:[[0],[1]]};
const files=new Set([172,191,232,239,248,293,303,321,331,333,336,338,346]);
function mount(node,id,en,params,data,store){
 const t=(z,e)=>en?e:z,ps=extra[id]||params[id],meta=titles[id];
 const initial=ps.map(a=>a[4]),curr=store[id]||initial;
 node.innerHTML='<div class="labtitle"><span class="labdot"></span><strong>'+meta[+en]+'</strong><button class="reset">↺ '+t('复原','Reset')+'</button></div><div class="plots"></div><div class="readout"></div><div class="controls">'+ps.map(([label,min,max,step,value],i)=>'<label><span>'+t(label,meta[i+2])+'</span><output></output><input type="range" step="'+step+'" min="'+min+'" max="'+max+'" value="'+curr[i]+'"></label>').join('')+'</div>';
 const link=document.createElement('a');
 link.href='#'+node.parentElement.id;
 link.setAttribute('aria-label',t('实验链接','Experiment link'));
 link.title=t('实验链接','Experiment link');
 link.innerHTML=svg('link',16);
 node.querySelector('.labtitle').append(link);
 const inputs=Array.from(node.querySelectorAll('input')),box=node.querySelector('.plots'),info=node.querySelector('.readout');
 const file=files.has(id)?id:[106,112].includes(id)?'eye':null;
 let payload,ready=!file;
 function refresh(){
    const vals=store[id]=inputs.map(inp=>{let v=+inp.value;inp.previousElementSibling.value=v;inp.style.setProperty('--pct',100*(v-inp.min)/(inp.max-inp.min)+'%');return v});
    if(!ready)return;
    info.textContent=draw(box,id,vals,payload,en)||'';node.dataset.ready='1'
 }
 function set(values){inputs.forEach((e,i)=>e.value=values[i]);refresh()}
 for(let el of inputs)el.oninput=refresh;
 node.querySelector('.reset').onclick=()=>set(initial);
 if(presets[id]){let row=document.createElement('div');row.className='presets';row.textContent=t('试一试','Try');for(let vals of presets[id]){let btn=document.createElement('button');btn.textContent=vals.join(' / ');btn.onclick=()=>set(vals);row.append(btn)}node.append(row)}
 if(file){info.textContent=t('读取实验数据…','Loading data…');data(file).then(d=>{payload=d;ready=true;refresh()}).catch(e=>{info.textContent=t('未能载入，请刷新重试','Unable to load, please refresh');console.error(e)})}
 refresh();let width=box.clientWidth;
 const observer=new ResizeObserver(()=>{if(box.clientWidth!==width){width=box.clientWidth;refresh()}});observer.observe(box);
 return ()=>observer.disconnect()
}
return {titles,mount};
})();
