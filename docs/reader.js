'use strict';
const root=document.querySelector('#root'),head=document.querySelector('#head'),modal=document.querySelector('#modal');
const repo='https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds',notebook='20260121从向量到神经流形讲义.ipynb';
const colab='https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/'+encodeURIComponent(notebook);
const q=(s,n=document)=>n.querySelector(s),all=(s,n=document)=>Array.from(n.querySelectorAll(s));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let en=new URLSearchParams(location.search).get('lang')==='en',current=0,store={},cache=new Map(),disposers=[],epoch=0,catalog,params,heroState={yaw:-.52,tilt:.41,roll:89};
const t=(cn,eng)=>en?eng:cn,pad=n=>String(n).padStart(2,'0');
function data(name){
 if(!cache.has(name))cache.set(name,fetch('data/'+name+'.json').then(r=>{if(!r.ok)throw Error(r.status+' '+name);return r.json()}).catch(e=>{cache.delete(name);throw e}));
 return cache.get(name)
}
const paths={right:'M4 12h15m-6-6 6 6-6 6',left:'M20 12H5m6-6-6 6 6 6',menu:'M3 6h18M3 12h18M3 18h18',book:'M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14',lab:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0',ref:'M4 4h4v16H4zm8 0v16M15 5l4-1 3 15-4 1z',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0m-2 6 5 5',close:'M5 5l14 14M19 5 5 19',expand:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',down:'M5 9l7 7 7-7',play:'M6 4v16l13-8z',pause:'M8 5v14m8-14v14',reset:'M3 4v6h6M4 10a8 8 0 1 1 .8 6',external:'M10 5H4v15h15v-6M14 4h6v6M20 4 10 14',code:'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m2 5a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'};
const svg=(id,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[id]+'"/></svg>';
const git='<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7A11.6 11.6 0 0 0 8.33 23.3c.58.1.79-.25.79-.56v-2.17c-3.24.7-3.92-1.35-3.92-1.35-.53-1.35-1.3-1.7-1.3-1.7-1.06-.7.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.04 1.8 2.73 1.27 3.4.98.1-.77.4-1.27.74-1.57-2.58-.3-5.3-1.3-5.3-5.75 0-1.27.45-2.31 1.2-3.13-.12-.3-.52-1.48.12-3.09 0 0 .98-.32 3.19 1.19a11.2 11.2 0 0 1 5.8 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.61.24 2.79.12 3.09.74.82 1.2 1.86 1.2 3.13 0 4.47-2.72 5.45-5.31 5.74.42.36.8 1.06.8 2.15v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>';
const groups=[['向量与信号','Vectors & signals'],['从信号到流形','From signals to manifolds'],['神经群体与时间','Populations in time'],['状态估计与实作','Inference & real data']];
const short=[
['向量与空间','Vectors and space'],['矩阵与突触权重','Matrices and synapses'],['傅里叶分析与相位','Fourier analysis'],['瞬态与小波','Transients and wavelets'],
['稀疏编码','Sparse coding'],['主成分分析','Principal components'],['流形与内蕴维数','Intrinsic dimension'],['头朝向与环形流形','Head direction and rings'],
['群体动力学','Population dynamics'],['时间延迟嵌入','Delay embedding'],['神经编码','Neural encoding'],['神经解码','Neural decoding'],
['隐马尔可夫模型','Hidden Markov models'],['卡尔曼滤波','Kalman filtering'],['平滑与多模态信号','Smoothing and signals'],['真实神经数据实作','Working with recordings']];
function chapterLinks(j){
 return short.slice(j*4,j*4+4).map(([zh,eng],k)=>{let i=j*4+k+1;return '<a href="#ch'+i+'" '+(current===i?'aria-current="page"':'')+'><span>'+pad(i)+'</span>'+t(zh,eng)+svg('right',15)+'</a>'}).join('')
}
function header(){
 document.documentElement.lang=t('zh-CN','en');
 head.innerHTML='<div class="headbar"><a class="brand" href="#home"><img src="mark.svg" width="43" height="43" alt="">Neural Manifolds</a>'+
 '<nav><a href="#contents">'+t('讲义目录','Chapters')+'</a><a href="#labs">'+t('交互实验','Experiments')+'</a><a href="#refs">'+t('参考文献','References')+'</a></nav>'+
 '<div class="actions"><button data-action="search" class="icon" aria-label="'+t('搜索讲义','Search')+'">'+svg('search',20)+'</button><a href="'+repo+'" class="icon github" aria-label="GitHub" target="_blank" rel="noopener">'+git+'</a><div class="language"><button data-action="zh" aria-pressed="'+!en+'">中文</button><button data-action="en" aria-pressed="'+en+'">EN</button></div><button class="icon mobile" data-action="toc" aria-label="'+t('目录','Contents')+'">'+svg('menu')+'</button></div></div><i id="progress"></i>'
}
function footer(){return '<footer><span>Vincent B. Faust &nbsp; / &nbsp; Neural Manifolds</span><a href="'+repo+'" target="_blank" rel="noopener">GitHub '+svg('external',14)+'</a><a href="'+colab+'" target="_blank" rel="noopener">Colab '+svg('external',14)+'</a></footer>'}
const homeTitle=()=>t('从向量到神经流形','From Vectors to Neural Manifolds');
function home(){
 let last=1;
 try{let value=Number(localStorage.getItem('nm-last'));if(Number.isInteger(value)&&value>0&&value<=16)last=value}catch{}
 root.innerHTML='<section class="cover"><div class="hero"><div class="intro"><div class="eyebrow"><i></i>'+t('计算神经科学  /  交互式讲义','Computational neuroscience  /  Interactive course')+'</div><h1>'+t('从向量到<br><em>神经流形</em>','From Vectors to<br><em>Neural Manifolds</em>')+'</h1><p>'+t('同时记录了 100 个神经元，电脑里就多了 100 列数。这 100 个神经元<strong>共同</strong>在做什么呢？','Record 100 neurons and you get 100 columns of numbers. What are those neurons doing <strong>together</strong>?')+'</p><div class="ctas"><a class="primary" href="#ch'+last+'">'+(last>1?t('继续阅读 · ','Continue · ')+pad(last):t('开始阅读','Start reading'))+svg('right',19)+'</a><a class="outline" href="#labs">'+svg('lab')+t('交互实验','Experiments')+'</a></div></div>'+
 '<div class="model"><canvas tabindex="0" aria-label="'+t('拖动旋转曲面，方向键也可以旋转','Drag or use arrow keys to rotate the surface')+'"></canvas><div class="model-label"><b>FIG. 01</b><span>'+t('瑞士卷流形','Swiss roll')+'</span></div><div class="model-hint">'+t('拖动旋转','Drag to rotate')+'</div><div class="rollbar"><button class="icon" data-action="play"></button><label>'+t('卷曲程度','Roll')+'<input type="range" min="0" max="100" value="'+heroState.roll+'"></label><output></output><button data-action="restore" class="icon" aria-label="'+t('重置','Reset')+'">'+svg('reset')+'</button></div></div></div></section>'+
 '<section class="catalog wide" id="contents"><div class="secthead"><h2>'+t('讲义目录','Chapters')+'</h2><span>'+t('16 章　/　33 个交互实验','16 chapters　/　33 experiments')+'</span></div><div class="groups">'+groups.map((g,j)=>'<section><div class="groupHead"><b>0'+(j+1)+'</b><h3>'+g[+en]+'</h3>'+spark(j)+'</div>'+chapterLinks(j)+'</section>').join('')+'</div></section>'+
 '<section class="wide primarysource"><div>'+svg('code',24)+'<strong>'+t('原始讲义与实验代码','Original notebook and code')+'</strong></div><a href="'+colab+'" target="_blank" rel="noopener">Google Colab '+svg('external',15)+'</a><a href="'+repo+'#readme" target="_blank" rel="noopener">'+t('开场漫画与数据来源','Comics and recordings')+' '+svg('external',15)+'</a></section>'+footer();
 hero()
}
function spark(j){
 let data='';
 for(let i=0;i<3;i++){
 let d='';
 for(let k=0;k<121;k++){let f=k/120,z=6.283*f,xx=56*f+2,yy=21;
 if(!j)yy-=10*Math.sin(z*1.5+i*.66);
 if(j===1){xx=32+19*Math.cos(z)*Math.cos(i*.7)-8*Math.sin(z)*Math.sin(i*.7);yy=20+16*Math.cos(z)*Math.sin(i*.7)+7*Math.sin(z)*Math.cos(i*.7)}
 if(j===2){xx=29+25*Math.cos(z);yy=20+12*Math.sin(z*2+i*.54)}
 if(j===3)yy=32-20*f+Math.sin(z*3+i)*3+i*2;
 d+=(k?'L':'M')+xx.toFixed(2)+' '+yy.toFixed(2)}
 data+='<path d="'+d+'" opacity="'+(1-.26*i)+'"/>'}
 return '<svg width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true">'+data+'</svg>'
}
function hero(){
 let node=q('.model canvas'),g=node.getContext('2d'),slider=q('.rollbar input'),state=heroState,play=q('[data-action=play]'),drag=null,frame,last=0,s=0,auto=false;
 const {sin,cos,PI}=Math;
 function paint(){
  let w=node.clientWidth,h=node.clientHeight;if(w<50)return;
  let density=Math.min(2,devicePixelRatio||1);
  if(node.width!==Math.round(w*density)||node.height!==Math.round(h*density)){node.width=Math.round(w*density);node.height=Math.round(h*density)}
  g.setTransform(density,0,0,density,0,0);g.clearRect(0,0,w,h);
  let r=state.roll/100,co=cos(state.yaw),si=sin(state.yaw),up=sin(state.tilt),front=cos(state.tilt),n=118,m=29;
  function xyz(i,j){
    let u=i/n,v=j/m-.5,th=.75+u*PI*3.04*r,rad=.50+1.24*u;
    let x=(1-r)*(u-.5)*3.55+r*rad*cos(th),y=r*rad*sin(th)+(1-r)*.12*sin(u*PI*2),z=v*2.75;
    let a=x*co+z*si,b=z*co-x*si;
    return [a,y*front-b*up,y*up+b*front]
  }
  let table=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>xyz(i,j))),all=table.flat();
  let X=all.map(d=>d[0]),Y=all.map(d=>d[1]),l=Math.min(...X),rt=Math.max(...X),lo=Math.min(...Y),hi=Math.max(...Y);
  let scale=Math.min(w*.84/(rt-l),h*.79/(hi-lo)),cx=w*.5-scale*(l+rt)/2,cy=h*.485+scale*(lo+hi)/2;
  function project([a,b,z]){return [cx+a*scale,cy-b*scale,z]}
  function path(points,stroke,lw,fill){g.beginPath();points.forEach((p,i)=>{let [x,y]=project(p);i?g.lineTo(x,y):g.moveTo(x,y)});if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
  let cells=[];
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    let ps=[table[i][j],table[i+1][j],table[i+1][j+1],table[i][j+1]];
    cells.push([ps.reduce((acc,p)=>acc+p[2],0),ps,i,j])
  }
  cells.sort((a,b)=>a[0]-b[0]);g.lineJoin='round';
  for(let [z,ps,i,j] of cells){
    let u=i/n,v=j/m,light=.5+.5*cos(9.6*u*r-.4),hue=211-48*u;
    let lum=36+light*27+v*12+u*7;
    let col='hsl('+hue+' 52% '+lum+'%)';
    path(ps,'hsla('+hue+',60%,'+(lum-19)+'%,.67)',.65,col);
    if(i%3===0&&j%2===0){let [x,y]=project(ps[0]);g.fillStyle='rgba(251,255,244,.84)';g.beginPath();g.arc(x,y,w>420?1.06:.76,0,7);g.fill()}
    if(j===0||j===m-1){let k=j===0?0:3;path([ps[k],ps[k?2:1]],'#165066',1)}
  }
  // Highlight one trajectory with a white under-stroke and a moving sample.
  let track=Array.from({length:151},(_,i)=>xyz(n*(.68+.32*i/150),m*(.48+.29*sin(i/150*5.9-1.3))));
  path(track,'#fff9ee',4.7);path(track,'#e06432',2.6);
  let [mx,my]=project(track[Math.floor(75+66*sin(s))]);
  g.fillStyle='#db562d';g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.arc(mx,my,6,0,7);g.fill();g.stroke();
  slider.value=state.roll;slider.style.setProperty('--pct',state.roll+'%');q('.rollbar output').textContent=state.roll+'%'
 }
 const update=()=>{play.innerHTML=svg(auto?'pause':'play');play.setAttribute('aria-label',auto?t('暂停','Pause'):t('播放','Play'))};
 const stop=()=>{cancelAnimationFrame(frame);auto=false;update()};
 function tick(now){if(now-last>45){s+=.038;state.yaw+=.009;paint();last=now}frame=requestAnimationFrame(tick)}
 play.onclick=()=>{if(auto)stop();else{auto=true;update();frame=requestAnimationFrame(tick)}};
 slider.oninput=()=>{state.roll=+slider.value;paint()};
 q('[data-action=restore]').onclick=()=>{stop();Object.assign(state,{roll:89,yaw:-.52,tilt:.41});s=0;paint()};
 node.onpointerdown=e=>{stop();node.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,state.yaw,state.tilt]};
 node.onpointermove=e=>{if(!drag)return;state.yaw=drag[2]+(e.clientX-drag[0])*.009;state.tilt=Math.max(-1.38,Math.min(1.38,drag[3]+(e.clientY-drag[1])*.009));paint()};
 node.onpointerup=node.onpointercancel=()=>drag=null;
 node.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();state.yaw+=e.key==='ArrowRight'?.1:e.key==='ArrowLeft'?-.1:0;state.tilt+=e.key==='ArrowUp'?.1:e.key==='ArrowDown'?-.1:0;paint()}};
 let ob=new ResizeObserver(paint);ob.observe(node);update();paint();disposers.push(()=>{ob.disconnect();stop()})
}


const side=()=>groups.map((g,j)=>'<section><h4>'+g[+en]+'</h4>'+chapterLinks(j)+'</section>').join('');
function cell(item){
 const {i,code,imgs}=item;
 let h=item[t('zh','en')]||'';
 if(code){
   if(Labs.titles[i])h='<section class="lab" data-id="'+i+'"></section>';
   else for(let j=0;j<imgs;j++)h+='<button class="illustration" data-action="zoom" aria-label="'+t('放大图片','Enlarge figure')+'"><img width="'+item.sizes[t('zh','en')][j][0]+'" height="'+item.sizes[t('zh','en')][j][1]+'" alt="'+esc(short[current-1][+en])+' · '+i+'.'+(j+1)+'" src="fig/'+i+'-'+j+t('-zh','-en')+'.webp">'+svg('expand')+'</button>';
   const log=en?item.enlog:item.log;
   if(log)h+='<pre class="log">'+esc(log)+'</pre>';
   h+='<details class="source"><summary>'+svg('code',15)+t('查看 Python 代码','Python source')+svg('down',16)+'</summary><button class="copy" data-action="copy">'+t('复制','Copy')+'</button><pre><code>'+esc(code)+'</code></pre>'+(en&&!log&&item.log?'<pre class="log">'+esc(item.log)+'</pre>':'')+'</details>';
 }
 return h?'<div class="cell" id="ch'+current+'-'+i+'" data-cell="'+i+'">'+h+'</div>':''
}
function chapter(n,items){
 const next=(m,sel)=>'<a href="#ch'+m+'">'+svg(sel?'right':'left')+'<span><small>'+t(sel?'下一章':'上一章',sel?'Next':'Previous')+' · '+pad(m)+'</small>'+short[m-1][+en]+'</span></a>';
 root.innerHTML='<div class="reader"><aside><a href="#contents">'+svg('book')+t('讲义目录','Chapters')+'</a>'+side()+'</aside><article><div class="eyebrow"><i></i>'+t('第 '+pad(n)+' 章','Chapter '+pad(n))+'　/　'+groups[Math.floor((n-1)/4)][+en]+'</div><h1>'+esc(catalog.ch[n-1].title[+en])+'</h1>'+
 items.map(cell).join('')+'<div class="endlinks">'+(n>1?next(n-1,false):'<a href="#contents">'+svg('book')+t('目录','Chapters')+'</a>')+(n<16?next(n+1,true):'<a href="#refs">'+svg('ref')+t('参考文献','References')+'</a>')+'</div></article></div>'+footer();
 for(let el of all('.math,.equation',root))katex.render(el.textContent,el,{displayMode:el.classList.contains('equation'),throwOnError:false,strict:'ignore',trust:false});
 for(let el of all('.lab',root))disposers.push(Labs.mount(el,+el.dataset.id,en,params,data,store));
 let sidebar=q('aside'),here=q('aside [aria-current]');
 sidebar.scrollTop=Math.max(0,here.offsetTop-sidebar.offsetTop-sidebar.clientHeight*.42);
 try{localStorage.setItem('nm-last',n)}catch{}
}
function listing(labs){
 const title=labs?t('交互实验','Experiments'):t('参考文献与数据','References and datasets');
 root.innerHTML='<section class="listing wide"><div class="eyebrow"><i></i>'+homeTitle()+'</div><h1>'+title+'</h1>'+
 catalog.ch.map(({items},j)=>{
  const n=j+1;
  let links=labs?items.map(i=>'<a href="#ch'+n+'-'+i+'">'+svg('lab',17)+Labs.titles[i][+en]+svg('right',16)+'</a>'):catalog.refs.filter(r=>r[0]===n).map(([,i,zh,eng,url])=>'<div><a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">'+esc(t(zh,eng))+svg('external',15)+'</a><a href="#ch'+n+'-'+i+'">'+t('回到原文','In context')+svg('right',15)+'</a></div>');
  return links.length?'<section data-cell="'+n+'"><h3><a href="#ch'+n+'"><b>'+pad(n)+'</b>'+short[j][+en]+'</a></h3><div>'+links.join('')+'</div></section>':''
 }).join('')+'</section>'+footer();
 return title
}
function progress(){
 const p=q('#progress');if(p)p.style.width=(current?Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)):0)+'%'
}
function fail(e){
 console.error(e);root.innerHTML='<p class="wide">'+t('未能读取讲义，请刷新页面。','Unable to load the lecture. Please refresh.')+'</p>'
}
function position(){
 const el=all('[data-cell]').find(c=>c.getBoundingClientRect().bottom>98);
 return {id:el?.dataset.cell,y:el?.getBoundingClientRect().top,scroll:scrollY,details:all('[data-cell] details[open]').map(d=>d.closest('[data-cell]').dataset.cell)}
}
async function render(pos){
 const ver=++epoch,route=location.hash.slice(1),match=route.match(/^ch(\d+)(?:-(\d+))?$/);
 let n=match&&+match[1]>0&&+match[1]<=16?+match[1]:0;
 const items=n?await data('ch'+n):null;
 if(ver!==epoch)return;
 current=n;disposers.splice(0).forEach(f=>f());header();
 root.removeAttribute('data-ready');
 let title='';
 if(n){chapter(n,items);title=short[n-1][+en]}
 else if(route==='labs'||route==='refs')title=listing(route==='labs');
 else home();
 document.title=(title?title+' · ':'')+homeTitle();
 if(pos)for(let i of pos.details){let d=q('[data-cell="'+i+'"] details');if(d)d.open=true}
 await Promise.all([document.fonts.ready,
 ...all('.lab').map(el=>{let id=+el.dataset.id;return cache.get(''+id)||cache.get(id)||([106,112].includes(id)?cache.get('eye'):null)})]);
 if(ver!==epoch)return;
 const at=pos?.id&&q('[data-cell="'+pos.id+'"]');
 const dest=(match?.[2]||route==='contents')?document.getElementById(route):null;
 if(at&&pos.scroll>10)scrollBy(0,at.getBoundingClientRect().top-Math.max(pos.y,98-at.offsetHeight+1));
 else if(pos)scrollTo(0,pos.scroll);
 else if(dest)dest.scrollIntoView({block:'start'});
 else scrollTo(0,0);
 progress();root.dataset.ready=route||'home';
}
function popup(kind,body){
 modal.className=kind;
 modal.innerHTML='<button class="icon close" data-action="close" aria-label="'+t('关闭','Close')+'">'+svg('close',20)+'</button>'+body;
 modal.showModal()
}
function lookup(){
 popup('search','<label>'+svg('search')+'<input type="search" placeholder="'+t('查找章节、实验或文献','Find chapters, experiments or references')+'" aria-label="'+t('查找','Search')+'"></label><div class="results"></div>');
 let input=q('input',modal),results=q('.results',modal),list=[];
 catalog.ch.forEach((ch,j)=>{
   let n=j+1;
   list.push([n,'',short[j][+en],ch.title.concat(short[j]).join(' ')]);
   for(let i of ch.items)list.push([n,i,Labs.titles[i][+en],Labs.titles[i].slice(0,2).join(' ')]);
   for(let [,i,z,e,url] of catalog.refs.filter(r=>r[0]===n))list.push([n,i,t(z,e),[z,e,url].join(' ')])
 });
 function filter(){
  const term=input.value.trim().toLowerCase();
  results.innerHTML=list.filter(([n,i,l,s])=>term?s.toLowerCase().includes(term):!i).map(([n,i,l])=>'<a href="#ch'+n+(i?'-'+i:'')+'"><b>'+pad(n)+'</b>'+esc(l)+svg('right',16)+'</a>').join('')||'<p>'+t('没有匹配项。','No matches.')+'</p>'
 }
 input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')q('a',results)?.click()};filter();input.focus()
}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a'),btn=e.target.closest('[data-action]');
 if(a){if(modal.open)modal.close();if(a.hash&&a.hash===location.hash&&a.origin===location.origin){e.preventDefault();render().catch(fail)}return}
 if(e.target===modal){modal.close();return}
 if(!btn)return;
 let act=btn.dataset.action;
 if(act==='zh'||act==='en'){
   if(en===(act==='en'))return;
   const pos=position();en=act==='en';
   const url=new URL(location.href);url.searchParams.set('lang',act);
   history.replaceState(null,'',url);render(pos).catch(fail)
 }
 if(act==='search')lookup();
 if(act==='toc')popup('toc','<nav>'+q('nav',head).innerHTML+'</nav>'+side());
 if(act==='close')modal.close();
 if(act==='zoom')popup('zoom',q('img',btn).outerHTML);
 if(act==='copy'){
   let el=q('code',btn.parentElement);
   try{await navigator.clipboard.writeText(el.textContent);btn.textContent=t('已复制','Copied')}
   catch{let r=document.createRange();r.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r);btn.textContent=t('已选中','Selected')}
   setTimeout(()=>btn.textContent=t('复制','Copy'),1800)
 }
});
document.addEventListener('keydown',e=>{if(!modal.open&&e.key==='/'&&catalog){e.preventDefault();lookup()}});
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>{if(catalog)render().catch(fail)});
window.addEventListener('scroll',progress,{passive:true});
Promise.all([data('index'),data('controls')]).then(([a,b])=>{catalog=a;params=b;return render()}).catch(fail);
