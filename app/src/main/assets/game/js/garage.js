function createGarage(THREE, scene) {
  scene.background=new THREE.Color(0x11191c);
  scene.fog=new THREE.Fog(0x11191c,12,32);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({color:0x252d2f,roughness:.88}));
  floor.rotation.x=-Math.PI/2; floor.position.y=-1.05; floor.receiveShadow=true; scene.add(floor);
  const grid=new THREE.GridHelper(40,40,0x59665d,0x303b3b); grid.position.y=-1.035; scene.add(grid);
  const wallMat=new THREE.MeshStandardMaterial({color:0x182226,roughness:.9});
  const back=new THREE.Mesh(new THREE.BoxGeometry(18,7,.35),wallMat); back.position.set(0,2.4,-5.5); scene.add(back);
  // Workbench
  const benchMat=new THREE.MeshStandardMaterial({color:0x343b3c,metalness:.55,roughness:.5});
  const top=new THREE.Mesh(new THREE.BoxGeometry(4.5,.18,1.8),benchMat); top.position.set(0,-.15,-1.7); top.castShadow=true; top.receiveShadow=true; scene.add(top);
  for(const x of [-1.9,1.9]) for(const z of [-2.35,-1.05]){
    const leg=new THREE.Mesh(new THREE.BoxGeometry(.13,.9,.13),benchMat);leg.position.set(x,-.68,z);leg.castShadow=true;scene.add(leg);
  }
  // Overhead industrial lights
  const light1=new THREE.PointLight(0xc9f2d5,85,18);light1.position.set(-3,5,1);scene.add(light1);
  const light2=new THREE.PointLight(0xd9e6ff,65,16);light2.position.set(4,4,-3);scene.add(light2);
}
window.createGarage = createGarage;
