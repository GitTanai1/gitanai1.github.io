const projects=[
 ['Claim Evidence Auditor','claim','Evidence',0x984a65],
 ['Context Compression Bench','context','Context',0x586b69],
 ['LedgerFold','ledger','Accounting',0xa35f4c],
 ['BenchForm AI','benchform','Assessment',0x77566c],
 ['EduMind','edumind','Learning',0x875b3c],
 ['SmartHelp','smart','Support',0x52716b]
];
const stage=document.querySelector('#atlas-stage');
const list=document.querySelector('#atlas-nodes');
const count=document.querySelector('#atlas-count');
const name=document.querySelector('#atlas-name');
const read=document.querySelector('#atlas-read');
const mode=document.querySelector('#atlas-mode');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const n2=i=>String(i+1).padStart(2,'0');
const fallback=[[50,25],[69,35],[69,57],[50,71],[31,57],[31,35]];
let active=0, renderSelection=()=>{};
const buttons=projects.map(([title],i)=>{
 const button=document.createElement('button');button.type='button';button.className='atlas-node';
 button.textContent=n2(i);button.title=title;button.setAttribute('aria-label',title);
 button.addEventListener('click',()=>select(i));list.append(button);
 return button;
});
function staticPositions(){
 buttons.forEach((b,i)=>{b.style.left=fallback[i][0]+'%';b.style.top=fallback[i][1]+'%';});
}
function select(i){
 active=(i+projects.length)%projects.length;
 const [title,id,tag]=projects[active];
 name.textContent=title;count.textContent=n2(active)+' / 06 · '+tag.toUpperCase();read.hash='study-'+id;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
 renderSelection();
}
document.querySelector('#atlas-prev').addEventListener('click',()=>select(active-1));
document.querySelector('#atlas-next').addEventListener('click',()=>select(active+1));
stage.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));buttons[active].focus();
 }
});
staticPositions();select(0);mode.textContent='PROJECT MAP';
async function initialize(){
 if(!window.WebGL2RenderingContext)return;
 const T=await import('./three.module.min.js');
 const container=document.querySelector('#atlas-canvas');
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
 renderer.setClearColor(0x000000,0);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 container.append(renderer.domElement);
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(33,1,.1,100);
 const shape=new T.Group();scene.add(shape);
 scene.add(new T.HemisphereLight(0xfff6eb,0x82445d,2.35));
 const key=new T.DirectionalLight(0xffdfbc,3.15);
 key.position.set(-3,9,6);key.castShadow=true;
 key.shadow.mapSize.set(768,768);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6});
 key.shadow.normalBias=.022;scene.add(key);
 const fill=new T.DirectionalLight(0xffd0d8,.95);fill.position.set(5,3,-6);scene.add(fill);
 const mat=(color,roughness=.64)=>new T.MeshStandardMaterial({color,roughness});
 function mesh(geometry,material,x,y,z,group=shape){
  const o=new T.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;
 }
 const ring=(r,thickness,color,y,x=0,z=0)=>{
  const o=mesh(new T.TorusGeometry(r,thickness,8,96),mat(color),x,y,z);o.rotation.x=-Math.PI/2;return o;
 };
 const ivory=mat(0xfcdfc5), edge=mat(0xa35f70), brass=mat(0xc08864), stone=mat(0xf3c9b6);
 mesh(new T.CylinderGeometry(4.58,4.48,.28,80),edge,0,-.37,0);
 mesh(new T.CylinderGeometry(4.6,4.58,.17,80),brass,0,-.17,0);
 mesh(new T.CylinderGeometry(4.55,4.60,.15,80),ivory,0,-.068,0);
 ring(4.22,.014,0xb97782,.015);ring(3.88,.012,0xc6918f,.017);ring(2.82,.022,0xbd8290,.018);
 const floor=new T.Mesh(new T.PlaneGeometry(45,45),new T.ShadowMaterial({opacity:.19}));floor.rotation.x=-Math.PI/2;floor.position.y=-.52;floor.receiveShadow=true;scene.add(floor);
 for(let i=0;i<84;i++){
  const a=i*Math.PI/42,r=4.10;
  const m=mesh(new T.BoxGeometry(i%7===0?.027:.013,.013,i%7===0?.14:.065),brass,Math.sin(a)*r,.022,Math.cos(a)*r);
  m.rotation.y=a;
 }
 for(let i=0;i<6;i++){
  const a=(i+.5)*Math.PI/3;
  for(let j=0;j<5;j++) {
   const r=1.53+j*.43;
   mesh(new T.SphereGeometry(.022+(j%2)*.014,8,6),brass,Math.sin(a)*r,.03,Math.cos(a)*r);
  }
 }
 const heart=mesh(new T.IcosahedronGeometry(.75,0),mat(0x93415d,.41),0,.99,0);
 for(const a of [0,.45,-.45]){
  const t=mesh(new T.TorusGeometry(1.13,.022,8,96),brass,0,.95,0);
  t.rotation.set(Math.PI/2+a,.25,.22+a);
 }
 mesh(new T.CylinderGeometry(1.13,1.23,.19,48),edge,0,.10,0);
 mesh(new T.CylinderGeometry(.89,.98,.19,48),stone,0,.27,0);
 const anchors=[],halos=[],pieces=[];
 projects.forEach(([, , ,color],i)=>{
  const a=i*Math.PI/3+.19,x=Math.sin(a)*3.11,z=Math.cos(a)*3.11;
  const m=mat(color), h=[.86,.72,.65,.82,.94,.73][i];
  mesh(new T.CylinderGeometry(.65,.73,.16,6),stone,x,.084,z);
  mesh(new T.CylinderGeometry(.54,.62,.135,6),m,x,.23,z);
  if(i===0){
   for(let j=0;j<4;j++){const e=mesh(new T.BoxGeometry(.54,.12,.54),j%2?ivory:m,x,.42+j*.18,z);e.rotation.y=j*.18;}
  }else if(i===1){
   for(let j=0;j<3;j++){const e=mesh(new T.TorusGeometry(.49-j*.12,.065,10,44),j===1?ivory:m,x,.65+j*.13,z);e.rotation.x=Math.PI/2+.26*j;}
  }else if(i===2){
   for(let j=0;j<3;j++){mesh(new T.CylinderGeometry(.42,.42,.11,28),m,x,.44+j*.16,z);mesh(new T.CylinderGeometry(.401,.401,.015,28),ivory,x,.50+j*.16,z);}
  }else if(i===3){
   for(let j=0;j<5;j++){const d=(j%2)*.14;mesh(new T.BoxGeometry(.113,.24+j*.12,.24),j%2?brass:m,x-.31+j*.155,.43+j*.06,z+d);}
  }else if(i===4){
   const e=mesh(new T.OctahedronGeometry(.51),m,x,.83,z);e.rotation.y=a;
   const t=mesh(new T.TorusGeometry(.53,.035,8,40),brass,x,.79,z);t.rotation.x=1.25;
  }else{
   for(let j=0;j<4;j++)mesh(new T.SphereGeometry(j===0?.23:.12,20,14),j%2?ivory:m,x+Math.sin(j*2.1)*.31,.66+(j%2)*.2,z+Math.cos(j*2.1)*.31);
  }
  halos.push(ring(.82,.028,color,.065,x,z));
  anchors.push(new T.Vector3(x,h+1.10,z));pieces.push(new T.Vector3(x,0,z));
 });
 const pointer=new T.Vector3(),viewTarget=new T.Vector3(),orbitOffset=new T.Vector3();
 let desiredYaw=.55,yaw=.55,last=0,job=0,drag=null,lost=false;
 // Spherical offset and damped focus adapted from Bruno Simon's MIT-licensed
 // folio-2025 sources/Game/View.js. The atlas scene and DOM controls are new.
 function draw(time){
  job=0;
  if(lost)return;
  const delta=last?Math.min(.05,(time-last)/1000):.016;last=time;
  const blend=reduced.matches?1:Math.min(1,delta*10);
  yaw+=(desiredYaw-yaw)*blend;
  pointer.copy(pieces[active]).multiplyScalar(.047);pointer.y=.26;
  viewTarget.lerp(pointer,blend);
  const ratio=stage.clientWidth/stage.clientHeight;
  orbitOffset.setFromSphericalCoords(Math.max(15.9,13.0/ratio),.81,yaw);
  camera.position.copy(viewTarget).add(orbitOffset);camera.lookAt(viewTarget);
  heart.rotation.y=yaw*.4;
  halos.forEach((halo,i)=>{halo.visible=i===active;});
  renderer.render(scene,camera);
  anchors.forEach((a,i)=>{
   const p=a.clone().project(camera);
   buttons[i].style.left=((p.x*.5+.5)*100)+'%';
   buttons[i].style.top=((.5-p.y*.5)*100)+'%';
   buttons[i].style.zIndex=String(i===active?20:1+Math.round((1-p.z)*80));
  });
  if(!reduced.matches&&(Math.abs(yaw-desiredYaw)>.002||viewTarget.distanceTo(pointer)>.001))schedule();
  else last=0;
 }
 function schedule(){if(!job&&!lost)job=requestAnimationFrame(draw);}
 function resize(){const {width,height}=stage.getBoundingClientRect();if(!width||!height)return;
  camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);schedule();
 }
 stage.addEventListener('pointerdown',e=>{
  if(e.target.closest('button')||!e.isPrimary||e.button!==0)return;
  drag={id:e.pointerId,x:e.clientX,yaw:desiredYaw};stage.setPointerCapture(e.pointerId);stage.classList.add('is-dragging');
 });
 stage.addEventListener('pointermove',e=>{
  if(drag?.id===e.pointerId){desiredYaw=drag.yaw+(e.clientX-drag.x)*.009;schedule();}
 });
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(evt,e=>{
  if(drag?.id===e.pointerId){drag=null;stage.classList.remove('is-dragging');}
 });
 renderer.domElement.addEventListener('webglcontextlost',e=>{
  e.preventDefault();lost=true;stage.classList.remove('is-ready');mode.textContent='PROJECT MAP';staticPositions();
 });
 renderer.domElement.addEventListener('webglcontextrestored',()=>{
  lost=false;stage.classList.add('is-ready');mode.textContent='INTERACTIVE 3D';resize();
 });
 new ResizeObserver(resize).observe(stage);
 reduced.addEventListener('change',schedule);
 renderSelection=schedule;resize();stage.classList.add('is-ready');mode.textContent='INTERACTIVE 3D';
}
initialize().catch(()=>{stage.classList.remove('is-ready');mode.textContent='PROJECT MAP';staticPositions();});
