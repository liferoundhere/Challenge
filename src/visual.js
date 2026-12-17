import * as T from 'three'
const circle=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0'
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
const bank=(x,y,w=300)=>box(x,y,w,55)+Array.from({length:10},(_,i)=>box(x+14+i*23,y+18,14,17)).join('')+circle(x+w-25,y+26,5)
const dots=(a,r=13)=>a.map(([x,y])=>circle(x,y,r)).join('')
const rack=Array.from({length:4},(_,i)=>bank(50,103+i*63)+ 'M50 '+(103+i*63)+'l45 -30h300l-45 30m45 -30v55l-45 30').join('')
const shapes={
reverse:[circle(200,200,132)+'M200 90V200L286 239','M46 130L61 47L132 105M61 47L108 97','M313 291L372 240M372 240L361 310'],
rack:[rack,'M50 103L95 73H395L350 103 M50 166L350 166 M50 229H350 M50 292H350','M60 133C-10 184 118 225 35 335 M85 196C-5 260 115 320 60 375 M105 260Q25 365 174 383'],
fork:['M200 105V160M77 215V160H323V215 M200 160V215'+dots([[200,72],[77,248],[200,248],[323,248]],32),'M77 281V325H323V281M200 281V325',circle(200,72,18)],
arp:[box(50,81,300,240)+'M50 141H350M50 201H350M50 261H350M170 81V321','M72 111H144M72 171H144M72 231H144M72 291H144 M195 111H320M195 171H320M195 291H320','M195 231H320M230 212L275 249M275 212L230 249'],
trace:['M20 210H81L109 123L145 315L185 64L218 235L243 171L267 210H380',circle(200,200,151),circle(200,200,127)],
ecmp:[dots([[55,200],[345,200],[200,95],[200,305]],28)+'M77 182L176 110M224 110L323 182 M77 218L176 290M224 290L323 218','M77 182L176 110 M224 110L323 182','M77 218L176 290 M184 289L216 321 M216 289L184 321'],
wifi:['M30 148Q200 -12 370 148M70 190Q200 70 330 190M110 232Q200 153 290 232',circle(200,278,22)+box(106,334,188,25),'M200 301V334'],
sup:[box(42,56,316,290)+[85,143,201,259].map(y=>bank(50,y)).join(''),'M60 128H335 M60 244H335','M60 187H335'],
ha:[box(30,108,130,180)+box(240,108,130,180)+'M160 152H240 M160 240H240 M95 288V335H305V288',circle(95,196,34)+circle(305,196,34),'M183 226L215 255 M215 226L183 255'],
phone:[box(114,65,210,270)+box(154,89,146,80)+dots(Array.from({length:12},(_,i)=>[186+i%3*40,199+Math.floor(i/3)*34]),8),'M71 66Q35 176 71 328Q107 344 136 315L126 254L99 249Q85 200 101 143L127 132L135 73Q100 58 71 66Z','M140 352Q96 390 91 330'],
shield:['M200 45Q280 97 340 102Q345 286 200 359Q55 286 60 102Q120 97 200 45Z','M120 204L178 254L279 145',''],
timeline:['M30 196H370'+dots([[60,196],[200,196],[340,196]],24),'M60 172V100H146M340 220V292H250','M200 172V58 M200 220V342'],
toggle:['M120 120H280A80 80 0 0 1 280 280H120A80 80 0 0 1 120 120Z',circle(120,200,62),'M248 172L304 228M304 172L248 228'],
decision:['M200 44L310 154L200 264L90 154Z M90 154H44V310H110 M310 154H356V310H290','M145 303L169 329L215 275','M240 289L280 329 M280 289L240 329'],
mesh:[circle(200,200,130)+dots([[200,70],[200,330],[70,200],[330,200]],32)+'M200 102V298M102 200H298',circle(200,200,54)+'M91 177L177 91 M223 91L309 177 M309 223L223 309 M177 309L91 223','']}
export function scene(el){
const N=10500,A=new Float32Array(N*3),B=A.slice(),C=A.slice(),D=A.slice(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let renderer,cam,cloud,geom,stage,ctx
const canvas=document.createElement('canvas');el.append(canvas)
let gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
if(gl){
renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setSize(920,920,false)
cam=new T.PerspectiveCamera(43,1,1,1600);cam.position.z=565
stage=new T.Scene;geom=new T.BufferGeometry
geom.setAttribute('position',new T.BufferAttribute(A,3));geom.setAttribute('color',new T.BufferAttribute(C,3))
cloud=new T.Points(geom,new T.PointsMaterial({size:2.35,vertexColors:true,transparent:true,opacity:.78,blending:T.AdditiveBlending,depthWrite:false}));cloud.frustumCulled=false;stage.add(cloud)
}else{canvas.width=canvas.height=800;ctx=canvas.getContext('2d')}
let active=false,start=0,prev=0,anim=0,name
function frame(t){
if(!active)return
if(!reduced&&t-prev<30){anim=requestAnimationFrame(frame);return}prev=t
let k=reduced?1:Math.min(1,(t-start)/950)
for(let i=0;i<A.length;i++){A[i]+=(B[i]-A[i])*(k===1?1:.135);C[i]+=(D[i]-C[i])*(k===1?1:.16)}
if(gl){geom.attributes.position.needsUpdate=geom.attributes.color.needsUpdate=true
cloud.rotation.y=reduced?0:.155*Math.sin(t*.0006);cloud.rotation.x=name==='rack'?-.095:0;renderer.render(stage,cam)}
else{ctx.clearRect(0,0,800,800);ctx.globalAlpha=.76
for(let i=0;i<A.length;i+=3){ctx.fillStyle=C[i]>.5?'#ffb841':C[i+2]<.4?'#98e978':'#31ceff';ctx.fillRect(400+2*A[i],400-2*A[i+1],2,2)}}
if(!reduced&&(gl||k<1))anim=requestAnimationFrame(frame)}
return key=>{name=key;cancelAnimationFrame(anim);active=!!shapes[key];el.hidden=!active;if(!active)return
let paths=shapes[key].map(d=>{let path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);let len=path.getTotalLength();return Array.from({length:len?Math.min(2700,Math.ceil(len*1.6)):0},(_,i)=>path.getPointAtLength(i*len/Math.min(2700,Math.ceil(len*1.6))))})
for(let i=0;i<N;i++){
let m=i<N*.73?0:i<N*.91?1:2;if(!paths[m].length)m=0
let p=paths[m][Math.floor(paths[m].length*Math.random())],j=i*3,spread=Math.random()<.92?2.3:17
B[j]=(p.x-200)*(key==='rack'?.87:1)+(Math.random()-.5)*spread;B[j+1]=200-p.y+(Math.random()-.5)*spread;B[j+2]=(Math.random()-.5)*14+(key==='rack'?(p.x-200)*.34:0)
D[j]=[.01,.22,1][m];D[j+1]=[.5,.95,.52][m];D[j+2]=[1,.24,.03][m]
if(!start){A[j]=Math.random()*470-235;A[j+1]=Math.random()*470-235}}
start=performance.now();frame(start+1)}
}

