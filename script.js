// --- Data for 16 Products ---
const allArtifactsData = [
    { id: 'wifi', title: "Wi-Fi & Bluetooth", name: "Hedy Lamarr", image: "https://upload.wikimedia.org/wikipedia/commons/8/83/Hedy_Lamarr_Publicity_Photo_for_The_Heavenly_Body_1944.jpg", desc: "Invented a frequency-hopping signal that could not be tracked or jammed, forming the basis for today's Wi-Fi, GPS, and Bluetooth." },
    { id: 'dishwasher', title: "The Dishwasher", name: "Josephine Cochrane", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Stamps_of_Romania%2C_2013-34.jpg/800px-Stamps_of_Romania%2C_2013-34.jpg", desc: "Invented the first commercially successful automatic dishwasher, using water pressure instead of scrubbers to clean dishes without chipping them." },
    { id: 'wipers', title: "Windshield Wipers", name: "Mary Anderson", image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/MaryAnderson%28inventora%29.jpg", desc: "Invented the first operational windshield wiper in 1903, a manual lever inside the vehicle that controlled a rubber blade on the outside windshield." },
    { id: 'kevlar', title: "Kevlar", name: "Stephanie Kwolek", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Stephanie_Kwolek_1986.TIF/lossy-page1-330px-Stephanie_Kwolek_1986.TIF.jpg", desc: "Invented Kevlar, an exceptionally strong and stiff synthetic fiber. Best known for its use in bulletproof vests, it is five times stronger than steel." },
    { id: 'cctv', title: "Home Security System", name: "Marie Van Brittan Brown", desc: "Invented the first home security system in 1966, featuring peepholes, a camera, monitors, and a two-way microphone to speak to visitors." },
    { id: 'cookie', title: "Chocolate Chip Cookie", name: "Ruth Graves Wakefield", desc: "Invented the chocolate chip cookie by adding chopped up bits from a semi-sweet chocolate bar into a cookie dough." },
    { id: 'monopoly', title: "The Landlord's Game", name: "Lizzie Magie", image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Lizzie_Magie_-_My_Betrothed%2C_and_Other_Poems.jpg", desc: "Invented The Landlord's Game to demonstrate the tragic effects of land monopoly, which was later patented and sold by Monopoly." },
    { id: 'syringe', title: "Medical Syringe", name: "Letitia Geer", desc: "Invented a medical syringe that could be operated with only one hand. Her design became the blueprint for modern medical syringes." },
    { id: 'coffee', title: "Coffee Filter", name: "Melitta Bentz", image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Melitta_Bentz.jpg", desc: "Invented the paper coffee filter to brew coffee without the bitter grounds, fundamentally changing how coffee is consumed worldwide." },
    { id: 'saw', title: "Circular Saw", name: "Tabitha Babbitt", desc: "Invented the circular saw by attaching a toothed circular blade to her spinning wheel to make woodcutting easier." },
    { id: 'bag', title: "Flat-Bottom Paper Bag", name: "Margaret Knight", image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Margaret_Knight.png", desc: "Invented a machine that folded and glued paper to create the flat-bottomed brown paper bags still used in grocery stores today." },
    { id: 'telecom', title: "Telecommunications", name: "Dr. Shirley Ann Jackson", image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Dr._Shirley_Ann_Jackson_%2824647318712%29_%28cropped%29.jpg", desc: "Her breakthrough basic scientific research enabled others to invent the portable fax, touch-tone telephone, solar cells, and caller ID." },
    { id: 'raft', title: "Life Raft", name: "Maria Beasley", desc: "Invented a vastly improved life raft that was fireproof, compact, safe, and readily launched, famously used on the Titanic." },
    { id: 'icecream', title: "Ice Cream Maker", name: "Nancy Johnson", desc: "Invented the hand-cranked ice cream freezer in 1843, standardizing the process and making ice cream a common treat." },
    { id: 'heating', title: "Central Heating", name: "Alice Parker", desc: "Invented a gas heating furnace that provided central heating for homes, eliminating the need to burn wood in fireplaces." },
    { id: 'compiler', title: "The Compiler", name: "Grace Hopper", image: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg", desc: "Invented the first compiler for a computer programming language, which led to the development of COBOL." }
];

// Fallback SVG Image Generator (Elegant Silhouette)
function getPlaceholderImage(name) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <rect width="400" height="400" fill="#1a1a1a"/>
        <!-- Golden Silhouette Bust -->
        <circle cx="200" cy="140" r="50" fill="#d4af37"/>
        <path d="M110 400 C110 250 150 220 200 220 C250 220 290 250 290 400" fill="#d4af37"/>
        <!-- Decorative Frame -->
        <rect x="20" y="20" width="360" height="360" fill="none" stroke="#d4af37" stroke-width="4" opacity="0.3"/>
        <text x="200" y="360" font-family="sans-serif" font-weight="bold" font-size="22" fill="#ffffff" text-anchor="middle" letter-spacing="2">HISTORICAL ARCHIVE</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Populate with fallbacks initially for missing ones
allArtifactsData.forEach(item => {
    if (!item.image) {
        item.image = getPlaceholderImage(item.name);
    }
});


// --- Three.js Setup ---
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// BRIGHT AESTHETIC
scene.background = new THREE.Color(0xf4f4f7);
scene.fog = new THREE.FogExp2(0xf4f4f7, 0.02);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.6, 0); 
camera.rotation.order = 'YXZ';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// --- Lighting ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
scene.add(ambientLight);

const fillLight = new THREE.DirectionalLight(0xe0e5ff, 0.4);
fillLight.position.set(-20, 20, -20);
scene.add(fillLight);

// --- Environment ---
const floorGeometry = new THREE.PlaneGeometry(200, 200);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.2, metalness: 0.1 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const gridHelper = new THREE.GridHelper(200, 100, 0xcccccc, 0xeaeaea);
gridHelper.position.y = 0.01;
scene.add(gridHelper);

// --- High Fidelity Procedural 3D Products ---
const artifacts = [];
const interactableObjects = [];
const animatedParts = []; // For items that spin or move

const matGold = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 });
const matDark = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.7 });
const matWhite = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.3 });
const matGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, opacity: 1, metalness: 0.1, roughness: 0.05, ior: 1.5, thickness: 0.2, side: THREE.DoubleSide });
const matWood = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.8 });
const matPaper = new THREE.MeshStandardMaterial({ color: 0xc19a6b, roughness: 0.9 });
const matRed = new THREE.MeshStandardMaterial({ color: 0xaa2222, roughness: 0.6 });
const matRubber = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });

function createPedestal(x, z) {
    const tableGroup = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.5 });
    
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.05, 32), mat);
    top.position.y = 1;
    top.castShadow = true;
    top.receiveShadow = true;
    
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 16), mat);
    leg.position.y = 0.5;
    leg.castShadow = true;
    
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32), mat);
    base.position.y = 0.025;
    base.castShadow = true;
    base.receiveShadow = true;
    
    tableGroup.add(top, leg, base);
    tableGroup.position.set(x, 0, z);
    scene.add(tableGroup);

    const spot = new THREE.SpotLight(0xd4af37, 2, 12, Math.PI/6, 0.5, 1);
    spot.position.set(x, 6, z);
    spot.target = top;
    scene.add(spot);
}

function getMeshForProduct(id) {
    const group = new THREE.Group();
    
    if (id === 'wifi') {
        const radioBox = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.3), matWood);
        const dial1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 16), matGold); dial1.rotation.x=Math.PI/2; dial1.position.set(-0.15, 0, 0.16);
        const dial2 = dial1.clone(); dial2.position.set(0.15, 0, 0.16);
        const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.5), matGold); antenna.position.set(0.2, 0.45, 0);
        group.add(radioBox, dial1, dial2, antenna);
        for(let i=1; i<=3; i++) {
            const arc = new THREE.Mesh(new THREE.TorusGeometry(0.15 * i, 0.01, 8, 32, Math.PI), new THREE.MeshBasicMaterial({color: 0x00aaff}));
            arc.rotation.x = Math.PI/2;
            arc.position.set(0.2, 0.7, 0);
            animatedParts.push({ mesh: arc, type: 'pulse', speed: i });
            group.add(arc);
        }
    } 
    else if (id === 'dishwasher') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), matWhite);
        const doorMat = matGlass.clone(); doorMat.transmission = 0.7;
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.05), doorMat); door.position.set(0, 0, 0.4);
        const rack = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.6), new THREE.MeshStandardMaterial({color: 0xcccccc, wireframe: true})); rack.position.set(0, -0.1, 0);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.05), matDark); arm.position.set(0, -0.3, 0);
        animatedParts.push({ mesh: arm, type: 'spin_y', speed: 2 });
        group.add(body, door, rack, arm);
        for(let i=0; i<6; i++) {
            const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 32), matWhite);
            plate.rotation.x = Math.PI/2; plate.position.set(-0.25 + (i*0.1), 0, 0);
            group.add(plate);
        }
    }
    else if (id === 'wipers') {
        const windshield = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.6, 32, 1, false, -Math.PI/4, Math.PI/2), matGlass);
        windshield.rotation.x = Math.PI/2;
        const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.4, 0.02), matRubber); wiper.position.set(0, 0.2, 0); 
        const wiperGroup = new THREE.Group(); wiperGroup.add(wiper);
        wiperGroup.position.set(0, -0.3, 0.95);
        animatedParts.push({ mesh: wiperGroup, type: 'wipe', speed: 2 });
        group.add(windshield, wiperGroup);
    }
    else if (id === 'kevlar') {
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 16), matDark);
        torso.scale.set(1, 1, 0.5);
        const hexGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.01, 6);
        const vestGroup = new THREE.Group();
        for(let i=0; i<6; i++) {
            for(let j=0; j<8; j++) {
                const hex = new THREE.Mesh(hexGeo, matGold); hex.rotation.x = Math.PI/2;
                hex.position.set((i-2.5)*0.09, (j-3.5)*0.08, 0.16);
                vestGroup.add(hex);
            }
        }
        group.add(torso, vestGroup);
    }
    else if (id === 'cctv') {
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), matWhite); bracket.position.set(0, 0.2, -0.2);
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.4), matWhite); body.rotation.x = -Math.PI/6;
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 32), matDark); lens.rotation.x = Math.PI/2; lens.position.set(0, 0, 0.22); body.add(lens);
        const led = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), new THREE.MeshBasicMaterial({color: 0xff0000})); led.position.set(0, 0.05, 0.26); body.add(led);
        animatedParts.push({ mesh: body, type: 'scan', speed: 0.5 });
        group.add(bracket, body);
    }
    else if (id === 'cookie') {
        const dough = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 32), new THREE.MeshStandardMaterial({color: 0xddb882, roughness: 0.9}));
        // displacement simulation with random scale
        dough.scale.set(1, 1, 0.9 + Math.random()*0.2);
        group.add(dough);
        for(let i=0; i<15; i++) {
            const chip = new THREE.Mesh(new THREE.SphereGeometry(0.03 + Math.random()*0.02, 8, 8), new THREE.MeshStandardMaterial({color: 0x3e2723}));
            chip.position.set((Math.random()-0.5)*0.45, 0.04, (Math.random()-0.5)*0.45);
            group.add(chip);
        }
    }
    else if (id === 'monopoly') {
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.02, 0.8), matWhite);
        const grid = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.03, 0.7), new THREE.MeshStandardMaterial({color: 0xdddddd, wireframe: true}));
        const dice1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), matRed); dice1.position.set(-0.1, 0.05, 0); dice1.rotation.y = Math.PI/4;
        const dice2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), matWhite); dice2.position.set(0.1, 0.05, 0.1); dice2.rotation.y = Math.PI/3;
        const house1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), new THREE.MeshStandardMaterial({color: 0x00aa00})); house1.position.set(0.3, 0.04, 0.3);
        const house2 = house1.clone(); house2.position.set(0.2, 0.04, 0.3);
        group.add(board, grid, dice1, dice2, house1, house2);
    }
    else if (id === 'syringe') {
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 16), matGlass);
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 16), matDark); flange.position.y = 0.2;
        const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 16), matWhite); plunger.position.y = 0.3;
        const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 16), matRubber); stopper.position.y = 0.05;
        const thumbRing = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 16), matDark); thumbRing.position.y = 0.55;
        const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 16), new THREE.MeshPhysicalMaterial({color: 0x00aaff, transmission: 0.8, opacity: 1})); liquid.position.y = -0.1;
        const needleBase = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.08, 16), matWhite); needleBase.position.y = -0.24; needleBase.rotation.x = Math.PI;
        const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.2, 8), matGold); needle.position.y = -0.38;
        group.add(barrel, flange, plunger, stopper, thumbRing, liquid, needleBase, needle);
    }
    else if (id === 'coffee') {
        const carafe = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.4, 32), matGlass);
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 16, 32, Math.PI), matDark); handle.rotation.z = Math.PI/2; handle.position.set(-0.25, 0, 0);
        const dripper = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.3, 32, 1, true), matWhite); dripper.rotation.x = Math.PI; dripper.position.y = 0.35;
        const filter = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 32, 1, true), new THREE.MeshStandardMaterial({color: 0xddccaa})); filter.rotation.x = Math.PI; filter.position.y = 0.36;
        const drop = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), new THREE.MeshBasicMaterial({color: 0x4a2e00})); drop.position.y = 0.1;
        animatedParts.push({ mesh: drop, type: 'drop', speed: 1 });
        group.add(carafe, handle, dripper, filter, drop);
    }
    else if (id === 'saw') {
        const table = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.6), matWood);
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 16), matDark); motor.rotation.z = Math.PI/2; motor.position.set(0, 0.2, 0);
        const bladeGroup = new THREE.Group();
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.01, 32), matGold); bladeGroup.add(disc);
        for(let i=0; i<24; i++) {
            const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 3), matGold);
            const angle = (i/24) * Math.PI*2;
            tooth.position.set(Math.cos(angle)*0.26, 0, Math.sin(angle)*0.26);
            tooth.rotation.y = -angle + Math.PI/2;
            bladeGroup.add(tooth);
        }
        bladeGroup.rotation.x = Math.PI/2; bladeGroup.position.set(0, 0.35, 0);
        animatedParts.push({ mesh: bladeGroup, type: 'spin_x', speed: 10 });
        group.add(table, motor, bladeGroup);
    }
    else if (id === 'bag') {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.3), matPaper);
        // add folds
        const foldLine1 = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.6, 0.01), matDark); foldLine1.position.set(-0.2, 0, -0.15);
        const foldLine2 = foldLine1.clone(); foldLine2.position.set(0.2, 0, -0.15);
        const bottomFold = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.02), matPaper); bottomFold.position.set(0, -0.25, 0.15); bottomFold.rotation.x = Math.PI/8;
        group.add(bag, foldLine1, foldLine2, bottomFold);
    }
    else if (id === 'telecom') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.4), matWhite);
        const keypad = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.2), matDark); keypad.position.set(0, 0.06, 0.05);
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 16), matDark); handle.rotation.z = Math.PI/2; handle.position.set(0, 0.15, -0.1);
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), matDark); ear.position.set(-0.2, 0.15, -0.1);
        const mouth = ear.clone(); mouth.position.set(0.2, 0.15, -0.1);
        const wire = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.01, 8, 16, Math.PI), matDark); wire.position.set(0.3, 0.05, 0); wire.rotation.y = Math.PI/2;
        group.add(base, keypad, handle, ear, mouth, wire);
    }
    else if (id === 'raft') {
        const raft = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.15, 16, 32), matRed); raft.rotation.x = Math.PI/2;
        const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.02, 32), matDark); floor.position.y = -0.05;
        const rope = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.01, 8, 32), matWhite); rope.rotation.x = Math.PI/2;
        const paddle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8), matWood); paddle.rotation.z = Math.PI/4; paddle.position.set(0, 0.1, 0);
        group.add(raft, floor, rope, paddle);
    }
    else if (id === 'icecream') {
        const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.6, 16), matWood);
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.02, 8, 16), matDark); ring1.rotation.x = Math.PI/2; ring1.position.y = 0.15;
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.02, 8, 16), matDark); ring2.rotation.x = Math.PI/2; ring2.position.y = -0.15;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.05, 16), matDark); lid.position.y = 0.3;
        const crankBox = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), matGold); crankBox.position.y = 0.35;
        const crankArm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.02), matGold); crankArm.position.set(0.15, 0.4, 0);
        const crankHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 8), matWood); crankHandle.position.set(0.3, 0.45, 0);
        const crankGroup = new THREE.Group(); crankGroup.add(crankArm, crankHandle);
        crankGroup.position.set(0, 0, 0); // origin is center, we spin around y
        animatedParts.push({ mesh: crankGroup, type: 'spin_y', speed: -3 });
        group.add(bucket, ring1, ring2, lid, crankBox, crankGroup);
    }
    else if (id === 'heating') {
        const furnace = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.5), matDark);
        for(let i=0; i<4; i++) {
            const vent = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.55), matGold);
            vent.position.y = 0.2 - (i*0.1);
            group.add(vent);
        }
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 16), matGold); pipe.position.set(0.3, 0.2, 0); pipe.rotation.z = Math.PI/2;
        group.add(furnace, pipe);
    }
    else if (id === 'compiler') {
        const rack = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.5), matDark);
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), matWhite); panel.position.set(0, -0.2, 0.26);
        const tape1 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 32), matGold); tape1.rotation.x = Math.PI/2; tape1.position.set(-0.15, 0.3, 0.26);
        const tape2 = tape1.clone(); tape2.position.set(0.15, 0.3, 0.26);
        animatedParts.push({ mesh: tape1, type: 'spin_z', speed: 2 });
        animatedParts.push({ mesh: tape2, type: 'spin_z', speed: 2 });
        group.add(rack, panel, tape1, tape2);
        for(let i=0; i<15; i++) {
            const light = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), new THREE.MeshBasicMaterial({color: 0x00ff00}));
            light.position.set(-0.2 + Math.random()*0.4, -0.4 + Math.random()*0.4, 0.28);
            animatedParts.push({ mesh: light, type: 'blink', speed: Math.random()*5 });
            group.add(light);
        }
    }
    
    group.userData = { id: id };
    return group;
}

// --- Layout: 2 Concentric Circles ---
const ringsConfig = [
    { count: 6, radius: 8 },
    { count: 10, radius: 16 }
];

let currentRingIndex = 0;
let placedInRing = 0;

allArtifactsData.forEach((data, index) => {
    if (placedInRing >= ringsConfig[currentRingIndex].count) {
        currentRingIndex++;
        placedInRing = 0;
    }
    
    const angle = (placedInRing / ringsConfig[currentRingIndex].count) * Math.PI * 2;
    const r = ringsConfig[currentRingIndex].radius;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r; 
    
    createPedestal(x, z);
    
    const meshGroup = getMeshForProduct(data.id);
    
    const tableSurfaceY = 1.05; 
    const box = new THREE.Box3().setFromObject(meshGroup);
    const lowestPointOffset = box.min.y; 
    const perfectY = tableSurfaceY - lowestPointOffset;
    
    meshGroup.position.set(x, perfectY, z);
    meshGroup.userData.baseY = perfectY;
    
    meshGroup.traverse((child) => {
        if (child.isMesh && child.material !== matGlass) child.castShadow = true;
    });

    scene.add(meshGroup);
    artifacts.push({ mesh: meshGroup });
    
    const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 2, 1.5),
        new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.set(x, perfectY + 0.5, z);
    hitBox.userData = { id: data.id };
    scene.add(hitBox);
    interactableObjects.push(hitBox);

    placedInRing++;
});

// --- Movement & Mouse Look ---
const keys = { w: false, a: false, s: false, d: false, arrowup: false, arrowdown: false, arrowleft: false, arrowright: false };
const moveSpeed = 0.15; 
let isViewingArtifact = false;
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };

window.addEventListener('keydown', (e) => {
    if(keys.hasOwnProperty(e.key.toLowerCase())) keys[e.key.toLowerCase()] = true;
});
window.addEventListener('keyup', (e) => {
    if(keys.hasOwnProperty(e.key.toLowerCase())) keys[e.key.toLowerCase()] = false;
});

// Prevent movement keys from getting stuck when window loses focus
window.addEventListener('blur', () => {
    for (let k in keys) {
        keys[k] = false;
    }
});

renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.offsetX, y: e.offsetY };
});
window.addEventListener('mouseup', () => {
    isDragging = false;
});

function updateMovement() {
    if (isViewingArtifact) return; 

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0; 
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(camera.up, forward).normalize();

    const moveVector = new THREE.Vector3(0, 0, 0);

    if (keys.w || keys.arrowup) moveVector.add(forward);
    if (keys.s || keys.arrowdown) moveVector.sub(forward);
    if (keys.a || keys.arrowleft) moveVector.add(right);
    if (keys.d || keys.arrowright) moveVector.sub(right);

    if (moveVector.lengthSq() > 0) {
        moveVector.normalize().multiplyScalar(moveSpeed);
        
        // Calculate next position
        const nextPosition = camera.position.clone().add(moveVector);
        
        // Soft boundary check - smoothly clamp distance instead of stopping abruptly
        if (nextPosition.length() > 30) {
            nextPosition.normalize().multiplyScalar(30);
        }
        
        camera.position.copy(nextPosition);
    }
}


// --- Interaction / Raycasting ---
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const modal = document.getElementById('info-modal');
const closeBtn = document.getElementById('close-btn');
const mainHeader = document.getElementById('main-header');
const artifactTitle = document.getElementById('artifact-title');
const artifactName = document.getElementById('artifact-name');
const artifactDesc = document.getElementById('artifact-desc');
const artifactImage = document.getElementById('artifact-image');

window.addEventListener('click', onMouseClick);
window.addEventListener('mousemove', onMouseMove);

function onMouseMove(event) {
    if (isViewingArtifact) return;

    if (isDragging) {
        const deltaMove = {
            x: event.offsetX - previousMousePosition.x,
            y: event.offsetY - previousMousePosition.y
        };

        const euler = new THREE.Euler(0, 0, 0, 'YXZ');
        euler.setFromQuaternion(camera.quaternion);
        euler.y -= deltaMove.x * 0.005;
        euler.x -= deltaMove.y * 0.005;
        euler.x = Math.max(-Math.PI/2 + 0.1, Math.min(Math.PI/2 - 0.1, euler.x));
        camera.quaternion.setFromEuler(euler);
        previousMousePosition = { x: event.offsetX, y: event.offsetY };
    }

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactableObjects);
    
    if (intersects.length > 0) {
        document.body.style.cursor = 'pointer';
    } else {
        document.body.style.cursor = isDragging ? 'grabbing' : 'default';
    }
}

function onMouseClick(event) {
    if (isViewingArtifact) return;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactableObjects);

    if (intersects.length > 0) {
        const id = intersects[0].object.userData.id;
        viewArtifact(id, intersects[0].object.position);
    }
}

let savedCameraPos = new THREE.Vector3();
let savedCameraRot = new THREE.Euler();

function viewArtifact(id, targetPos) {
    isViewingArtifact = true;
    document.body.style.cursor = 'default';
    isDragging = false; 

    savedCameraPos.copy(camera.position);
    savedCameraRot.copy(camera.rotation);

    const data = allArtifactsData.find(a => a.id === id);
    artifactTitle.textContent = data.title;
    artifactName.textContent = data.name;
    artifactDesc.textContent = data.desc;
    artifactImage.src = data.image;

    mainHeader.style.opacity = '0';
    setTimeout(() => modal.classList.remove('hidden'), 300);

    const offset = new THREE.Vector3().copy(targetPos).setY(0).normalize().multiplyScalar(2.5);
    const camPos = new THREE.Vector3().copy(targetPos).sub(offset);
    camPos.y += 0.5;

    gsap.to(camera.position, {
        x: camPos.x,
        y: camPos.y,
        z: camPos.z,
        duration: 1.5,
        ease: "power3.inOut",
        onUpdate: () => camera.lookAt(targetPos)
    });
}

closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    setTimeout(() => mainHeader.style.opacity = '1', 500);

    gsap.to(camera.position, {
        x: savedCameraPos.x,
        y: savedCameraPos.y,
        z: savedCameraPos.z,
        duration: 1.5,
        ease: "power3.inOut",
        onComplete: () => isViewingArtifact = false
    });

    gsap.to(camera.rotation, {
        x: savedCameraRot.x,
        y: savedCameraRot.y,
        z: savedCameraRot.z,
        duration: 1.5,
        ease: "power3.inOut"
    });
});

// --- Render Loop ---
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    // Hover entire groups
    artifacts.forEach((item, index) => {
        // Stop global rotation so we can see the models clearly from the front
        // item.mesh.rotation.y += 0.005; 
        
        // Face the center of the room initially
        item.mesh.lookAt(0, item.mesh.position.y, 0);
        
        item.mesh.position.y = item.mesh.userData.baseY + Math.sin(time * 2 + index) * 0.05;
    });

    // Animate specific moving parts
    animatedParts.forEach(part => {
        if (part.type === 'spin_y') {
            part.mesh.rotation.y += part.speed * 0.01;
        } else if (part.type === 'spin_x') {
            part.mesh.rotation.x += part.speed * 0.01;
        } else if (part.type === 'spin_z') {
            part.mesh.rotation.z += part.speed * 0.01;
        } else if (part.type === 'wipe') {
            part.mesh.rotation.z = Math.sin(time * part.speed) * (Math.PI/3);
        } else if (part.type === 'scan') {
            part.mesh.rotation.y = Math.sin(time * part.speed) * (Math.PI/4);
        } else if (part.type === 'pulse') {
            part.mesh.scale.setScalar(1 + Math.sin(time * part.speed)*0.05);
        } else if (part.type === 'blink') {
            part.mesh.material.color.setHex(Math.sin(time * part.speed) > 0 ? 0x00ff00 : 0x005500);
        } else if (part.type === 'drop') {
            part.mesh.position.y -= part.speed * 0.01;
            if (part.mesh.position.y < -0.1) part.mesh.position.y = 0.1;
        }
    });

    updateMovement();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

window.onload = () => {
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 1000);
    }, 500);
    animate();
};
