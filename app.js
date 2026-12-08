const nav=document.querySelector('nav'),menu=document.querySelector('#menu');
function toggle(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...nav.querySelectorAll('a')];
function highlight(){let here=links[0];for(let link of links)if(document.querySelector(link.hash).getBoundingClientRect().top<=innerHeight*.36)here=link;links.forEach(link=>link.classList.toggle('active',link===here))}
addEventListener('scroll',highlight,{passive:true});highlight();
const tabs=[...document.querySelectorAll('.switch button')],projects=[...document.querySelectorAll('article')];
function selectProject(i){tabs.forEach((tab,j)=>{tab.setAttribute('aria-pressed',j===i);projects[j].hidden=i!==j})}
tabs.forEach((tab,i)=>tab.onclick=()=>selectProject(i));selectProject(0);
addEventListener('load',()=>setTimeout(()=>{const timing=performance.getEntriesByType('navigation')[0];for(const [id,value] of [['first',timing?.responseStart],['total',timing?.loadEventEnd]])document.getElementById(id).textContent=value?Math.round(value)+' ms':'Unavailable'},15));

const waveLayer=document.querySelector('.waves');
for(let i=0;i<36;i++){
 const line=document.createElementNS('http://www.w3.org/2000/svg','path');
 line.setAttribute('d',   'M-20 '+(42+5*i)+' C 232 '+(55-3*i)+' 312 '+(370+2*i)+' 720 '+(274+2*i)+' S 1120 '+(10+7*i)+' 1460 '+(105+5*i));
 line.setAttribute('fill','none');
 line.setAttribute('stroke','#7954dc');
 line.setAttribute('stroke-opacity',String(.12+i*.006));
 line.setAttribute('stroke-width','1.1');
 waveLayer.append(line);
}
