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
const engine=createEngine(THREE,scene);
engine.group.position.set(.35,.05,-1.6);
engine.group.rotation.y=-.35;

// Lightweight touch-friendly orbit controls (no extra dependency).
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

const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
renderer.domElement.addEventListener('click',e=>{
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((e.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hit=raycaster.intersectObjects(engine.parts,false)[0];
  if(hit){document.querySelector('#project-title').textContent=hit.object.name.replaceAll('_',' ');toast('SELECTED: '+hit.object.name.replaceAll('_',' '))}
});
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)}
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.nav').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const mode=btn.dataset.mode;
  const labels={garage:['ENGINE BLOCK','Single cylinder · 4 stroke','SCENE 01 / MAIN GARAGE'],workshop:['WORKSHOP BENCH','Interactive engine prototype','SCENE 02 / WORKSHOP'],engine:['ENGINE VIEW','Tap a visible component','SCENE 03 / ENGINE VIEW']};
  const v=labels[mode];document.querySelector('#project-title').textContent=v[0];document.querySelector('#project-subtitle').textContent=v[1];document.querySelector('#scene-label').textContent=v[2];toast(mode.toUpperCase()+' MODE');
}));
document.querySelector('#inspect').addEventListener('click',()=>{rotY+=.65;distance=6.5;updateCamera();toast('ENGINE INSPECTION VIEW')});
function animate(){requestAnimationFrame(animate);engine.group.rotation.y+=.0007;renderer.render(scene,camera)}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
toast('3D WORKSHOP READY');
