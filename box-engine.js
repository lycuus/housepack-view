import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const MATERIAL_PRESETS = {
    karton: {
        key: 'karton',
        label: 'Karton Coklat',
        sub: 'Kraft / Corrugated',
        outer: 0xc49a6c,
        inner: 0xb08455,
        edge: 0x6f4e2e,
        roughness: 0.88,
        thickness: 0.032,
        specLabel: 'Corrugated E-Flute / Kraft',
        desc: 'Karton bergelombang kokoh untuk pengiriman & beban sedang-berat.'
    },
    ivory: {
        key: 'ivory',
        label: 'Ivory',
        sub: 'Karton Putih Halus',
        outer: 0xf8f8f6,
        inner: 0xe8e5de,
        edge: 0x94a3b8,
        roughness: 0.58,
        thickness: 0.020,
        specLabel: 'Karton Ivory 200–300 gsm',
        desc: 'Putih bersih higienis, cocok untuk box nasi, parfum, & paper box.'
    },
    hardbox: {
        key: 'hardbox',
        label: 'Hardbox Putih',
        sub: 'Rigid Board Tebal',
        outer: 0xffffff,
        inner: 0xe6ebf2,
        edge: 0x64748b,
        roughness: 0.45,
        thickness: 0.052,
        specLabel: 'Rigid Greyboard 2 mm Lapis Putih',
        desc: 'Kotak keras & tebal seperti kotak piala, penghargaan, dan hampers mewah.'
    },
    paper_kraft: {
        key: 'paper_kraft',
        label: 'Paper Kraft',
        sub: 'Kertas Kraft (Coklat/Putih)',
        outer: 0xd4b08c,
        inner: 0xc49a6c,
        edge: 0x8b5a2b,
        roughness: 0.75,
        thickness: 0.015,
        specLabel: 'Kraft Paper 120–150 gsm',
        desc: 'Kertas kraft fleksibel dengan pilihan warna coklat natural atau putih.'
    }
};

export const BOX_MODELS = [
    // ===== 8 MODEL REFERENSI 3D HASIL REVISI =====
    {
        id: 'rsc-box',
        name: 'Master Box (Kraft)',
        tag: 'Master Box / Ekspedisi',
        desc: 'Karton box standar (RSC 0201) dengan 4 penutup atas dan bawah. Paling umum digunakan untuk pengiriman ekspedisi dan pengepakan barang.',
        defaultDims: { l: 40, w: 32, h: 27 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        reference3D: 'https://www.pacdora.com/mockup-detail/cartons-0201-mockup-200010?handoff=51bafee0-1779-4453-b995-d281483e425a&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-cartons-0201-dieline-200010?id=73509274',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="18" y="22" width="28" height="20" fill="#e2e8f0"/><rect x="18" y="10" width="14" height="12" fill="#f8fafc"/><rect x="32" y="10" width="14" height="12" fill="#f8fafc"/><rect x="18" y="42" width="14" height="12" fill="#f8fafc"/><rect x="32" y="42" width="14" height="12" fill="#f8fafc"/><rect x="10" y="22" width="8" height="20" fill="#f8fafc"/><rect x="46" y="22" width="8" height="20" fill="#f8fafc"/></svg>`
    },
    {
        id: 'mailer-box',
        name: 'Box Sepatu (Kraft)',
        tag: 'Kraft / Sepatu',
        desc: 'Box sepatu flip-top mailer dengan dinding depan ganda dan penutup telinga pengunci yang kokoh, standar untuk box sepatu dan apparel.',
        defaultDims: { l: 33, w: 25, h: 12 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        reference3D: 'https://www.pacdora.com/mockup-detail/flip-top-boxes-mailer-mockup-150010?handoff=4668d9a3-8448-4763-96c5-24b9a7f463a4&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-flip-top-boxes-mailer-dieline-150010?id=73509696',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/><rect x="20" y="8" width="24" height="16" fill="#f8fafc"/><path d="M22 4h20l-2 4H24l-2-4z" fill="#cbd5e1"/><rect x="10" y="24" width="10" height="16" fill="#f8fafc"/><rect x="44" y="24" width="10" height="16" fill="#f8fafc"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="20" y="50" width="24" height="8" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'snap-lock',
        name: 'Box Parfum (Ivory & Kraft)',
        tag: 'Parfum / Tuck End Snap Lock',
        desc: 'Kotak parfum tuck end dengan bagian bawah auto-bottom snap lock yang mengunci otomatis saat dirakit. Rapi dan aman untuk produk botol/kosmetik.',
        defaultDims: { l: 8, w: 5, h: 15 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        reference3D: 'https://www.pacdora.com/mockup-detail/tuck-end-boxes-auto-bottome-snap-lock-mockup-102010?handoff=7b7bb2c5-c0f1-4f19-b826-febb97ecd2c5&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-tuck-end-boxes-auto-bottome-snap-lock-dieline-102010?id=73510946',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="10" height="22" fill="#f8fafc"/><rect x="20" y="18" width="14" height="22" fill="#e2e8f0"/><rect x="34" y="18" width="10" height="22" fill="#f8fafc"/><rect x="44" y="18" width="14" height="22" fill="#f1f5f9"/><rect x="20" y="8" width="14" height="10" fill="#f8fafc"/><path d="M10 40h10l2 9h-10zM20 40h14l-2 12H22zM34 40h10l-2 9h-6zM44 40h14l-3 11H47z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'dus-nasi',
        name: 'Kotak Nasi (Ivory)',
        tag: 'Food / Kotak Nasi',
        desc: 'Kotak nasi lipat self-locking dengan kuncian sudut dan lidah pengunci depan. Ideal untuk kemasan makanan, catering, dan takeaway.',
        defaultDims: { l: 20, w: 20, h: 7 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        reference3D: 'https://www.pacdora.com/mockup-detail/self-locking-flip-top-and-front-tuck-box-mockup-120257?handoff=8b1665e4-525e-41dc-b3ac-6d37949001e2&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/self-locking-flip-top-and-front-tuck-box-dieline-120257?id=73511204',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="22" width="24" height="18" fill="#e2e8f0"/><rect x="20" y="10" width="24" height="12" fill="#f8fafc"/><rect x="22" y="4" width="20" height="6" rx="1.5" fill="#cbd5e1"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="10" y="22" width="10" height="18" fill="#f8fafc"/><rect x="44" y="22" width="10" height="18" fill="#f8fafc"/><rect x="12" y="16" width="8" height="6" stroke-dasharray="2 1.5"/><rect x="44" y="16" width="8" height="6" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'window-bread-box',
        name: 'Kotak Kue Jendela (Ivory & Kraft)',
        tag: 'Bakery / Kue Jendela',
        desc: 'Kotak kue flip-top dengan jendela transparan di bagian depan untuk menampilkan produk. Cocok untuk kue, pastry, dan bakery.',
        defaultDims: { l: 25, w: 15, h: 10 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        reference3D: 'https://www.pacdora.com/mockup-detail/flip-top-boxes-with-window-mockup-150301?handoff=cf78b0d6-6194-49e3-b4ba-199dfa17b7c0&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-flip-top-boxes-with-window-dieline-150301?id=73511391',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="44" height="28" fill="#e2e8f0"/><rect x="10" y="10" width="44" height="8" fill="#f8fafc"/><rect x="18" y="22" width="28" height="16" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'square-gift-box',
        name: 'Hardbox Penghargaan (Hardbox)',
        tag: 'Hardbox / Penghargaan',
        desc: 'Hardbox rigid dengan tutup atas terpisah, kaku dan mewah untuk kotak piala, penghargaan, plakat, dan hampers.',
        defaultDims: { l: 25, w: 20, h: 8 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        reference3D: 'https://www.pacdora.com/mockup-detail/perfume-box-with-lid-mockup-16001002?handoff=6b464702-0d14-4f5f-8cab-8c336ab76695&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/perfume-box-with-lid-dieline-16001002?id=73511657',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#cbd5e1"/><path d="M24 22v-8h16v8" fill="#cbd5e1"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'square-cake-box',
        name: 'Hardbox Souvenir (Kraft & Hardbox)',
        tag: 'Hardbox / Souvenir',
        desc: 'Hardbox souvenir model tray box snap-on dengan tutup yang rapi dan kokoh, cocok untuk gift set, souvenir, dan hampers.',
        defaultDims: { l: 22, w: 14, h: 6 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'karton', 'ivory'],
        reference3D: 'https://www.pacdora.com/mockup-detail/tray-boxes-snap-on-mockup-128060?handoff=12a5fc5a-fa7a-4cd0-abe0-20a4b6cd7d58&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-tray-boxes-snap-on-dieline-128060',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#f8fafc"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/><path d="M14 22l6 4v-4" fill="#cbd5e1"/><path d="M50 22l-6 4v-4" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'tote-bag-karton',
        name: 'Paperbag (Kraft & Ivory)',
        tag: 'Paper Bag / Tote',
        desc: 'Paperbag / tote bag kertas dengan pegangan (handle) di bagian atas, tersedia warna kraft natural maupun ivory putih. Praktis untuk retail dan hampers.',
        defaultDims: { l: 20, w: 10, h: 25 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton', 'ivory'],
        reference3D: 'https://www.pacdora.com/mockup-detail/tote-bags-hands-free-mockup-220040?handoff=99dda434-446b-45dd-82d1-21070d8239c0&from_dieline_preview=1',
        referenceSheet: 'https://www.pacdora.com/dielines-detail/custom-dimensions-tote-bags-hands-free-dieline-220040',
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="16" y="24" width="32" height="24" fill="#e2e8f0"/><path d="M24 24v-8a8 8 0 0 1 16 0v8" stroke="#cbd5e1" stroke-width="3" fill="none"/><rect x="16" y="14" width="32" height="10" fill="#f8fafc"/><rect x="8" y="24" width="8" height="24" fill="#f8fafc"/><rect x="48" y="24" width="8" height="24" fill="#f8fafc"/></svg>`
    }
];

function smoothRange(t, start, end) {
    if (t <= start) return 0;
    if (t >= end) return 1;
    const x = (t - start) / (end - start);
    return x * x * (3 - 2 * x);
}

function makePanelLabel(text, { width = 256, height = 96, fontSize = 38, color = '#4a3422', outline = 'rgba(255,248,235,0.9)' } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    ctx.font = `700 ${fontSize}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 7;
    ctx.strokeText(text, width / 2, height / 2 + 1);
    ctx.fillStyle = color;
    ctx.fillText(text, width / 2, height / 2 + 1);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: true });
    return { texture, material };
}

function addLabelToPanel(panelMesh, text, opts = {}) {
    if (!panelMesh || !text) return null;
    const { texture, material } = makePanelLabel(text, opts);
    material.polygonOffset = true;
    material.polygonOffsetFactor = -2;
    material.polygonOffsetUnits = -2;
    let planeW = opts.planeW;
    let planeH = opts.planeH;
    if ((!planeW || !planeH) && opts.scale) {
        planeW = opts.scale[0] * 0.78;
        planeH = opts.scale[1] * 0.78;
    }
    planeW = planeW || 0.8;
    planeH = planeH || 0.28;
    const geo = new THREE.PlaneGeometry(planeW, planeH);
    const mesh = new THREE.Mesh(geo, material);
    mesh.name = 'panel-label';
    mesh.userData.isPanelLabel = true;
    const thickness = (panelMesh.geometry && panelMesh.geometry.parameters && panelMesh.geometry.parameters.height) ? panelMesh.geometry.parameters.height : 0.03;
    const yOffset = (opts.yOffset !== undefined) ? opts.yOffset : (thickness / 2 + 0.002);
    mesh.position.set(0, yOffset, 0);
    mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = 10;
    panelMesh.add(mesh);
    if (panelMesh.userData) {
        if (!panelMesh.userData._labelResources) panelMesh.userData._labelResources = [];
        panelMesh.userData._labelResources.push(texture, material, geo);
    }
    return mesh;
}

export function createPackagingViewport(container, opts = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        42,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
    );
    const defaultCam = opts.cameraPos || [3.8, 3.4, 4.6];
    camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.2, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd6cbb8, 1.05);
    scene.add(hemiLight);

    const mainLight = new THREE.DirectionalLight(0xfffaf0, 1.35);
    mainLight.position.set(4, 7, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 20;
    mainLight.shadow.camera.left = -4;
    mainLight.shadow.camera.right = 4;
    mainLight.shadow.camera.top = 4;
    mainLight.shadow.camera.bottom = -4;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.45);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.04;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    let activeAssembly = null;
    const disposableResources = [];
    const trackResource = (res) => {
        disposableResources.push(res);
        return res;
    };

    function clearAssembly() {
        if (activeAssembly) {
            activeAssembly.root.traverse((obj) => {
                if (obj.name === 'panel-label') {
                    if (obj.material && obj.material.map) obj.material.map.dispose();
                    if (obj.material) obj.material.dispose();
                    if (obj.geometry) obj.geometry.dispose();
                }
            });
            scene.remove(activeAssembly.root);
            activeAssembly = null;
        }
        while (disposableResources.length > 0) {
            const res = disposableResources.pop();
            if (res && typeof res.dispose === 'function') res.dispose();
        }
    }

    function createMaterials(materialKey) {
        const preset = MATERIAL_PRESETS[materialKey] || MATERIAL_PRESETS.karton;
        const outerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.outer,
            roughness: preset.roughness,
            metalness: 0.03
        }));
        const innerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.inner,
            roughness: Math.min(preset.roughness + 0.08, 1),
            metalness: 0.02
        }));
        const edgeMat = trackResource(new THREE.LineBasicMaterial({
            color: preset.edge,
            transparent: true,
            opacity: 0.65
        }));
        return { outerMat, innerMat, edgeMat, preset };
    }

    function labelScaleForPanel(w, d) {
        const base = Math.max(0.55, Math.min(1.6, Math.min(w, d) * 0.9));
        return [base, base * 0.38, 1];
    }

    function makeCardboardPanel(width, depth, thickness, mats, showCreaseLines) {
        const geo = trackResource(new THREE.BoxGeometry(width, thickness, depth));
        const mesh = new THREE.Mesh(geo, [
            mats.innerMat, mats.innerMat, mats.outerMat, mats.innerMat, mats.innerMat, mats.innerMat
        ]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edgesGeo = trackResource(new THREE.EdgesGeometry(geo));
        const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
        lines.name = 'panel-edge';
        lines.visible = showCreaseLines;
        mesh.add(lines);
        return mesh;
    }

    function attachFlap(parentNode, parentW, parentD, childW, childD, edge, thickness, mats, showCreaseLines) {
        const pivot = new THREE.Group();
        const mesh = makeCardboardPanel(childW, childD, thickness, mats, showCreaseLines);

        if (edge === 'front') {
            pivot.position.set(0, 0, parentD / 2);
            mesh.position.set(0, 0, childD / 2);
        } else if (edge === 'back') {
            pivot.position.set(0, 0, -parentD / 2);
            mesh.position.set(0, 0, -childD / 2);
        } else if (edge === 'right') {
            pivot.position.set(parentW / 2, 0, 0);
            mesh.position.set(childW / 2, 0, 0);
        } else if (edge === 'left') {
            pivot.position.set(-parentW / 2, 0, 0);
            mesh.position.set(-childW / 2, 0, 0);
        }

        pivot.add(mesh);
        parentNode.add(pivot);

        return {
            pivot,
            mesh,
            setFoldAngle(rad) {
                if (edge === 'front') pivot.rotation.x = -rad;
                else if (edge === 'back') pivot.rotation.x = rad;
                else if (edge === 'right') pivot.rotation.z = rad;
                else if (edge === 'left') pivot.rotation.z = -rad;
            }
        };
    }

    function buildBox({ modelId, dims, materialKey = 'karton', showCreaseLines = true, fold = 0.35 }) {
        clearAssembly();

        const scale = 0.1;
        const L = dims.l * scale;
        const W = dims.w * scale;
        const H = dims.h * scale;

        const mats = createMaterials(materialKey);
        const t = mats.preset.thickness;
        const root = new THREE.Group();
        let updateFn = () => {};
        let flatW = dims.l + dims.h * 2;
        let flatH = dims.w * 2 + dims.h * 2;

        const addF = (p, pw, pd, cw, cd, edge) =>
            attachFlap(p, pw, pd, cw, cd, edge, t, mats, showCreaseLines);

        if (modelId === 'rsc-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const topF_Long = addF(frontWall.mesh, L, H, L, W * 0.5, 'back');
            const topB_Long = addF(backWall.mesh, L, H, L, W * 0.5, 'back');
            const topL_Short = addF(leftWall.mesh, H, W, W * 0.5, H, 'back');
            const topR_Short = addF(rightWall.mesh, H, W, W * 0.5, H, 'back');
            addLabelToPanel(topF_Long.mesh, 'Tutup', { scale: labelScaleForPanel(L, W*0.5) });
            const botF_Long = addF(frontWall.mesh, L, H, L, W * 0.5, 'front');
            const botB_Long = addF(backWall.mesh, L, H, L, W * 0.5, 'front');
            const botL_Short = addF(leftWall.mesh, H, W, W * 0.5, H, 'front');
            const botR_Short = addF(rightWall.mesh, H, W, W * 0.5, H, 'front');
            flatW = (dims.l + dims.w) * 2 + 4;
            flatH = dims.h * 2 + dims.w * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pFlaps = smoothRange(p, 0.4, 0.95);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topF_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                topB_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                topL_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                topR_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                botF_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                botB_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                botL_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                botR_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                const pStand = smoothRange(p, 0.2, 0.9);
                root.rotation.x = pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2);
            };
        } else if (modelId === 'tote-bag-karton' || modelId === 'craft-tote-bag' || modelId === 'arc-holes-tote-bag' || modelId === 'rectangle-gift-bag') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const lidFront = addF(frontWall.mesh, L, H, L, W * 0.45, 'back');
            const lidBack = addF(backWall.mesh, L, H, L, W * 0.45, 'back');
            const handleL = addF(leftWall.mesh, H, W, H * 0.8, W * 0.6, 'back');
            const handleR = addF(rightWall.mesh, H, W, H * 0.8, W * 0.6, 'back');
            flatW = dims.l + dims.w * 2 + dims.h * 2 + 4;
            flatH = dims.h + dims.w * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.45);
                const pLid = smoothRange(p, 0.3, 0.75);
                const pHandle = smoothRange(p, 0.6, 1.0);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                lidFront.setFoldAngle(pLid * (Math.PI / 2));
                lidBack.setFoldAngle(pLid * (Math.PI / 2));
                handleL.setFoldAngle(pHandle * (Math.PI / 2));
                handleR.setFoldAngle(pHandle * (Math.PI / 2));
            };
        } else if (modelId === 'mailer-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const earDepth = Math.min(H * 0.85, W * 0.35);
            const leftEarF = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const leftEarB = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const rightEarF = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const rightEarB = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const frontOuter = addF(root, L, W, L, H, 'front');
            const frontTopStrip = addF(frontOuter.mesh, L, H, L, t * 2.1, 'front');
            const frontInner = addF(frontTopStrip.mesh, L, t * 2.1, L * 0.98, H * 0.94, 'front');
            addLabelToPanel(frontOuter.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const backWall = addF(root, L, W, L, H, 'back');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const tuckFlap = addF(topLid.mesh, L, W, L * 0.95, H * 0.72, 'back');
            const lidWingL = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'left');
            const lidWingR = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'right');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W) });
            flatW = dims.l + dims.h * 4;
            flatH = dims.w * 2 + dims.h * 3;
            updateFn = (p) => {
                const pSide = smoothRange(p, 0.0, 0.45);
                const pEar = smoothRange(p, 0.15, 0.55);
                const pFront = smoothRange(p, 0.25, 0.65);
                const pFrontRoll = smoothRange(p, 0.45, 0.80);
                const pBack = smoothRange(p, 0.08, 0.48);
                const pLid = smoothRange(p, 0.52, 0.90);
                const pTuck = smoothRange(p, 0.72, 1.0);
                leftWall.setFoldAngle(pSide * (Math.PI / 2));
                rightWall.setFoldAngle(pSide * (Math.PI / 2));
                leftEarF.setFoldAngle(pEar * (Math.PI / 2));
                leftEarB.setFoldAngle(pEar * (Math.PI / 2));
                rightEarF.setFoldAngle(pEar * (Math.PI / 2));
                rightEarB.setFoldAngle(pEar * (Math.PI / 2));
                frontOuter.setFoldAngle(pFront * (Math.PI / 2));
                frontTopStrip.setFoldAngle(pFrontRoll * (Math.PI / 2));
                frontInner.setFoldAngle(pFrontRoll * (Math.PI / 2));
                backWall.setFoldAngle(pBack * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                tuckFlap.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingL.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingR.setFoldAngle(pTuck * (Math.PI / 2));
            };
        } else if (modelId === 'shoe-box' || modelId === 'tutup-dasar') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * 0.88;
            const lidH = H * 0.52;
            const lidL = L + t * 3.2;
            const lidW = W + t * 3.2;
            const basePanel = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            baseGroup.add(basePanel);
            addLabelToPanel(basePanel, 'Alas', { scale: labelScaleForPanel(L, W) });
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');
            addLabelToPanel(bF.mesh, 'Depan', { scale: labelScaleForPanel(L, baseH) });
            const lidPanel = makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines);
            lidGroup.add(lidPanel);
            addLabelToPanel(lidPanel, 'Tutup', { scale: labelScaleForPanel(lidL, lidW) });
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');
            flatW = dims.l * 2 + dims.h * 3 + 4;
            flatH = dims.w + dims.h * 2;
            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));
                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                lidGroup.position.y = pFlip * (baseH + 0.35) - pClose * 0.28;
            };
        } else if (modelId === 'snap-lock' || modelId === 'straight-tuck' || modelId === 'reverse-tuck') {
            const base = makeCardboardPanel(L, H, t, mats, showCreaseLines);
            root.add(base);
            const panelRight = addF(root, L, H, W, H, 'right');
            const panelFront = addF(panelRight.mesh, W, H, L, H, 'right');
            const panelLeft = addF(root, L, H, W, H, 'left');
            addLabelToPanel(panelFront.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.25, L * 0.2), H * 0.94, 'left');
            const dustH = Math.min(W * 0.6, H * 0.35);
            const topDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'back');
            const topDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'back');
            const topLid = addF(root, L, H, L, W, 'back');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W) });
            let botElements = [];
            if (modelId === 'straight-tuck' || modelId === 'reverse-tuck') {
                const botDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'front');
                const botDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'front');
                const lidParent = modelId === 'straight-tuck' ? root : panelFront.mesh;
                const botLid = addF(lidParent, L, H, L, W, 'front');
                const botTuck = addF(botLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'front');
                addLabelToPanel(botLid.mesh, 'Alas', { scale: labelScaleForPanel(L, W) });
                botElements = [
                    (p) => botDustL.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botDustR.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botLid.setFoldAngle(smoothRange(p, 0.62, 0.92) * (Math.PI / 2)),
                    (p) => botTuck.setFoldAngle(smoothRange(p, 0.80, 1.0) * (Math.PI / 2))
                ];
            } else {
                const bBack = addF(root, L, H, L * 0.94, W * 0.68, 'front');
                const bLeft = addF(panelLeft.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bRight = addF(panelRight.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bFront = addF(panelFront.mesh, L, H, L * 0.94, W * 0.68, 'front');
                addLabelToPanel(bBack.mesh, 'Alas', { scale: labelScaleForPanel(L*0.94, W*0.68) });
                botElements = [
                    (p) => bBack.setFoldAngle(smoothRange(p, 0.42, 0.70) * (Math.PI / 2)),
                    (p) => bLeft.setFoldAngle(smoothRange(p, 0.52, 0.80) * (Math.PI / 2)),
                    (p) => bRight.setFoldAngle(smoothRange(p, 0.56, 0.84) * (Math.PI / 2)),
                    (p) => bFront.setFoldAngle(smoothRange(p, 0.68, 0.96) * (Math.PI / 2))
                ];
            }
            flatW = (dims.l + dims.w) * 2 + 2;
            flatH = dims.h + dims.w * 2 + 4;
            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.5);
                const pGlue = smoothRange(p, 0.15, 0.55);
                const pDust = smoothRange(p, 0.45, 0.78);
                const pTop = smoothRange(p, 0.62, 0.92);
                const pTuck = smoothRange(p, 0.80, 1.0);
                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelFront.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));
                topDustL.setFoldAngle(pDust * (Math.PI / 2));
                topDustR.setFoldAngle(pDust * (Math.PI / 2));
                topLid.setFoldAngle(pTop * (Math.PI / 2));
                topTuck.setFoldAngle(pTuck * (Math.PI / 2));
                botElements.forEach((fn) => fn(p));
                const pStand = smoothRange(p, 0.35, 0.95);
                root.rotation.x = pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2);
            };
        } else if (modelId === 'ampoule-box' || modelId === 'side-buckle-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, H * 0.3, 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W) });
            const botLid = addF(frontWall.mesh, L, H, L, W, 'front');
            const botTuck = addF(botLid.mesh, L, W, L * 0.94, H * 0.3, 'front');
            flatW = dims.l + dims.h * 2 + 2;
            flatH = dims.w * 2 + dims.h * 2;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                topTuck.setFoldAngle(pLid * (Math.PI / 2));
                botLid.setFoldAngle(pLid * (Math.PI / 2));
                botTuck.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'square-cake-box' || modelId === 'window-bread-box' || modelId === 'cake-gift-box' || modelId === 'dus-nasi') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const frontFlap = addF(topLid.mesh, L, W, L, H * 0.5, 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W) });
            flatW = dims.l + dims.h * 2 + 4;
            flatH = dims.w + dims.h * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                frontFlap.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'flat-adhesive-box' || modelId === 'paper-food-tray' || modelId === 'burger-box' || modelId === 'lunch-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const lockFlap = addF(topLid.mesh, L, W, L * 0.8, H * 0.4, 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W) });
            flatW = dims.l + dims.h * 2 + 4;
            flatH = dims.w + dims.h * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                lockFlap.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'perfume-box' || modelId === 'square-gift-box' || modelId === 'luxury-gift-box' || modelId === 'sleeve-tray') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * 0.85;
            const lidH = H * 0.55;
            const lidL = L + t * 2.5;
            const lidW = W + t * 2.5;
            const basePanel = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            baseGroup.add(basePanel);
            addLabelToPanel(basePanel, 'Alas', { scale: labelScaleForPanel(L, W) });
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');
            addLabelToPanel(bF.mesh, 'Depan', { scale: labelScaleForPanel(L, baseH) });
            const lidPanel = makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines);
            lidGroup.add(lidPanel);
            addLabelToPanel(lidPanel, 'Tutup', { scale: labelScaleForPanel(lidL, lidW) });
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');
            flatW = dims.l * 2 + dims.h * 3 + 4;
            flatH = dims.w + dims.h * 2;
            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));
                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                lidGroup.position.y = pFlip * (baseH + 0.35) - pClose * 0.28;
            };
        } else {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines);
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W) });
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H) });
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
            };
        }

        activeAssembly = {
            root,
            updateFold: updateFn,
            flatW: Math.round(flatW),
            flatH: Math.round(flatH),
            dims: { l: L, w: W, h: H }
        };
        scene.add(root);
        activeAssembly.updateFold(fold);

        const targetY = H / 2;
        const deltaY = targetY - controls.target.y;
        controls.target.y = targetY;
        camera.position.y += deltaY;
        controls.update();

        return activeAssembly;
    }

    function setFold(fold) {
        if (activeAssembly) activeAssembly.updateFold(fold);
    }

    function setCreaseVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-edge') obj.visible = visible;
        });
    }

    function setLabelsVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-label') obj.visible = visible;
        });
    }

    function resetCamera() {
        if (!activeAssembly) return;
        const centerY = activeAssembly.dims.h / 2;
        camera.position.set(defaultCam[0], centerY + (defaultCam[1] - 0.2), defaultCam[2]);
        controls.target.set(0, centerY, 0);
        controls.update();
    }

    function captureSnapshot() {
        controls.update();
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
    }

    function handleResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    return {
        buildBox,
        setFold,
        setCreaseVisible,
        setLabelsVisible,
        resetCamera,
        captureSnapshot,
        renderFrame() {
            controls.update();
            renderer.render(scene, camera);
        }
    };
}