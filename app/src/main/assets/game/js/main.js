const mount=document.querySelector('#scene');
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);
camera.position.set(5.2,3.3,7.8);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc9d8df,0x26302b,2.0));
const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-4,8,5);key.castShadow=true;scene.add(key);
createGarage(THREE,scene);
let engine=createEngine(THREE,scene, 'vario150');
function positionEngine(){
  engine.group.position.set(.35,.05,-1.6);
  engine.group.rotation.y=-.35;
}
positionEngine();

function rebuildEngine(bikeId){
  const old=engine.group;
  scene.remove(old);
  old.traverse(object=>{
    if(object.isMesh){
      object.geometry.dispose();
      if(Array.isArray(object.material)) object.material.forEach(m=>m.dispose());
      else object.material.dispose();
    }
  });
  engine=createEngine(THREE,scene,bikeId);
  positionEngine();
}

let dragging=false,lastX=0,lastY=0,rotY=-.35,rotX=0.15,distance=9;
function updateCamera(){
  const target=new THREE.Vector3(0,.15,-1.6);
  camera.position.set(target.x+Math.sin(rotY)*distance,target.y+Math.sin(rotX)*distance*.55,target.z+Math.cos(rotY)*distance);
  camera.lookAt(target);
}
updateCamera();
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;rotY+=(e.clientX-lastX)*.008;rotX=Math.max(-.35,Math.min(.8,rotX+(e.clientY-lastY)*.005));lastX=e.clientX;lastY=e.clientY;updateCamera()});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointercancel',()=>dragging=false);
renderer.domElement.addEventListener('wheel',e=>{distance=Math.max(5,Math.min(14,distance+e.deltaY*.008));updateCamera()},{passive:true});
let initialPinch=0,initialDistance=distance;
renderer.domElement.addEventListener('touchstart',e=>{if(e.touches.length===2){initialPinch=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);initialDistance=distance}},{passive:true});
renderer.domElement.addEventListener('touchmove',e=>{if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);distance=Math.max(5,Math.min(14,initialDistance*initialPinch/Math.max(1,d)));updateCamera()}},{passive:true});

const bikes=[
 {id:'rxking',name:'YAMAHA RX-KING',category:'2-stroke',tag:'2-TAK · MANUAL',engine:'2-tak, 1 silinder',cc:'132 cc (nominal kelas 135)',cooling:'Udara',transmission:'Manual 5-percepatan',fuel:'Karburator'},
 {id:'ninjarr',name:'KAWASAKI NINJA 150 RR',category:'2-stroke',tag:'2-TAK · MANUAL',engine:'2-tak, 1 silinder',cc:'149 cc',cooling:'Cairan',transmission:'Manual 6-percepatan',fuel:'Karburator'},
 {id:'vario150',name:'HONDA VARIO 150 eSP',category:'scooter',tag:'4-TAK · MATIC CVT',engine:'4-tak SOHC, 1 silinder',cc:'149.3 cc',cooling:'Cairan',transmission:'Otomatis CVT',fuel:'PGM-FI'},
 {id:'beat110',name:'HONDA BEAT eSP',category:'scooter',tag:'4-TAK · MATIC CVT',engine:'4-tak SOHC, 1 silinder',cc:'108.2 cc',cooling:'Udara',transmission:'Otomatis CVT',fuel:'PGM-FI'},
 {id:'cbr150',name:'HONDA CBR150R',category:'sport',tag:'4-TAK · SPORT',engine:'4-tak DOHC, 1 silinder',cc:'149.16 cc',cooling:'Cairan',transmission:'Manual 6-percepatan',fuel:'PGM-FI'},
 {id:'ninja250',name:'KAWASAKI NINJA 250',category:'sport',tag:'4-TAK · SPORT',engine:'4-tak DOHC, 2 silinder paralel',cc:'249 cc',cooling:'Cairan',transmission:'Manual 6-percepatan',fuel:'Injeksi'}
];
let selectedBike=bikes[2];
let pendingBike=selectedBike;
const selector=document.querySelector('#bike-selector');
const bikeList=document.querySelector('#bike-list');
const detailName=document.querySelector('#bike-detail-name');
const detailType=document.querySelector('#bike-detail-type');
const detailSpecs=document.querySelector('#bike-detail-specs');

function toast(msg){
  const el=document.querySelector('#toast');
  el.textContent=msg;el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),1800);
}
function showBikeDetail(bike){
  pendingBike=bike;
  detailName.textContent=bike.name;
  detailType.textContent=bike.tag;
  const rows=[
    ['ENGINE TYPE',bike.engine],
    ['DISPLACEMENT',bike.cc],
    ['COOLING',bike.cooling],
    ['TRANSMISSION',bike.transmission],
    ['FUEL SYSTEM',bike.fuel]
  ];
  detailSpecs.innerHTML=rows.map(row=>'<div class="bike-spec-row"><span>'+row[0]+'</span><b>'+row[1]+'</b></div>').join('');
  bikeList.querySelectorAll('.bike-option').forEach(button=>{
    button.classList.toggle('selected',button.dataset.bike===bike.id);
  });
}
function renderBikeList(filter='all'){
  bikeList.innerHTML='';
  bikes.filter(bike=>filter==='all'||bike.category===filter).forEach(bike=>{
    const button=document.createElement('button');
    button.className='bike-option'+(bike.id===pendingBike.id?' selected':'');
    button.dataset.bike=bike.id;
    button.innerHTML='<strong>'+bike.name+'</strong><span>'+bike.engine+'</span><em>'+bike.cc+'</em>';
    button.addEventListener('click',()=>showBikeDetail(bike));
    bikeList.appendChild(button);
  });
}
function openBikeSelector(){
  pendingBike=selectedBike;
  renderBikeList(document.querySelector('.bike-filter.active')?.dataset.filter||'all');
  showBikeDetail(pendingBike);
  selector.classList.add('open');
  selector.setAttribute('aria-hidden','false');
}
function closeBikeSelector(){
  selector.classList.remove('open');
  selector.setAttribute('aria-hidden','true');
}
document.querySelector('#open-bike-selector').addEventListener('click',openBikeSelector);
document.querySelector('#close-bike-selector').addEventListener('click',closeBikeSelector);
selector.addEventListener('click',event=>{if(event.target===selector)closeBikeSelector()});
document.querySelectorAll('.bike-filter').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.bike-filter').forEach(item=>item.classList.remove('active'));
    button.classList.add('active');
    renderBikeList(button.dataset.filter);
    showBikeDetail(bikes.find(bike=>bike.id===pendingBike.id)||bikes[2]);
  });
});
document.querySelector('#confirm-bike').addEventListener('click',()=>{
  selectedBike=pendingBike;
  rebuildEngine(selectedBike.id);
  document.querySelector('#project-title').textContent=selectedBike.name;
  document.querySelector('#project-subtitle').textContent=selectedBike.tag+' · '+selectedBike.engine;
  document.querySelector('#motor-spec-summary').innerHTML=
    '<span>DISPLACEMENT <b>'+selectedBike.cc+'</b></span>'+
    '<span>COOLING <b>'+selectedBike.cooling+'</b></span>';
  document.querySelector('#scene-label').textContent='SELECTED / '+selectedBike.name;
  closeBikeSelector();
  toast(selectedBike.name+' SELECTED');
});

const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
renderer.domElement.addEventListener('click',e=>{
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((e.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hit=raycaster.intersectObjects(engine.parts,false)[0];
  if(hit){
    document.querySelector('#project-title').textContent=hit.object.name.replaceAll('_',' ');
    toast('SELECTED: '+hit.object.name.replaceAll('_',' '));
  }
});

document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.nav').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const mode=btn.dataset.mode;
  const labels={
    garage:['ENGINE BLOCK','Selected motor · '+selectedBike.name,'SCENE 01 / MAIN GARAGE'],
    workshop:['WORKSHOP BENCH','Interactive engine prototype','SCENE 02 / WORKSHOP'],
    engine:['ENGINE VIEW','Tap a visible component','SCENE 03 / ENGINE VIEW']
  };
  const value=labels[mode];
  document.querySelector('#scene-label').textContent=value[2];
  if(mode==='garage'){
    document.querySelector('#project-title').textContent=selectedBike.name;
    document.querySelector('#project-subtitle').textContent=selectedBike.tag+' · '+selectedBike.engine;
  }else{
    document.querySelector('#project-title').textContent=value[0];
    document.querySelector('#project-subtitle').textContent=value[1];
  }
  toast(mode.toUpperCase()+' MODE');
}));
document.querySelector('#inspect').addEventListener('click',()=>{
  rotY+=.65;distance=6.5;updateCamera();toast('ENGINE INSPECTION VIEW');
});
function animate(){
  requestAnimationFrame(animate);
  engine.group.rotation.y+=.0007;
  renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
});
showBikeDetail(selectedBike);
toast('3D WORKSHOP READY');
