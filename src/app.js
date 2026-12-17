import {model} from './model.js'
import {slides} from './story.js'
import refs from './refs.json'
import {scene} from './visual.js'
const $=id=>document.getElementById(id), pad=i=>String(i).padStart(2,'0')
const vendor=i=>i<=5||i===17?'Forescout':'Cisco'
const link=(i,full=false)=>'<a target="_blank" rel="noopener noreferrer" href="'+refs[i-1][1]+'">'+(full?'<small>'+vendor(i)+'</small>':'')+refs[i-1][0]+' ↗'+(full?'<span>'+refs[i-1][2]+'</span>':'')+'</a>'
slides.splice(6,0,['Interactive example','What changes when|a next hop disappears?','Select a scenario to compare the route count with the forwarding state. This example uses two Ethernet next hops.','simulation',[],[6,7],'Illustration only. The actual response depends on hardware programming and recovery time.'])
slides.splice(12,0,['Competing explanations','Could the outage|have come first?','An isolated ARP refresh is a weak explanation for prolonged disruption across several systems. The order of events matters.','reverse',[
['Enforcement first','A successful write precedes a matching port or neighbor change, then loss. The same sequence repeats on affected paths and stays absent on comparable healthy paths.'],
['Infrastructure first','A supervisor reset, uplink fault or controller event precedes the losses. Endpoints reconnect and trigger policy activity afterward. Failover itself can generate gratuitous ARP.'],
['Separate incidents','An AP reboots while a phone remains registered with a frozen display. If paths and timestamps differ, investigate these symptoms independently.']],[1,8,9,14],'Require a shared dependency and sufficient interruption time before attributing every symptom to one cause.'])
for(let i=0;i<3;i++)slides.push(['Source register   /   '+(i+1)+' of 3',['Forescout|switch controls','Cisco|forwarding and HA','Endpoint and|platform references'][i],'Open a reference to check its scope and compare it with the deployed version.','refs',[[1,2,3,4,5,17],[6,7,8,9,10,16],[11,12,13,14,15,18]][i],[],'Vendor documentation describes capabilities. The customer’s own logs must establish execution.'])
let index=0
const renderArt=scene($('art'))
const names={rack:'',reverse:'Which event occurred first?',fork:'Possible paths from a single write',arp:'IP-to-MAC mappings',trace:'Management activity',ecmp:'Two equal-cost paths',wifi:'AP to controller',sup:'Supervisor and uplinks',ha:'Active and standby',phone:'Shared access port',shield:'Infrastructure exclusions',timeline:'Incident sequence',toggle:'ARP cleanup pilot',decision:'Pilot outcomes',mesh:'Joint investigation'}
const sections=slides.map(([topic,title,lead,key,rows,sources,note],i)=>{
let s=document.createElement('section');s.className=key+' '+(['score','commands','refs','simulation'].includes(key)?'wide':'');s.id='slide'+i
let body=rows.map(r=>Array.isArray(r)?r:[r]).map(([tag,value,why],j)=>'<div class="row" style="--i:'+j+'">'+(key==='score'?'<b>'+tag+'</b><div class="meter">'+Array.from({length:5},(_,n)=>'<i class="'+(n<value?'on':'')+'"></i>').join('')+'</div><strong>'+value+'/5</strong><span>'+why+'</span>':key==='refs'?link(rows[j],true):'<b>'+tag+'</b>'+(key==='commands'?'<pre>'+value.replaceAll('<','&lt;')+'</pre>':'<span>'+value+'</span>'))+'</div>').join('')
s.innerHTML='<div class="content"><div class="topic">'+topic+'</div><h1>'+title.replace('|',' <span class="grad">')+'</span></h1><p>'+lead+'</p><div class="rows">'+body+'</div><aside>'+note+'</aside></div>'+(names[key]?'<div class="caption">'+names[key]+'</div>':'')+'<footer>'+sources.map(n=>link(n)).join('')+'</footer>'
$('book').append(s);if(key==='simulation')model(s);let b=document.createElement('button');b.innerHTML='<small>'+pad(i+1)+'</small>'+title.replace('|',' ');b.onclick=()=>{$('menu').close();go(i)};$('items').append(b);return s})
function go(n){index=Math.max(0,Math.min(slides.length-1,n));sections.forEach((s,i)=>{s.hidden=i!==index});sections[index].scrollTop=0;$('page').textContent=pad(index+1)+' / '+pad(slides.length);$('line').style.width=100*(index+1)/slides.length+'%';$('prev').disabled=!index;$('next').disabled=index===slides.length-1;renderArt(slides[index][3]);document.body.classList.toggle('cover',index===0);location.hash=String(index+1)}
$('prev').onclick=()=>go(index-1);$('next').onclick=()=>go(index+1);$('list').onclick=()=>$('menu').showModal();$('close').onclick=()=>$('menu').close()
$('screen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('screen').textContent='Use F11'}}
document.onfullscreenchange=()=>{$('screen').textContent=document.fullscreenElement?'Exit full screen':'Full screen'}
window.onhashchange=()=>{let n=Number(location.hash.slice(1))-1;if(Number.isInteger(n)&&n>=0&&n<slides.length&&n!==index)go(n)}
document.onkeydown=e=>{if($('menu').open)return;let k=e.key;if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End',' '].includes(k)){if(k===' '&&e.target.tagName==='BUTTON')return;e.preventDefault();go(k==='Home'?0:k==='End'?slides.length-1:index+(['ArrowRight','PageDown',' '].includes(k)?1:-1))}if(k==='f')$('screen').click();if(k==='m')$('list').click()}
let x,y;document.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};document.ontouchend=e=>{let d=e.changedTouches[0].clientX-x;if(!$('menu').open&&Math.abs(d)>75&&Math.abs(e.changedTouches[0].clientY-y)<50)go(index-Math.sign(d))}
go((Number(location.hash.slice(1))||1)-1)

