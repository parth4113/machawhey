// Three.js Scene Setup (Smooth Elegant Orbs)
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();
// Base background color, darker rich beige
scene.background = new THREE.Color('#f0e6d2');

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.z = 200;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
// Soft rendering
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

// --- Elegant Floating Orbs ---
const orbGroup = new THREE.Group();
scene.add(orbGroup);

// Rich beige and gold tones
const orbColors = [
    new THREE.Color('#c5a059'), // Gold
    new THREE.Color('#e8deb5'), // Soft Beige
    new THREE.Color('#8b7355'), // Mocha
    new THREE.Color('#f5eedc')  // Cream
];

// Create soft spherical geometry
const sphereGeo = new THREE.SphereGeometry(15, 32, 32);

const orbs = [];
const numOrbs = 40;

for (let i = 0; i < numOrbs; i++) {
    // Soft transparent material, slightly increased opacity for visibility
    const material = new THREE.MeshBasicMaterial({
        color: orbColors[Math.floor(Math.random() * orbColors.length)],
        transparent: true,
        opacity: 0.25 + (Math.random() * 0.15), // More visible orbs
        blending: THREE.AdditiveBlending // Gives a luminous feel
    });

    const mesh = new THREE.Mesh(sphereGeo, material);

    // Random position in a large volume
    mesh.position.set(
        (Math.random() - 0.5) * 600,
        (Math.random() - 0.5) * 600,
        (Math.random() - 0.5) * 300 - 100 // Keep them mostly behind
    );

    // Random scale
    const scale = 2 + Math.random() * 5;
    mesh.scale.set(scale, scale, scale);

    // Store custom data for smooth animation
    orbs.push({
        mesh,
        speed: {
            x: (Math.random() - 0.5) * 0.2,
            y: (Math.random() - 0.5) * 0.2,
            z: (Math.random() - 0.5) * 0.2
        },
        amp: Math.random() * 2 + 1,
        timeOffset: Math.random() * Math.PI * 2
    });

    orbGroup.add(mesh);
}

// --- Interaction / Scroll Logic ---
let scrollY = 0;
let mouseX = 0;
let mouseY = 0;

function onScroll() { scrollY = window.scrollY; }
function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}
window.addEventListener('scroll', onScroll);
window.addEventListener('mousemove', onMouseMove);
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- Animation Loop ---
let targetCameraY = 0;
let transitionProgress = 0;
let baseTime = 0;

function animate() {
    requestAnimationFrame(animate);

    // Smooth continual time
    baseTime += 0.002 + (transitionProgress * 0.01);

    // Calculate scroll percentage softly
    const scrollMax = document.body.scrollHeight - window.innerHeight || 1;
    const scrollP = Math.min(Math.max(scrollY / scrollMax, 0), 1);

    // Animate orbs smoothly
    orbs.forEach((orb) => {
        // Slow drifting
        orb.mesh.position.x += orb.speed.x;
        orb.mesh.position.y += orb.speed.y;
        orb.mesh.position.z += orb.speed.z;

        // Gentle sine wave bobbing
        orb.mesh.position.y += Math.sin(baseTime * orb.amp + orb.timeOffset) * 0.1;

        // Wrap around logic (smooth teleport behind camera)
        if (orb.mesh.position.y > 300) orb.mesh.position.y = -300;
        if (orb.mesh.position.y < -300) orb.mesh.position.y = 300;
        if (orb.mesh.position.x > 300) orb.mesh.position.x = -300;
        if (orb.mesh.position.x < -300) orb.mesh.position.x = 300;
    });

    // Smooth soft camera parallax based on mouse
    const targetCameraX = mouseX * 20;

    // Base Y drops slightly on scroll, plus any active transition Y offset
    const scrollCameraY = mouseY * 20 - (scrollP * 40) + targetCameraY;

    // LERP camera for absolute smoothness
    camera.position.x += (targetCameraX - camera.position.x) * 0.02;
    camera.position.y += (scrollCameraY - camera.position.y) * 0.02;

    // Gentle constant rotation of the entire group
    orbGroup.rotation.y = baseTime * 0.1;
    orbGroup.rotation.z = Math.sin(baseTime * 0.5) * 0.05; // Soft sway

    renderer.render(scene, camera);
}

animate();

// --- Smooth Transition API ---
window.startWarp = () => {
    // Instead of a warped spike, we gracefully sweep the camera through the orbs and speed them up slightly
    const startTime = Date.now();
    const duration = 1200; // Match the CSS fade duration (600ms mid-point)

    const transitionInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Sine wave peak at 0.5
        transitionProgress = Math.sin(progress * Math.PI);

        // Sweep camera upward smoothly during transition
        targetCameraY = transitionProgress * 150;

        if (progress >= 1) {
            clearInterval(transitionInterval);
            transitionProgress = 0;
            targetCameraY = 0;
        }
    }, 16);
};
