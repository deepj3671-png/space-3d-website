// 1. Scene setup
const scene = new THREE.Scene();

// 2. Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 30);

// 3. Renderer setup
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    antialias: true
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// 4. Lights
const pointLight = new THREE.PointLight(0xffffff, 2);
pointLight.position.set(20, 20, 20);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(pointLight, ambientLight);

// 5. Texture Loader
const loader = new THREE.TextureLoader();

// 6. Background (space.jpg)
loader.load('assests/space.jpg', function(texture) {
    scene.background = texture;
});

// 7. Earth (earth.jpg)
const earthTexture = loader.load('assests/earth.jpg');
const earth = new THREE.Mesh(
    new THREE.SphereGeometry(7, 64, 64),
    new THREE.MeshStandardMaterial({ map: earthTexture })
);
earth.position.set(-12, 0, 0); // પૃથ્વીને ડાબી બાજુ રાખી છે
scene.add(earth);

// 8. Satellite Model (model.jpg)
// તમારી ઈમેજને 3Dમાં તરતી બતાવવા માટે પ્લેન વાપર્યું છે
const modelTexture = loader.load('assests/model.jpg');
const satellite = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 7),
    new THREE.MeshStandardMaterial({ map: modelTexture, side: THREE.DoubleSide, transparent: true })
);
satellite.position.set(12, 5, 5); // સેટેલાઇટને જમણી બાજુ રાખ્યો છે
scene.add(satellite);

// 9. Stars
function addStar() {
    const star = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(200));
    star.position.set(x, y, z);
    scene.add(star);
}
Array(400).fill().forEach(addStar);

// 10. Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // પૃથ્વી ફેરવો
    earth.rotation.y += 0.003;

    // સેટેલાઇટને હળવો ફેરવો અને હવામાં હલાવો
    satellite.rotation.y += 0.01;
    satellite.position.y += Math.sin(Date.now() * 0.002) * 0.02;

    renderer.render(scene, camera);
}

// 11. Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();