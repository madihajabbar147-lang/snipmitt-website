{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;

/* ---- repeated content ---- */
const kinds=['ASMR','Product reviews','Cooking','Unboxing','Crafts','Nails and beauty','Packing orders','Gift wrapping'];
$('#run').innerHTML=[...kinds,...kinds,...kinds,...kinds].map(k=>`<span>${k}</span>`).join('');
const F=[['Follows your hands','Keeps the doing, drops the waiting.','M6 6a3 3 0 1 0 .01 0M6 18a3 3 0 1 0 .01 0M8.2 8 20 18M8.2 16 20 6'],['Best moment first','Opens on the good part so people stay.','m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.700 19.400l1.200-6L3.400 9.300l6-.7z'],['Voice stays whole','Talking? It won’t cut you off mid-word.','M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3'],['What I cut','See every part it took out.','M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 .01 0'],['Captions','Type your lines. The timing is done.','M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M7 11h4M14 11h3M7 15h7'],['A whole pile of clips','Up to 10 in one go, each its own video.','M12 3 3 8l9 5 9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5'],['Film with a script','Your lines scroll while you record.','M4 7h3l2-2h6l2 2h3v12H4zM12 9.500a3.500 3.500 0 1 0 .01 0'],['Full quality','Saves up to 4K with nothing stamped on it.','M12 3v12M7 10l5 5 5-5M4 20h16']];
$('#fe').innerHTML=F.map(([h,p,d],i)=>`<li class="glass rv" data-tilt style="--d:${i%4*.07}s"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></span><h3>${h}</h3><p>${p}</p></li>`).join('');
const R=[['watch','Unboxing'],['berry','Baking'],['latte','Coffee'],['caramel','ASMR pours'],['rings','Jewelry'],['sauce','Pizza night']];
$('#reel').innerHTML=R.map(([v,n],i)=>`<figure data-tilt class="rv" style="--d:${i*.07}s"><div class="vid"><video src="v/${v}.mp4" poster="i/${v}.jpg" muted loop playsinline></video><figcaption class="r">${n}</figcaption></div></figure>`).join('');

/* ---- pricing ---- */
const P=[['Creator','100 cuts a month',19.99,119.99],['Studio','300 cuts a month',39.99,239.99],['Lifetime','100 cuts every month',299.99,299.99,1]];let yr=0,pk=0;
const per=p=>p[4]?'one time':yr?'a year':'a month';
const plan=()=>{$('#pl').innerHTML=P.map((p,i)=>`<label class="glass"><input type="radio" name="plan" id="plan${i}" ${i===pk?'checked':''}><div><b>${p[0]}</b><small>${p[1]}</small></div><strong>$${p[yr?3:2]}<small>${per(p)}</small></strong></label>`).join('');words()};
const words=()=>{const p=P[pk];$('#pn').textContent=p[0]+' includes';$('#pt').textContent=`Free first. Then $${p[yr?3:2]} ${per(p)} if you choose ${p[0]}. ${p[4]?'Pay one time, nothing renews.':'Cancel any time.'}`};
$('#pl').addEventListener('change',e=>{pk=+e.target.id.slice(4);words()});$$('#seg button').forEach((b,i)=>b.onclick=()=>{yr=i;$$('#seg button').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));plan()});plan();

/* ---- things appear as you reach them; videos only play on screen ---- */
if('IntersectionObserver'in window){
 const seen=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');seen.unobserve(e.target);if(e.target.matches('.t'))count()}}),{threshold:.12});$$('.rv').forEach(e=>seen.observe(e));
 const playing=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'120px'});window.watchVideo=v=>playing.observe(v);$$('video').forEach(watchVideo);
 const links=$$('.links a'),at=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('at',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});$$('section[id]').forEach(s=>at.observe(s));
}else{$$('.rv').forEach(e=>e.classList.add('on'));window.watchVideo=()=>{}}
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function count(){if(calm)return;const t0=performance.now(),f=t=>{const u=cl((t-t0)/1500),e=1-(1-u)**3;$('#c1').textContent=mmss(59*e);$('#c2').textContent=mmss(59-32*e);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---- captions on the finished video ---- */
const W=['what I made today','pizza first','spread the sauce','so cheesy','grab a slice','strawberry cookies','add the sprinkles','caramel on top','then a latte','look at that'],af=$('#af'),cap=$('#cap');let cw=-1;

/* ---- pointer ---- */
const M={x:innerWidth/2,y:innerHeight*.4,on:0};window.ptr=M;
addEventListener('pointermove',e=>{M.x=e.clientX;M.y=e.clientY;M.on=performance.now()},{passive:true});addEventListener('pointerdown',e=>{M.x=e.clientX;M.y=e.clientY;M.on=performance.now()},{passive:true});
if(matchMedia('(hover:hover)').matches&&!calm)document.addEventListener('pointermove',e=>{$$('[data-tilt],.num,.two figure').forEach(t=>{const r=t.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const inn=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;if(t.classList.contains('on'))t.style.transition='transform .25s ease-out';t.style.transform=inn?`rotateY(${((e.clientX-r.left)/r.width-.5)*16}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg) translateZ(14px)`:''})},{passive:true});

/* ---- the character: a real 30-a-second animation. The video holds colour on top and the cut-out shape below ---- */
const pv=document.createElement('video');Object.assign(pv,{src:'v/pal.mp4',muted:true,loop:true,playsInline:true,preload:'auto'});pv.setAttribute('playsinline','');const go=()=>{if(!calm)pv.play().catch(()=>{})};go();addEventListener('pointerdown',go,{passive:true});
const still=new Image();still.src='i/pal.webp';
function painter(c){const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!g)return null;const sh=(t,x)=>{const o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float y=clamp(v.y,.004,.996);vec3 c=texture2D(t,vec2(v.x,y*.5)).rgb;float a=clamp((texture2D(t,vec2(v.x,.5+y*.5)).r-.03)/.94,0.,1.);gl_FragColor=vec4(c*a,a);}'));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
 return()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,pv);g.drawArrays(g.TRIANGLES,0,3)}}
const pals=[['#pal',7],['#star',10]].map(([q,l])=>{const c=$(q);return{c,draw:painter(c),l,x:0,y:0,at:-1}});
pals.forEach(p=>{p.c.style.background='url(i/pal.webp) center/contain no-repeat';p.c.addEventListener('click',()=>{pv.currentTime=0;go()})}); // tap and he waves again
function pal(p,t,dt){const r=p.c.getBoundingClientRect();if(r.bottom<-60||r.top>innerHeight+60)return;
 if(p.draw&&pv.readyState>=2&&pv.currentTime!==p.at){p.at=pv.currentTime;p.draw();if(!p.ok){p.ok=1;p.c.style.background='none'}}
 if(calm)return;const idle=performance.now()-M.on>3500,tx=idle?0:cl((M.x-(r.left+r.width/2))/(innerWidth*.45),-1,1),ty=idle?0:cl((M.y-(r.top+r.height/2))/(innerHeight*.6),-1,1),k=1-Math.exp(-dt*3.2);p.x+=(tx-p.x)*k;p.y+=(ty-p.y)*k;
 p.c.style.transform=`translate3d(${p.x*p.l}px,${p.y*p.l*.4}px,0) rotate(${p.x*2.6}deg)`}

/* ---- the crowd ---- */
const crew=$('#crew');let folk=[];
function seat(){const n=innerWidth<640?4:innerWidth<1000?6:8,big=innerWidth<640?170:255;folk=[];crew.innerHTML='';for(const [row,cnt,s,b,y] of [[0,n+1,big*.82,.8,96],[1,n,big,.95,34]])for(let i=0;i<cnt;i++){const e=document.createElement('i');const ch=(i*3+row)%4===1;e.style.cssText=`--s:${s}px;--b:${b};left:${(i+.5)/cnt*100}%;background-image:url(i/${ch?'ch':'sw'}.webp)`;crew.append(e);folk.push({e,row,y,ph:i*1.7+row,ch:(i*3+row)%4===1,x:(i+.5)/cnt,a:0})}}seat();
/* ---- clips fly out of the timeline into the sentence ---- */
const flow=$('#flow'),tiles=$$('#tl b').map((from,i)=>{const c=from.dataset.c,t=document.createElement('div');t.className='tile';t.innerHTML=`<video src="v/${c}.mp4" poster="i/${c}.jpg" muted loop playsinline></video>`;flow.append(t);watchVideo($('video',t));return{t,from,to:$(`.sen b[data-c=${c}]`),i:['sauce','watch','berry','caramel','latte'].indexOf(c),c}});
const track=$('.trk');function measure(){const b=flow.getBoundingClientRect(),q=(e,k)=>{const r=e.getBoundingClientRect();return[r.left-b.left,r.top-b.top,r.width]};tiles.forEach(o=>{o.a=q(o.from);o.b=q(o.to)});o0=[$('#tl').offsetWidth]}let o0;
function flight(t){const b=flow.getBoundingClientRect();if(b.bottom<-100||b.top>innerHeight+100)return;const p=cl((innerHeight*.62-b.top)/(b.height*.62));
 const hd=(t*.13)%1,tl=$('#tl').offsetWidth,pad=innerWidth<641?40:64;$('#head').style.transform=`translateX(${hd*(tl-pad-24)}px)`;
 for(const o of tiles){const u=cl((p-.3-o.i*.075)/.36),e=u*u*(3-2*u),s=mix(1,o.b[2]/o.a[2],e),x=mix(o.a[0],o.b[0],e)+Math.sin(e*Math.PI)*(o.i%2?70:-70)*(innerWidth<641?.4:1),y=mix(o.a[1],o.b[1],e),near=1-e,bump=Math.max(0,1-Math.abs((o.a[0]-o0x())/tl-hd-.02)*14)*near;
  o.t.style.transform=`translate(${x}px,${y-bump*12+Math.sin(t*1.6+o.i)*3*near}px) scale(${s*(1+bump*.08)}) rotate(${Math.sin(e*Math.PI)*(o.i%2?22:-22)}deg)`}}
const o0x=()=>($('#tl').getBoundingClientRect().left-flow.getBoundingClientRect().left+20);
addEventListener('resize',()=>{measure();seat()});addEventListener('load',measure);document.fonts?.ready.then(measure);measure();

/* ---- one loop runs it all ---- */
const ph=$('#ph'),show=$('#show');let rx=6,ry=-14,l=performance.now();
function loop(n){const dt=Math.min(.05,(n-l)/1000),t=n/1000;l=n;
 const idle=n-M.on>3500,r=ph.parentNode.getBoundingClientRect();
 if(r.bottom>0&&!calm){const wx=idle?-12+Math.sin(t*.8)*9:cl((M.x-innerWidth/2)/innerWidth*46,-24,24)-5,wy=idle?5+Math.sin(t*.6)*3:cl((innerHeight/2-M.y)/innerHeight*18,-9,9)+4,k=1-Math.exp(-dt*5);ry+=(wx-ry)*k;rx+=(wy-rx)*k;ph.style.setProperty('--rx',rx+'deg');ph.style.setProperty('--ry',ry+'deg')}
 pals.forEach(p=>pal(p,t,dt));if(!calm||n<1500)flight(t);
 const s=show.getBoundingClientRect();if(s.top<innerHeight&&s.bottom>0){const mx=idle?Math.sin(t*.5)*.6:(M.x/innerWidth-.5)*2,rise=cl((innerHeight-s.top)/(s.height*.8));for(const f of folk){f.a+=((mx-(f.x-.5)*1.6)-f.a)*.06;const fr=calm?0:Math.floor((t*(f.ch?30:15)*(.92+f.x*.16)+f.ph*11))%48,j=f.ch&&!calm?(1-Math.cos(t*6.28*1.25*(.92+f.x*.16)*2))*4:0;if(fr!==f.fr){f.fr=fr;f.e.style.backgroundPosition=`${fr%8/7*100}% ${(fr>>3)/5*100}%`}f.e.style.transform=`translate(${-mx*(f.row?26:12)}px,${(1-rise)*(f.row?190:110)-f.y-j}px) rotate(0)`}}
 if(af.duration){const i=Math.floor(af.currentTime/af.duration*W.length)%W.length;if(i!==cw){cw=i;cap.textContent=W[i];cap.classList.remove('pop');void cap.offsetWidth;cap.classList.add('pop')}}
 const bv=$('.two video');if(bv.duration)$('#bt').textContent=mmss(bv.currentTime/bv.duration*59);
 requestAnimationFrame(loop)}requestAnimationFrame(loop);
}
