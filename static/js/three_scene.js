let scene, camera, renderer, model, neck, head;
let mouseX = 0, mouseY = 0;

function init() {
    scene = new THREE.Scene();
    
    // Perspective Camera - Adjusted FOV for better character framing
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0.5, 5); // Raised camera height slightly

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // High-End Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const light1 = new THREE.DirectionalLight(0x00f2fe, 1.2);
    light1.position.set(2, 5, 5); // Light from top-front
    scene.add(light1);

    const light2 = new THREE.PointLight(0x7000ff, 1);
    light2.position.set(-5, 2, 2);
    scene.add(light2);

    const loader = new THREE.GLTFLoader();
    const avatarUrl = 'https://models.readyplayer.me/69b1c4ae4d98c768211642af.glb';

    loader.load(avatarUrl, (gltf) => {
        model = gltf.scene;
        
        // --- FIXING FACE VISIBILITY ---
        model.scale.set(2.8, 2.8, 2.8);
        // We lower the Y position so the head sits in the top half of the screen
        model.position.set(1.5, -3.2, 0); 
        scene.add(model);

        model.traverse((o) => {
            // Finding the skeletal structure for the head-tracking
            if (o.isBone && o.name.includes('Neck')) neck = o;
            if (o.isBone && o.name.includes('Head')) head = o;
        });

        setupCinematicScroll();
    });

    animate();
}

function setupCinematicScroll() {
    gsap.registerPlugin(ScrollTrigger);

    // Movement Path: Character shifts left and gets closer as you scroll
    gsap.to(model.position, {
        x: -1.8,
        y: -3.0, // Keeping him low enough to see the face
        z: 1.2,
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
        }
    });
}

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

function animate() {
    requestAnimationFrame(animate);

    if (head && neck) {
        // Head tracking logic - focused on making the face visible to user
        head.rotation.y += (mouseX * 0.8 - head.rotation.y) * 0.1;
        head.rotation.x += (mouseY * 0.4 - head.rotation.x) * 0.1;
    }

    // Ensure the camera is always looking slightly above the character's center (at the face)
    if (model) {
        camera.lookAt(new THREE.Vector3(0, 0.5, 0)); 
    }

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();