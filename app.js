const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function highlight(){let current='home';for(let el of document.querySelectorAll('section[id]'))if(el.getBoundingClientRect().top<innerHeight*.42)current=el.id;nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))}
addEventListener('scroll',highlight,{passive:true});highlight();
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,points=[],base=document.createElement('canvas'),last=0;
function draw(){
let d=Math.min(devicePixelRatio,2);W=canvas.clientWidth;H=canvas.clientHeight;let mobile=innerWidth<=700;
base.width=canvas.width=W*d;base.height=canvas.height=H*d;
const c=base.getContext('2d');c.scale(d,d);ctx.scale(d,d);points=[];
let seed=955;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function fade(x){return mobile?1:Math.min(1,Math.max(0,(x-.31)*4))}
for(let i=0;i<650;i++){let x=rand(),y=rand();c.fillStyle='rgba(139,210,255,'+(rand()*.65*fade(x))+')';c.fillRect(x*W,y*H,rand()*1.7,1.3)}
function pt(x,z){
let u=mobile?.38+.64*x:x;
let peak=(a,b,s,t)=>Math.exp(-(((u-a)/s)**2+((z-b)/t)**2));
let y=.48+.69*z-.39*peak(.757,.29,.102,.21)-.23*peak(.95,.2,.09,.23)-.18*peak(.56,.48,.135,.22)-.28*peak(.916,.72,.15,.25)-.13*peak(.71,.92,.147,.22);
y+=.046*Math.sin(22*u+z*7)+.022*Math.sin(44*u-9*z)+.016*Math.cos(74*u+8*z);
return [x*W,H*(y-.084)]}
let cols=Math.round(W/(mobile?5:7)),rows=84,grid=[];
for(let j=0;j<=rows;j++){let z=j/rows,row=[];grid.push(row);
for(let i=0;i<=cols;i++){let x=i/cols;let p=pt(x,z);row.push(p)}
c.beginPath();row.forEach(p=>c.lineTo(...p));c.lineTo(W,H*1.4);c.lineTo(0,H*1.4);c.closePath();c.fillStyle='#061126';c.fill();
for(let i=1;i<=cols;i++){let x=i/cols,p=row[i],energy=Math.min(1,.25+.85*(1-p[1]/H)+.13*Math.sin(z*12+x*18));
c.strokeStyle='rgba(38,'+Math.round(114+119*energy)+',255,'+energy*.68+')';c.lineWidth=.72;c.beginPath();c.moveTo(...row[i-1]);c.lineTo(...p);c.stroke();
if(j){c.strokeStyle='rgba(36,148,255,'+energy*.39+')';c.beginPath();c.moveTo(...grid[j-1][i]);c.lineTo(...p);c.stroke()}
let r=rand();c.fillStyle='rgba(99,226,255,'+energy*(.46+.54*r)+')';let s=(.9+z*1.1)*r+.65;c.fillRect(p[0]-s/2,p[1]-s/2,s,s);
}}
if(!mobile){let mask=c.createLinearGradient(0,0,W,0);mask.addColorStop(0,'transparent');mask.addColorStop(.37,'transparent');mask.addColorStop(.59,'#000');c.globalCompositeOperation='destination-in';c.fillStyle=mask;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'}
let nodes=mobile?[[.17,.47],[.4,.29],[.61,.17],[.81,.42],[.935,.25]]:[[.49,.55],[.605,.39],[.686,.46],[.77,.18],[.86,.343],[.951,.23]];
nodes=nodes.map(([x,y])=>[x*W,y*H]);points=nodes;
for(let i=1;i<nodes.length;i++){let [x,y]=nodes[i-1],[a,b]=nodes[i];c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+a)/2,Math.min(y,b)-H*.08,a,b);c.strokeStyle='#74cbffa8';c.lineWidth=.9;c.stroke()}
render(0)}
function render(t){ctx.drawImage(base,0,0,W,H);points.forEach(([x,y],i)=>{let r=16+5*Math.sin(t*.002+i);let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#bcffff');g.addColorStop(.23,'#00bfffaa');g.addColorStop(1,'#028aff00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,2.8,0,7);ctx.fill()})}
function tick(t){if(!reduce.matches&&scrollY<H+90&&t-last>60){render(t);last=t}requestAnimationFrame(tick)}
new ResizeObserver(draw).observe(canvas);draw();requestAnimationFrame(tick);
addEventListener('load',()=>setTimeout(()=>{let n=performance.getEntriesByType('navigation')[0];for(let [id,v] of [['first',n?.responseStart],['total',n?.loadEventEnd]])document.getElementById(id).textContent=v?Math.round(v)+' ms':'Unavailable in this browser'},10));
