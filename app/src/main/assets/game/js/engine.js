// GARAGE X virtual engine assemblies. Stylized educational game models, not manufacturing drawings.
function createEngine(THREE, scene, bikeId='vario150') {
  const group=new THREE.Group();
  group.name='GX_'+String(bikeId).toUpperCase()+'_ENGINE';
  const parts=[];
  const mat=(color,metalness=.65,roughness=.34)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
  const alloy=mat(0x89969a,.82,.27), dark=mat(0x20292d,.68,.38), black=mat(0x101619,.45,.48);
  const brass=mat(0xb78b4b,.8,.24), steel=mat(0xb9c2c2,.88,.2), red=mat(0x963c2b,.55,.35);
  function part(name,geo,material,pos,scale=[1,1,1],rot=[0,0,0]){
    const m=new THREE.Mesh(geo,material);m.name=name;m.position.set(...pos);m.scale.set(...scale);m.rotation.set(...rot);
    m.castShadow=true;m.receiveShadow=true;group.add(m);parts.push(m);return m;
  }
  function boltRing(radius,count,y,z=0){
    for(let i=0;i<count;i++){const a=i*Math.PI*2/count;part('CASE_BOLT',new THREE.CylinderGeometry(.035,.035,.025,10),brass,[Math.cos(a)*radius,y,z+Math.sin(a)*radius],[1,1,1],[Math.PI/2,0,0]);}
  }
  function coolingFins(x,y,z,radius,count=6){
    for(let i=0;i<count;i++)part('COOLING_FIN_'+(i+1),new THREE.CylinderGeometry(radius+.045,radius+.045,.045,24,1,true),steel,[x,y+i*.105,z],[1,.65,1]);
  }
  function buildTwoStroke(){
    part('2T_CRANKCASE',new THREE.CapsuleGeometry(.48,.65,5,16),alloy,[0,0,0],[1.35,.8,.85]);
    part('2T_CYLINDER_BLOCK',new THREE.CylinderGeometry(.36,.42,.8,28),dark,[0,.78,0]);
    coolingFins(0,.47,0,.39,7);
    part('2T_CYLINDER_HEAD',new THREE.CylinderGeometry(.43,.4,.2,28),alloy,[0,1.25,0]);
    part('SPARK_PLUG',new THREE.CylinderGeometry(.07,.07,.28,12),steel,[0,1.48,0]);
    part('EXPANSION_CHAMBER_HEADER',new THREE.CylinderGeometry(.12,.17,.72,18),steel,[.43,.48,.12],[1,1,1],[0,0,-1.0]);
    part('EXPANSION_CHAMBER_BELLY',new THREE.SphereGeometry(.48,24,16),dark,[.86,.12,.15],[1.35,.7,.72]);
    part('EXPANSION_CHAMBER_TAIL',new THREE.CylinderGeometry(.12,.22,.85,20),steel,[1.35,.12,.15],[1,1,1],[0,0,-1.25]);
    part('CARBURETOR',new THREE.CylinderGeometry(.16,.18,.38,16),brass,[-.5,.4,.12],[1,1,1],[0,0,Math.PI/2]);
    boltRing(.43,.8,0);
  }
  function buildScooter(){
    part('CVT_CRANKCASE',new THREE.BoxGeometry(1.65,.78,.82),alloy,[0,0,0],[1,1,1]);
    part('CVT_OUTER_COVER',new THREE.CapsuleGeometry(.34,.95,5,16),dark,[.1,.05,.48],[1.1,.72,.28],[0,0,Math.PI/2]);
    part('VARIATOR_HOUSING',new THREE.CylinderGeometry(.42,.42,.16,32),alloy,[-.55,.05,.67],[1,1,.6],[Math.PI/2,0,0]);
    part('CLUTCH_BELL',new THREE.CylinderGeometry(.38,.38,.2,32),steel,[.55,.05,.67],[1,1,.65],[Math.PI/2,0,0]);
    part('REAR_PULLEY',new THREE.CylinderGeometry(.28,.34,.14,28),brass,[.55,.05,.8],[1,1,.65],[Math.PI/2,0,0]);
    part('CVT_BELT',new THREE.TorusGeometry(.58,.065,10,48),black,[0,.05,.55],[1.1,1,.35],[Math.PI/2,0,0]);
    part('CYLINDER_BLOCK',new THREE.CylinderGeometry(.32,.38,.7,28),dark,[0,.7,-.05]);
    coolingFins(0,.42,-.05,.36,5);
    part('CYLINDER_HEAD',new THREE.CylinderGeometry(.4,.37,.18,28),alloy,[0,1.14,-.05]);
    part('AIR_FILTER_BOX',new THREE.BoxGeometry(.52,.38,.42),black,[-.82,-.15,-.15]);
    part('OIL_FILLER_CAP',new THREE.CylinderGeometry(.09,.09,.08,16),brass,[.45,.42,.45]);
    boltRing(.44,8,.2,.3);
  }
  function buildSingleSport(){
    part('DOHC_CRANKCASE',new THREE.BoxGeometry(1.35,.7,.72),alloy,[0,0,0]);
    part('DOHC_CYLINDER',new THREE.CylinderGeometry(.34,.38,.83,32),dark,[0,.72,0]);
    for(let i=0;i<5;i++)part('LIQUID_COOLING_JACKET_'+i,new THREE.TorusGeometry(.38,.035,8,32),steel,[0,.42+i*.14,0],[1,1,.9]);
    part('DOHC_HEAD',new THREE.BoxGeometry(.88,.28,.7),alloy,[0,1.25,0]);
    part('CAM_COVER_LEFT',new THREE.CylinderGeometry(.19,.19,.12,24),brass,[-.24,1.43,.12],[1,1,.5],[Math.PI/2,0,0]);
    part('CAM_COVER_RIGHT',new THREE.CylinderGeometry(.19,.19,.12,24),brass,[.24,1.43,.12],[1,1,.5],[Math.PI/2,0,0]);
    part('OIL_FILTER',new THREE.CylinderGeometry(.13,.13,.28,18),steel,[.72,-.12,.1],[1,1,1],[0,0,Math.PI/2]);
    boltRing(.45,8,.25,.35);
  }
  function buildTwinSport(){
    part('TWIN_CRANKCASE',new THREE.BoxGeometry(1.75,.7,.72),alloy,[0,0,0]);
    for(const x of [-.43,.43]){
      part('TWIN_CYLINDER',new THREE.CylinderGeometry(.29,.33,.82,28),dark,[x,.72,0]);
      for(let i=0;i<5;i++)part('TWIN_COOLING_FIN',new THREE.TorusGeometry(.34,.027,8,28),steel,[x,.43+i*.14,0],[1,1,.9]);
      part('TWIN_DOHC_HEAD',new THREE.BoxGeometry(.66,.24,.62),alloy,[x,1.25,0]);
      part('TWIN_CAM_CAP',new THREE.CylinderGeometry(.15,.15,.1,20),brass,[x,1.43,.12],[1,1,.6],[Math.PI/2,0,0]);
    }
    part('OIL_FILTER',new THREE.CylinderGeometry(.14,.14,.3,18),steel,[.9,-.15,.12],[1,1,1],[0,0,Math.PI/2]);
    boltRing(.5,10,.23,.35);
  }
  if(bikeId==='rxking'||bikeId==='ninjarr')buildTwoStroke();
  else if(bikeId==='vario150'||bikeId==='beat110')buildScooter();
  else if(bikeId==='ninja250')buildTwinSport();
  else buildSingleSport();
  scene.add(group);
  return {group,parts};
}
window.createEngine=createEngine;
