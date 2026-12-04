"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type CarModelKey = "urus" | "huracan" | "taycan";

interface Car3DViewerProps {
  model: CarModelKey;
  autoSpin: boolean;
  onUserInteract?: () => void;
  onAngleChange?: (deg: number) => void;
  targetAngle?: number | null;
}

function createZ9PlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0B0B0D";
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = "#F5C518";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 56);
    ctx.fillStyle = "#F5C518";
    ctx.font = "900 28px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Z9 AUTO", 128, 34);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWheel(
  radius: number,
  width: number,
  caliperColor: number
): THREE.Group {
  const wheel = new THREE.Group();

  // Tire
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 32);
  tireGeo.rotateX(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x111113,
    roughness: 0.78,
    metalness: 0.1,
  });
  wheel.add(new THREE.Mesh(tireGeo, tireMat));

  // Alloy rim barrel
  const rimGeo = new THREE.CylinderGeometry(
    radius * 0.68,
    radius * 0.68,
    width + 0.015,
    24
  );
  rimGeo.rotateX(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x26262b,
    roughness: 0.28,
    metalness: 0.88,
  });
  wheel.add(new THREE.Mesh(rimGeo, rimMat));

  // Gold hub cap
  const hubGeo = new THREE.CylinderGeometry(
    radius * 0.18,
    radius * 0.18,
    width + 0.03,
    16
  );
  hubGeo.rotateX(Math.PI / 2);
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0xf5c518,
    roughness: 0.25,
    metalness: 0.9,
  });
  wheel.add(new THREE.Mesh(hubGeo, hubMat));

  // 5 Y-spokes
  const spokeMat = new THREE.MeshStandardMaterial({
    color: 0xd4d4d8,
    roughness: 0.25,
    metalness: 0.92,
  });
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.1, radius * 1.24, width + 0.025),
      spokeMat
    );
    spoke.rotation.z = (i * Math.PI) / 5;
    wheel.add(spoke);
  }

  // Brake caliper
  const caliper = new THREE.Mesh(
    new THREE.BoxGeometry(radius * 0.34, radius * 0.42, width * 0.55),
    new THREE.MeshStandardMaterial({
      color: caliperColor,
      roughness: 0.3,
      metalness: 0.6,
    })
  );
  caliper.position.set(-radius * 0.28, radius * 0.15, 0);
  wheel.add(caliper);

  return wheel;
}

function buildVehicle(model: CarModelKey, plateTex: THREE.CanvasTexture): THREE.Group {
  const car = new THREE.Group();

  const configs: Record<
    CarModelKey,
    {
      paint: number;
      metalness: number;
      roughness: number;
      bodyShape: [number, number][];
      cabinShape: [number, number][];
      width: number;
      wheelR: number;
      wheelXFront: number;
      wheelXRear: number;
      hasWing: boolean;
    }
  > = {
    urus: {
      paint: 0xf5c518,
      metalness: 0.65,
      roughness: 0.2,
      width: 1.92,
      wheelR: 0.43,
      wheelXFront: -1.42,
      wheelXRear: 1.44,
      hasWing: false,
      bodyShape: [
        [-2.38, 0.28],
        [-2.42, 0.62],
        [-2.12, 0.92],
        [-1.18, 1.06],
        [-0.45, 1.56],
        [1.15, 1.58],
        [2.16, 1.18],
        [2.36, 0.88],
        [2.34, 0.32],
      ],
      cabinShape: [
        [-1.08, 1.06],
        [-0.42, 1.52],
        [1.08, 1.54],
        [1.82, 1.12],
      ],
    },
    huracan: {
      paint: 0xd9f93b,
      metalness: 0.72,
      roughness: 0.18,
      width: 1.94,
      wheelR: 0.39,
      wheelXFront: -1.36,
      wheelXRear: 1.38,
      hasWing: true,
      bodyShape: [
        [-2.35, 0.22],
        [-2.38, 0.45],
        [-1.78, 0.74],
        [-0.85, 0.88],
        [-0.18, 1.24],
        [0.95, 1.22],
        [2.18, 0.92],
        [2.32, 0.68],
        [2.26, 0.26],
      ],
      cabinShape: [
        [-0.75, 0.88],
        [-0.16, 1.2],
        [0.82, 1.18],
        [1.42, 0.9],
      ],
    },
    taycan: {
      paint: 0xf4f4f5,
      metalness: 0.55,
      roughness: 0.18,
      width: 1.9,
      wheelR: 0.4,
      wheelXFront: -1.4,
      wheelXRear: 1.42,
      hasWing: false,
      bodyShape: [
        [-2.38, 0.24],
        [-2.4, 0.52],
        [-1.92, 0.82],
        [-1.05, 0.94],
        [-0.3, 1.34],
        [0.98, 1.33],
        [2.05, 0.98],
        [2.34, 0.72],
        [2.28, 0.28],
      ],
      cabinShape: [
        [-0.95, 0.94],
        [-0.28, 1.3],
        [0.92, 1.29],
        [1.68, 0.96],
      ],
    },
  };

  const cfg = configs[model];

  // Extruded sculpted chassis
  const shape = new THREE.Shape();
  cfg.bodyShape.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: cfg.width,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.1,
    bevelSegments: 4,
  });
  bodyGeo.translate(0, 0, -cfg.width / 2);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: cfg.paint,
    metalness: cfg.metalness,
    roughness: cfg.roughness,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.castShadow = true;
  car.add(bodyMesh);

  // Dark tinted glass cabin
  const cabinShape = new THREE.Shape();
  cfg.cabinShape.forEach(([x, y], i) => {
    if (i === 0) cabinShape.moveTo(x, y);
    else cabinShape.lineTo(x, y);
  });
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: cfg.width * 0.82,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.05,
    bevelSegments: 3,
  });
  cabinGeo.translate(0, 0, -(cfg.width * 0.82) / 2);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x09090b,
    metalness: 0.2,
    roughness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.92,
  });
  car.add(new THREE.Mesh(cabinGeo, glassMat));

  // Gloss black lower aero splitter & side skirts
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x121215,
    roughness: 0.4,
    metalness: 0.5,
  });
  const underTray = new THREE.Mesh(
    new THREE.BoxGeometry(4.78, 0.12, cfg.width + 0.14),
    trimMat
  );
  underTray.position.set(0, 0.24, 0);
  car.add(underTray);

  // Front grille
  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.34, cfg.width * 0.72),
    trimMat
  );
  grille.position.set(-2.42, 0.48, 0);
  car.add(grille);

  // Glowing LED Headlights (left & right)
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfef08a,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  [-cfg.width * 0.36, cfg.width * 0.36].forEach((z) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.34), headMat);
    hl.position.set(-2.22, 0.72, z);
    hl.rotation.y = z > 0 ? -0.25 : 0.25;
    car.add(hl);
  });

  // Full-width glowing LED rear taillight bar
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 2.4,
    roughness: 0.1,
  });
  const tailBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.08, cfg.width * 0.84),
    tailMat
  );
  tailBar.position.set(2.36, 0.88, 0);
  car.add(tailBar);

  // Side mirrors
  [-cfg.width * 0.55, cfg.width * 0.55].forEach((z) => {
    const mirror = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.11, 0.22),
      trimMat
    );
    mirror.position.set(-0.78, 1.06, z);
    car.add(mirror);
  });

  // Optional carbon rear wing for Huracan STO
  if (cfg.hasWing) {
    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.06, cfg.width * 0.96),
      trimMat
    );
    wing.position.set(2.08, 1.24, 0);
    car.add(wing);

    [-0.45, 0.45].forEach((z) => {
      const strut = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.3, 0.05),
        trimMat
      );
      strut.position.set(2.04, 1.06, z);
      car.add(strut);
    });
  }

  // Z9 AUTO Front & Rear 3D Plates
  const plateMat = new THREE.MeshStandardMaterial({
    map: plateTex,
    roughness: 0.3,
    metalness: 0.2,
  });
  const frontPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.14, 0.54),
    plateMat
  );
  frontPlate.position.set(-2.48, 0.44, 0);
  frontPlate.rotation.y = -Math.PI / 2;
  // Re-orient box face with texture on +Z
  const frontPlatePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.14),
    plateMat
  );
  frontPlatePlane.position.set(-2.49, 0.44, 0);
  frontPlatePlane.rotation.y = -Math.PI / 2;
  car.add(frontPlatePlane);

  const rearPlatePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.14),
    plateMat
  );
  rearPlatePlane.position.set(2.41, 0.58, 0);
  rearPlatePlane.rotation.y = Math.PI / 2;
  car.add(rearPlatePlane);

  // 4 Wheels
  const wheelZ = cfg.width / 2 + 0.04;
  const wheelPositions: [number, number, number][] = [
    [cfg.wheelXFront, cfg.wheelR, wheelZ],
    [cfg.wheelXFront, cfg.wheelR, -wheelZ],
    [cfg.wheelXRear, cfg.wheelR, wheelZ],
    [cfg.wheelXRear, cfg.wheelR, -wheelZ],
  ];
  wheelPositions.forEach(([x, y, z]) => {
    const w = createWheel(cfg.wheelR, 0.32, 0xf5c518);
    w.position.set(x, y, z);
    car.add(w);
  });

  // Slightly angle car to face front-left 3/4 view initially
  car.rotation.y = 0.55;

  return car;
}

export function Car3DViewer({
  model,
  autoSpin,
  onUserInteract,
  onAngleChange,
  targetAngle,
}: Car3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const autoSpinRef = useRef(autoSpin);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const carGroupRef = useRef<THREE.Group | null>(null);
  const plateTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoSpin;
    }
  }, [autoSpin]);

  // Apply manual scrubber angle around Y axis
  useEffect(() => {
    if (targetAngle === null || targetAngle === undefined) return;
    if (!cameraRef.current || !controlsRef.current) return;
    const rad = (targetAngle * Math.PI) / 180;
    const radius = 5.4;
    const y = cameraRef.current.position.y;
    cameraRef.current.position.x = Math.sin(rad) * radius;
    cameraRef.current.position.z = Math.cos(rad) * radius;
    cameraRef.current.position.y = y;
    controlsRef.current.update();
  }, [targetAngle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(3.9, 1.85, 4.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Lighting (Warm Gold Key + Crisp White Rim + Ambient Fill)
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 3.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const goldRim = new THREE.DirectionalLight(0xfacc15, 2.2);
    goldRim.position.set(-6, 4, -5);
    scene.add(goldRim);

    const fillLight = new THREE.DirectionalLight(0xe4e4e7, 1.4);
    fillLight.position.set(-4, 3, 6);
    scene.add(fillLight);

    // Subtle Studio Turntable Ring on floor
    const ringGeo = new THREE.RingGeometry(2.75, 2.83, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5c518,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.01;
    scene.add(ring);

    const innerDiscGeo = new THREE.CircleGeometry(2.75, 64);
    innerDiscGeo.rotateX(-Math.PI / 2);
    const innerDiscMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.25,
      metalness: 0.7,
      transparent: true,
      opacity: 0.72,
    });
    const disc = new THREE.Mesh(innerDiscGeo, innerDiscMat);
    disc.position.y = 0.0;
    scene.add(disc);

    // Build initial vehicle
    const plateTex = createZ9PlateTexture();
    plateTexRef.current = plateTex;
    const car = buildVehicle(model, plateTex);
    carGroupRef.current = car;
    scene.add(car);

    // Real 360-degree OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.autoRotate = autoSpinRef.current;
    controls.autoRotateSpeed = 2.4;
    controls.target.set(0, 0.72, 0);
    controlsRef.current = controls;

    const handleStart = () => {
      onUserInteract?.();
    };
    controls.addEventListener("start", handleStart);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();

      if (onAngleChange) {
        const azimuth = controls.getAzimuthalAngle();
        const deg = Math.round(((azimuth * 180) / Math.PI + 360) % 360);
        onAngleChange(deg);
      }

      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener("start", handleStart);
      controls.dispose();
      plateTex.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap 3D vehicle geometry smoothly when `model` prop changes
  useEffect(() => {
    const existing = carGroupRef.current;
    const plateTex = plateTexRef.current;
    if (!existing || !existing.parent || !plateTex) return;

    const parent = existing.parent;
    parent.remove(existing);
    const nextCar = buildVehicle(model, plateTex);
    carGroupRef.current = nextCar;
    parent.add(nextCar);
  }, [model]);

  return (
    <div
      ref={containerRef}
      className="h-[260px] w-full cursor-grab active:cursor-grabbing sm:h-[320px]"
      aria-label="Interactive 3D Z9 Automotive vehicle viewer"
    />
  );
}
