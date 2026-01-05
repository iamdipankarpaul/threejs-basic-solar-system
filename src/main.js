import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.querySelector("#app");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 10, 75);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.target.set(0, 0, 0);

// Grid helper
const gridHelper = new THREE.GridHelper(100, 10);
// scene.add(gridHelper);

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 1));

const sunLight = new THREE.PointLight(0xffffff, 100);
sunLight.position.set(0, 0, 0);
// scene.add(sunLight);

// Sun
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(6, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xffcc00 })
);
scene.add(sun);

// Orbit line creator
function createOrbit(radius) {
  const curve = new THREE.EllipseCurve(
    0,
    0,
    radius,
    radius,
    0,
    Math.PI * 2,
    false,
    0
  );

  const points = curve.getPoints(100);
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  const material = new THREE.LineBasicMaterial({ color: 0x444444 });

  const orbit = new THREE.LineLoop(geometry, material);
  orbit.rotation.x = Math.PI / 2;

  scene.add(orbit);
}

// Planet factory
function createPlanet({ size, color, distance }) {
  createOrbit(distance);

  const geometry = new THREE.SphereGeometry(size, 32, 32);
  const material = new THREE.MeshStandardMaterial({ color });
  const planet = new THREE.Mesh(geometry, material);

  const pivot = new THREE.Object3D();
  planet.position.x = distance;
  pivot.add(planet);
  scene.add(pivot);

  return { planet, pivot };
}

// Planets data (not to scale)
const planets = {
  mercury: createPlanet({ size: 1, color: 0xaaaaaa, distance: 10 }),
  venus: createPlanet({ size: 1.5, color: 0xffaa33, distance: 14 }),
  earth: createPlanet({ size: 1.6, color: 0x2266ff, distance: 18 }),
  mars: createPlanet({ size: 1.3, color: 0xff4422, distance: 22 }),
  jupiter: createPlanet({ size: 3.5, color: 0xd2b48c, distance: 30 }),
  saturn: createPlanet({ size: 3, color: 0xe6d8ad, distance: 38 }),
  uranus: createPlanet({ size: 2.5, color: 0x66ccff, distance: 45 }),
  neptune: createPlanet({ size: 2.4, color: 0x3344ff, distance: 52 }),
};

// Animation
function animate() {
  requestAnimationFrame(animate);

  sun.rotation.y += 0.002;

  planets.mercury.planet.rotation.y += 0.02;
  planets.venus.planet.rotation.y += 0.015;
  planets.earth.planet.rotation.y += 0.02;
  planets.mars.planet.rotation.y += 0.018;
  planets.jupiter.planet.rotation.y += 0.01;
  planets.saturn.planet.rotation.y += 0.01;
  planets.uranus.planet.rotation.y += 0.008;
  planets.neptune.planet.rotation.y += 0.008;

  planets.mercury.pivot.rotation.y += 0.04;
  planets.venus.pivot.rotation.y += 0.03;
  planets.earth.pivot.rotation.y += 0.02;
  planets.mars.pivot.rotation.y += 0.018;
  planets.jupiter.pivot.rotation.y += 0.01;
  planets.saturn.pivot.rotation.y += 0.008;
  planets.uranus.pivot.rotation.y += 0.006;
  planets.neptune.pivot.rotation.y += 0.005;

  controls.update();

  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
