// GARAGE X — detailed stylized virtual engine assemblies.
// Educational game visualization only; not manufacturing drawings.
function createEngine(THREE, scene, bikeId='vario150') {
  const group = new THREE.Group();
  group.name = 'GX_' + String(bikeId).toUpperCase() + '_ENGINE';
  const parts = [];
  const mats = {
    alloy: new THREE.MeshStandardMaterial({color:0x9aa5a5,metalness:.82,roughness:.28}),
    dark: new THREE.MeshStandardMaterial({color:0x252d30,metalness:.72,roughness:.36}),
    black: new THREE.MeshStandardMaterial({color:0x111719,metalness:.48,roughness:.48}),
    steel: new THREE.MeshStandardMaterial({color:0xc2c9c7,metalness:.9,roughness:.2}),
    brass: new THREE.MeshStandardMaterial({color:0xb58a4d,metalness:.84,roughness:.24}),
    rubber: new THREE.MeshStandardMaterial({color:0x171b1c,metalness:.12,roughness:.8}),
    red: new THREE.MeshStandardMaterial({color:0x8e3828,metalness:.56,roughness:.34}),
    blue: new THREE.MeshStandardMaterial({color:0x354c59,metalness:.75,roughness:.3})
  };
  function add(name, geometry, material, pos, scale=[1,1,1], rot=[0,0,0]) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name=name; mesh.position.set(...pos); mesh.scale.set(...scale);
    mesh.rotation.set(...rot); mesh.castShadow=true; mesh.receiveShadow=true;
    group.add(mesh); parts.push(mesh); return mesh;
  }
  function sphere(name, material, pos, scale) {
    return add(name,new THREE.SphereGeometry(1,28,18),material,pos,scale);
  }
  function cylinder(name, material, pos, radiusTop, radiusBottom, height, rot=[0,0,0], radial=32) {
    return add(name,new THREE.CylinderGeometry(radiusTop,radiusBottom,height,radial),material,pos,[1,1,1],rot);
  }
  function bolt(name,pos,axis='z',size=.045) {
    const rot=axis==='x'?[0,0,Math.PI/2]:axis==='z'?[Math.PI/2,0,0]:[0,0,0];
    cylinder(name,mats.brass,pos,size,size,.035,rot,12);
    sphere(name+'_CENTER',mats.dark,[pos[0],pos[1],pos[2]+(axis==='z'?.02:0)],[size*.28,size*.28,size*.28]);
  }
  function boltPattern(prefix,cx,cy,cz,rx,ry,count=8,axis='z') {
    for(let i=0;i<count;i++){
      const a=i*Math.PI*2/count;
      bolt(prefix+'_BOLT_'+(i+1),[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,cz],axis,.035);
    }
  }
  function finStack(prefix,x,y,z,radius,count=7,material=mats.steel) {
    for(let i=0;i<count;i++){
      const r=radius-i*.008;
      add(prefix+'_FIN_'+(i+1),new THREE.CylinderGeometry(r,r,.045,32,1,true),material,
        [x,y+i*.105,z],[1,.72,1]);
    }
  }
  function pipe(prefix,points,radius,material=mats.steel) {
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    add(prefix,new THREE.TubeGeometry(curve,40,radius,12,false),material,[0,0,0]);
  }
  function coverShape(name, material, points, depth, pos, rot=[0,0,0]) {
    const shape=new THREE.Shape();
    shape.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++) shape.lineTo(points[i][0],points[i][1]);
    shape.closePath();
    const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.025});
    return add(name,geo,material,pos,[1,1,1],rot);
  }
  function buildTwoStroke(isNinja=false) {
    // Broad crankcase with cast ribs and inspection covers.
    sphere('2T_LOWER_CRANKCASE',mats.alloy,[0,-.02,0],[.88,.55,.58]);
    sphere('2T_GEAR_CASE',mats.dark,[-.48,-.08,.38],[.43,.34,.19]);
    cylinder('CRANK_INSPECTION_COVER',mats.steel,[.18,-.08,.53],.29,.31,.09,[Math.PI/2,0,0]);
    cylinder('CLUTCH_COVER',mats.alloy,[-.43,-.08,.52],.31,.34,.11,[Math.PI/2,0,0]);
    boltPattern('CLUTCH_COVER',-.43,-.08,.59,.27,.27,8);
    // Finned cylinder and head.
    add('2T_CYLINDER_BARREL',new THREE.CylinderGeometry(.34,.42,.76,40),mats.dark,[0,.72,0]);
    finStack('2T_COOLING',0,.35,0,.43,8);
    add('2T_HEAD_CASTING',new THREE.CylinderGeometry(.43,.4,.22,40),mats.alloy,[0,1.22,0]);
    for(let i=0;i<3;i++) add('HEAD_RIB_'+i,new THREE.TorusGeometry(.36+i*.035,.025,8,36),mats.steel,[0,1.14+i*.055,0]);
    cylinder('SPARK_PLUG_SEAT',mats.brass,[0,1.37,0],.09,.11,.12);
    cylinder('SPARK_PLUG',mats.steel,[0,1.49,0],.055,.065,.2);
    // Intake and carburetor.
    cylinder('CARBURETOR_BODY',mats.brass,[-.52,.38,.12],.14,.18,.38,[0,0,Math.PI/2],24);
    cylinder('CARB_INTAKE',mats.rubber,[-.32,.39,.12],.15,.15,.22,[0,0,Math.PI/2],24);
    sphere('FLOAT_BOWL',mats.alloy,[-.52,.19,.12],[.15,.11,.15]);
    // Expansion chamber silhouette differs slightly by bike.
    pipe('EXHAUST_HEADER',[[.3,.42,.08],[.48,.35,.08],[.64,.18,.1],[.82,.12,.12]],.09,mats.steel);
    sphere('EXPANSION_CHAMBER_BELLY',mats.dark,[.99,.04,.12],isNinja?[.58,.26,.27]:[.5,.23,.24]);
    pipe('EXPANSION_CHAMBER_TAIL',[[1.25,.04,.12],[1.48,.03,.12],[1.7,.03,.12]],.105,mats.steel);
    cylinder('SILENCER_END_CAP',mats.dark,[1.72,.03,.12],.11,.11,.07,[0,0,Math.PI/2]);
    // Small cast ribs and mounting bosses.
    for(let i=0;i<4;i++) add('CASE_RIB_'+i,new THREE.BoxGeometry(.07,.34,.07),mats.steel,[-.18+i*.12,-.2,.48],[1,1,1],[0,0,-.3]);
    boltPattern('CASE',0,-.05,.51,.68,.38,10);
    if(isNinja){
      add('POWER_VALVE_COVER',new THREE.CylinderGeometry(.16,.18,.1,28),mats.red,[.43,.56,.34],[1,1,.6],[Math.PI/2,0,0]);
      add('COOLANT_OUTLET',new THREE.TorusGeometry(.12,.035,10,24),mats.blue,[-.38,1.05,.05],[1,1,1],[Math.PI/2,0,0]);
      pipe('COOLANT_HOSE',[[-.38,1.05,.05],[-.58,.8,.05],[-.56,.42,.1]],.045,mats.rubber);
    }
  }
  function buildScooter(isBeat=false) {
    // Main crankcase and transmission cover with a sculpted perimeter.
    sphere('SCOOTER_CRANKCASE',mats.alloy,[0,-.08,0],[.86,.52,.56]);
    coverShape('CVT_OUTER_COVER',mats.dark,
      [[-.92,-.22],[-.82,.12],[-.62,.35],[-.24,.39],[.28,.34],[.78,.18],[.91,-.08],[.78,-.31],[.32,-.4],[-.42,-.38],[-.82,-.32]],
      .16,[-.02,-.03,.48]);
    // Raised cover ribs and perimeter fasteners.
    for(let i=0;i<5;i++) add('CVT_COVER_RIB_'+i,new THREE.BoxGeometry(.055,.48,.055),mats.steel,[-.56+i*.28,.02,.66],[1,1,1],[0,0,-.18]);
    const coverBolts=[[-.78,.08,.67],[-.57,.28,.67],[-.12,.31,.67],[.42,.25,.67],[.77,.08,.67],[.72,-.22,.67],[.15,-.31,.67],[-.5,-.28,.67]];
    coverBolts.forEach((p,i)=>bolt('CVT_COVER_BOLT_'+i,p,'z',.04));
    // Visible variator and driven pulley assembly in front of the cover.
    cylinder('VARIATOR_OUTER_FACE',mats.steel,[-.52,.02,.76],.36,.36,.1,[Math.PI/2,0,0]);
    cylinder('VARIATOR_RAMP_PLATE',mats.brass,[-.52,.02,.83],.25,.25,.055,[Math.PI/2,0,0]);
    cylinder('VARIATOR_BOSS',mats.dark,[-.52,.02,.89],.09,.09,.16,[Math.PI/2,0,0]);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      sphere('VARIATOR_ROLLER_'+(i+1),mats.brass,[-.52+Math.cos(a)*.19,.02+Math.sin(a)*.19,.86],[.055,.055,.04]);
    }
    cylinder('DRIVEN_PULLEY_FACE',mats.alloy,[.48,.02,.76],.34,.34,.1,[Math.PI/2,0,0]);
    cylinder('CLUTCH_BELL',mats.steel,[.48,.02,.88],.29,.29,.16,[Math.PI/2,0,0]);
    cylinder('CLUTCH_HUB',mats.brass,[.48,.02,.99],.11,.11,.12,[Math.PI/2,0,0]);
    // Belt loop is a dark, thick torus viewed from the side.
    add('CVT_V_BELT',new THREE.TorusGeometry(.48,.055,12,64),mats.rubber,[-.02,.02,.72],[1.42,.78,.45],[Math.PI/2,0,0]);
    // Cylinder/head assembly above crankcase.
    add('SCOOTER_CYLINDER',new THREE.CylinderGeometry(.31,.38,.62,36),mats.dark,[0,.67,-.08]);
    finStack('SCOOTER_COOLING_FIN',0,.39,-.08,.39,isBeat?5:6);
    add('SCOOTER_HEAD',new THREE.BoxGeometry(.78,.25,.68),mats.alloy,[0,1.1,-.08]);
    boltPattern('HEAD',0,1.1,.29,.31,.08,6);
    cylinder('OIL_FILLER_CAP',mats.brass,[.48,.34,.38],.09,.09,.07,[Math.PI/2,0,0]);
    sphere('AIR_FILTER_HOUSING',mats.black,[-.9,-.15,-.16],[.34,.26,.3]);
    add('AIR_FILTER_SEAM',new THREE.TorusGeometry(.22,.025,8,28),mats.steel,[-.9,-.15,.1],[1.3,1,.7],[Math.PI/2,0,0]);
    pipe('INTAKE_MANIFOLD',[[-.48,.48,-.08],[-.62,.33,-.1],[-.7,.2,-.12]],.075,mats.rubber);
    // Rear final-drive casing.
    sphere('FINAL_DRIVE_CASE',mats.dark,[.78,-.23,-.05],[.3,.22,.35]);
  }
  function buildSingleSport() {
    sphere('SPORT_CRANKCASE',mats.alloy,[0,-.05,0],[.83,.5,.56]);
    coverShape('CLUTCH_SIDE_COVER',mats.dark,[[-.5,-.25],[-.42,.2],[-.12,.34],[.36,.28],[.53,-.05],[.32,-.32],[-.25,-.35]],.14,[-.05,-.04,.49]);
    add('DOHC_CYLINDER',new THREE.CylinderGeometry(.34,.39,.82,40),mats.dark,[0,.68,0]);
    finStack('LIQUID_JACKET_RIB',0,.38,0,.4,5,mats.blue);
    add('DOHC_HEAD',new THREE.BoxGeometry(.92,.31,.74),mats.alloy,[0,1.23,0]);
    add('CAM_CAP_LEFT',new THREE.CylinderGeometry(.2,.2,.13,28),mats.brass,[-.25,1.43,.18],[1,1,.6],[Math.PI/2,0,0]);
    add('CAM_CAP_RIGHT',new THREE.CylinderGeometry(.2,.2,.13,28),mats.brass,[.25,1.43,.18],[1,1,.6],[Math.PI/2,0,0]);
    boltPattern('HEAD',0,1.22,.39,.38,.1,8);
    cylinder('OIL_FILTER',mats.steel,[.72,-.18,.12],.13,.13,.28,[0,0,Math.PI/2],24);
    pipe('COOLANT_PIPE',[[-.4,1.0,.02],[-.58,.78,.02],[-.52,.38,.02]],.045,mats.blue);
    cylinder('EXHAUST_FLANGE',mats.steel,[.35,.55,.35],.12,.14,.12,[Math.PI/2,0,0]);
    pipe('EXHAUST_HEADER',[[.35,.55,.38],[.48,.28,.45],[.8,.12,.4],[1.05,.08,.35]],.075,mats.steel);
  }
  function buildTwinSport() {
    sphere('PARALLEL_TWIN_CRANKCASE',mats.alloy,[0,-.05,0],[1.0,.5,.56]);
    coverShape('TWIN_CLUTCH_COVER',mats.dark,[[-.82,-.25],[-.72,.18],[-.4,.34],[.1,.3],[.35,-.02],[.18,-.31],[-.5,-.35]],.15,[-.32,-.05,.48]);
    for(const x of [-.43,.43]){
      add('TWIN_CYLINDER',new THREE.CylinderGeometry(.29,.34,.82,36),mats.dark,[x,.68,0]);
      finStack('TWIN_COOLING_FIN_'+(x<0?'L':'R'),x,.38,0,.35,5,mats.blue);
      add('TWIN_DOHC_HEAD',new THREE.BoxGeometry(.66,.27,.68),mats.alloy,[x,1.22,0]);
      add('TWIN_CAM_CAP',new THREE.CylinderGeometry(.16,.16,.12,24),mats.brass,[x,1.42,.18],[1,1,.6],[Math.PI/2,0,0]);
      boltPattern('TWIN_HEAD',x,1.2,.34,.24,.08,6);
    }
    cylinder('OIL_FILTER',mats.steel,[.9,-.15,.1],.14,.14,.3,[0,0,Math.PI/2],24);
    pipe('TWIN_EXHAUST_HEADER_L',[[-.43,.55,.28],[-.55,.25,.38],[-.4,.05,.45]],.06,mats.steel);
    pipe('TWIN_EXHAUST_HEADER_R',[[.43,.55,.28],[.55,.25,.38],[.4,.05,.45]],.06,mats.steel);
  }

  if(bikeId==='rxking') buildTwoStroke(false);
  else if(bikeId==='ninjarr') buildTwoStroke(true);
  else if(bikeId==='vario150') buildScooter(false);
  else if(bikeId==='beat110') buildScooter(true);
  else if(bikeId==='ninja250') buildTwinSport();
  else buildSingleSport();

  scene.add(group);
  return {group,parts};
}
window.createEngine=createEngine;
