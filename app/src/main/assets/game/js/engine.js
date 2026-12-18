// Stage 1 placeholder engine assembly: separate selectable 3D parts.
function createEngine(THREE, scene) {
  const group = new THREE.Group();
  group.name = 'GX_ENGINE_BLOCK';
  const metal = new THREE.MeshStandardMaterial({color:0x77858a,metalness:.82,roughness:.3});
  const dark = new THREE.MeshStandardMaterial({color:0x202a2d,metalness:.65,roughness:.38});
  const brass = new THREE.MeshStandardMaterial({color:0xb28a4b,metalness:.78,roughness:.25});
  const parts=[];
  function part(name, geometry, material, pos, scale=[1,1,1]) {
    const mesh=new THREE.Mesh(geometry,material);
    mesh.name=name; mesh.position.set(...pos); mesh.scale.set(...scale);
    mesh.castShadow=true; mesh.receiveShadow=true; group.add(mesh); parts.push(mesh); return mesh;
  }
  // Stylized prototype only; replace with a properly authored mechanical GLB in a later stage.
  part('CRANKCASE',new THREE.BoxGeometry(1.35,.72,.72),metal,[0,0,0],[1,1,1]);
  part('CYLINDER',new THREE.CylinderGeometry(.34,.38,.82,32),dark,[0,.72,0]);
  part('CYLINDER_HEAD',new THREE.CylinderGeometry(.43,.39,.2,32),metal,[0,1.22,0]);
  part('CAM_COVER',new THREE.CylinderGeometry(.25,.25,.12,32),brass,[0,1.38,0]);
  part('LEFT_COVER',new THREE.CylinderGeometry(.3,.3,.12,32),metal,[-.72,.02,0],[1,1,.9]);
  part('RIGHT_COVER',new THREE.CylinderGeometry(.3,.3,.12,32),metal,[.72,.02,0],[1,1,.9]);
  // Cooling fins around cylinder
  for(let i=0;i<5;i++) part('COOLING_FIN_'+(i+1),new THREE.TorusGeometry(.37,.035,8,32),metal,[0,.48+i*.13,0],[1,1,.72]);
  const boltGeo=new THREE.CylinderGeometry(.045,.045,.035,12);
  for(let x of [-.48,.48]) for(let z of [-.3,.3]) part('CASE_BOLT',boltGeo,brass,[x,.38,z],[1,1,1]);
  scene.add(group);
  return {group,parts};
}
window.createEngine = createEngine;
