import * as THREE from "three";

// builds a 3D scene with two lens rings + bridge + temples, animates assembly + rotation
export function createGlassesScene(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const group = new THREE.Group();
  scene.add(group);

  const metal = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 0.85, roughness: 0.25 });

  const lensGeo = new THREE.TorusGeometry(1.4, 0.12, 24, 64);
  const lensL = new THREE.Mesh(lensGeo, metal);
  const lensR = new THREE.Mesh(lensGeo, metal);
  lensL.position.x = -1.7;
  lensR.position.x = 1.7;
  group.add(lensL, lensR);

  const bridgeGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.9, 16);
  const bridge = new THREE.Mesh(bridgeGeo, metal);
  bridge.rotation.z = Math.PI / 2;
  group.add(bridge);

  const templeGeo = new THREE.CylinderGeometry(0.07, 0.07, 2.4, 12);
  const templeL = new THREE.Mesh(templeGeo, metal);
  const templeR = new THREE.Mesh(templeGeo, metal);
  templeL.rotation.z = Math.PI / 2;
  templeR.rotation.z = Math.PI / 2;
  templeL.position.set(-3.0, 0, -1.1);
  templeR.position.set(3.0, 0, -1.1);
  templeL.rotation.y = -0.5;
  templeR.rotation.y = 0.5;
  group.add(templeL, templeR);

  const parts = [lensL, lensR, bridge, templeL, templeR];
  // start parts scattered/invisible for assembly animation
  const startOffsets = parts.map(() => ({
    x: (Math.random() - 0.5) * 8,
    y: (Math.random() - 0.5) * 8,
    z: (Math.random() - 0.5) * 8
  }));
  const finalPos = parts.map((p) => p.position.clone());
  parts.forEach((p, i) => {
    p.position.set(startOffsets[i].x, startOffsets[i].y, startOffsets[i].z);
    p.material = p.material.clone();
    p.material.transparent = true;
    p.material.opacity = 0;
  });

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(5, 5, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x88aaff, 0.5);
  rim.position.set(-5, -2, -5);
  scene.add(rim);

  let raf;
  const clock = new THREE.Clock();

  function setAssembly(progress) {
    // progress 0..1 drives both opacity and position lerp
    const eased = 1 - Math.pow(1 - progress, 3);
    parts.forEach((p, i) => {
      p.position.lerpVectors(
        new THREE.Vector3(startOffsets[i].x, startOffsets[i].y, startOffsets[i].z),
        finalPos[i],
        eased
      );
      p.material.opacity = eased;
    });
    group.rotation.y = (1 - eased) * Math.PI * 2;
  }

  function animateIdle() {
    const t = clock.getElapsedTime();
    group.rotation.y += 0.004;
    group.rotation.x = Math.sin(t * 0.5) * 0.08;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(animateIdle);
  }

  function handleResize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", handleResize);

  function dispose() {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", handleResize);
    parts.forEach((p) => {
      p.geometry.dispose();
      p.material.dispose();
    });
    renderer.dispose();
  }

  return { setAssembly, animateIdle, renderer, scene, camera, dispose };
}
