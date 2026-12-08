const byId=id=>document.getElementById(id);
const paths=[
[['GitHub Actions','The workflow builds a container image and authenticates to Google Cloud through Workload Identity Federation.'],['Artifact Registry','The registry stores the image for deployment to the cluster.'],['GKE Autopilot','The deployment starts two NGINX replicas. The workflow checks rollout status before it completes.'],['Horizontal Pod Autoscaler','The autoscaler watches average CPU utilization and adjusts capacity between two and five replicas.']],
[['Python collector','The collector generates CPU usage, memory usage, latency, request rate, and error rate samples.'],['Cloud Monitoring','The collector writes the samples as custom metrics so I can inspect changes over time.'],['Terraform alert policies','I defined warning and critical policies for error rates above 2% and 5%. Injecting high values lets me test both policies.'],['Email notification','The alerting policies route incidents to an email channel so the on-call engineer can investigate.']]
];
paths.forEach((steps,i)=>{
 const box=byId('flow'+i), info=document.createElement('p');info.setAttribute('aria-live','polite');
 steps.forEach(([name,description],j)=>{
 let btn=document.createElement('button');btn.textContent=name;btn.setAttribute('aria-pressed','false');
 btn.onclick=()=>{box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));info.textContent=description};
 box.append(btn);if(!j)btn.click()
 });box.append(info)
});
const check=byId('probe'),historyBox=byId('history');
let checks=[],busy=false;
try{checks=JSON.parse(sessionStorage.getItem('sreChecks')||'[]').slice(-60)}catch{}
function display(){
 const latest=checks.at(-1);if(!latest)return;
 byId('success').textContent=checks.filter(c=>c.ok).length+' / '+checks.length;
 byId('latency').textContent=latest.ms+' ms';
 byId('note').textContent=latest.status+' · '+new Date(latest.time).toLocaleTimeString();
 historyBox.replaceChildren();
 for(let sample of checks){let el=document.createElement('span');el.className=sample.ok?'good':'bad';el.title=new Date(sample.time).toLocaleTimeString()+' · '+sample.status+' · '+sample.ms+' ms';el.setAttribute('aria-label',el.title);el.setAttribute('role','img');historyBox.append(el)}
}
async function probe(){
 if(location.protocol==='file:'){byId('note').textContent='Homepage checks run on the hosted website. The calculator works offline.';check.disabled=true;return} if(busy||document.hidden)return;check.disabled=busy=true;check.textContent='Checking…';
 const start=performance.now(),ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),10000);let ok=false,status;
 try{const response=await fetch('/',{cache:'no-store',signal:ctrl.signal});
 const html=await response.text();ok=response.ok&&html.includes('id="projects"')&&html.includes('Sujan Bhattarai');
 status=ok?'Homepage verified · HTTP '+response.status:response.ok?'Unexpected page returned':'HTTP '+response.status
 }catch(e){status=ctrl.signal.aborted?'Request timed out':'Connection failed'}
 clearTimeout(timeout);checks.push({ok,status,time:Date.now(),ms:Math.round(performance.now()-start)});checks=checks.slice(-60);
 try{sessionStorage.setItem('sreChecks',JSON.stringify(checks))}catch{}
 check.disabled=busy=false;check.textContent='Check now';display()
}
check.onclick=probe;display();addEventListener('load',probe);setInterval(probe,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(checks.at(-1)?.time||0)>60000)probe()});
const target=byId('target'),mins=byId('mins'),fill=byId('fill');
for(const opt of target.options){opt.value=opt.textContent;opt.textContent+='%'}
function calc(){
 let used=mins.valueAsNumber,budget=Number((43200*(1-target.value/100)).toFixed(4));
 if(!Number.isFinite(used)||used<0||used>43200){fill.style.width='0';byId('result').textContent='Enter a value between 0 and 43,200 minutes.';return}
 fill.style.width=Math.min(100,used/budget*100)+'%';fill.style.background=used>budget?'#ff937c':'var(--c)';
 const fmt=n=>Number(n.toFixed(3));
 byId('result').textContent='Allowed downtime is '+budget+' minutes. '+(used>budget?'Over budget by '+fmt(used-budget)+' minutes.':fmt(budget-used)+' minutes remaining.')+' Modeled availability is '+(100-used/432).toFixed(4)+'%.'
}
target.onchange=mins.oninput=calc;calc()
