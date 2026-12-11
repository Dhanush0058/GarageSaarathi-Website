"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CarModelKey = "urus" | "huracan" | "taycan";

interface Car3DViewerProps {
  model: CarModelKey;
  autoSpin: boolean;
  onUserInteract?: () => void;
  onAngleChange?: (deg: number) => void;
  targetAngle?: number | null;
}

const EDITION_COLORS: Record<
  CarModelKey,
  { body: number; details: number; caliper: number }
> = {
  urus: { body: 0xf5c518, details: 0x18181b, caliper: 0xf5c518 }, // Z9 Yellow-Gold
  huracan: { body: 0xd4af37, details: 0x111113, caliper: 0xfacc15 }, // Z9 Metallic Gold
  taycan: { body: 0xf8fafc, details: 0x18181b, caliper: 0xf5c518 }, // Z9 Pearl White
};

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
  const bodyMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const detailsMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoSpin;
    }
  }, [autoSpin]);

  // Update car paint finish smoothly when edition changes
  useEffect(() => {
    const edition = EDITION_COLORS[model];
    if (bodyMatRef.current) {
      bodyMatRef.current.color.setHex(edition.body);
    }
    if (detailsMatRef.current) {
      detailsMatRef.current.color.setHex(edition.details);
    }
  }, [model]);

  // Apply manual scrubber angle around Y axis
  useEffect(() => {
    if (targetAngle === null || targetAngle === undefined) return;
    if (!cameraRef.current || !controlsRef.current) return;
    const rad = (targetAngle * Math.PI) / 180;
    const radius = 5.6;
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
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      width < 480 ? 44 : 36,
      width / height,
      0.1,
      100
    );
    camera.position.set(4.0, 1.35, -4.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio HDRI reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTexture;

    // Subtle Studio Key + Gold Rim Lights
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.6);
    keyLight.position.set(5, 8, 4);
    scene.add(keyLight);

    const goldRim = new THREE.DirectionalLight(0xfacc15, 1.2);
    goldRim.position.set(-5, 3, -4);
    scene.add(goldRim);

    // Subtle Studio Turntable Ring on floor
    const ringGeo = new THREE.RingGeometry(2.55, 2.61, 72);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5c518,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.005;
    scene.add(ring);

    // PBR Materials for the real Ferrari 458 Italia GLB
    const initialEdition = EDITION_COLORS[model];
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: initialEdition.body,
      metalness: 0.85,
      roughness: 0.36,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    bodyMatRef.current = bodyMaterial;

    const detailsMaterial = new THREE.MeshStandardMaterial({
      color: initialEdition.details,
      metalness: 0.9,
      roughness: 0.42,
    });
    detailsMatRef.current = detailsMaterial;

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x09090b,
      metalness: 0.25,
      roughness: 0.02,
      transmission: 0.72,
      transparent: true,
      opacity: 0.85,
    });

    // Load real GLB with local Draco WASM decoder
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/gltf/");

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const textureLoader = new THREE.TextureLoader();
    const aoShadow = textureLoader.load("/models/ferrari_ao.png");

    let carRoot: THREE.Object3D | null = null;
    let disposed = false;

    gltfLoader.load(
      "/models/ferrari.glb",
      (gltf) => {
        if (disposed) return;
        const carModel = gltf.scene.children[0] || gltf.scene;
        if (!carModel) return;

        const body = carModel.getObjectByName("body") as THREE.Mesh | undefined;
        if (body) body.material = bodyMaterial;

        ["rim_fl", "rim_fr", "rim_rr", "rim_rl", "trim"].forEach((name) => {
          const part = carModel.getObjectByName(name) as THREE.Mesh | undefined;
          if (part) part.material = detailsMaterial;
        });

        const glass = carModel.getObjectByName("glass") as THREE.Mesh | undefined;
        if (glass) glass.material = glassMaterial;

        // Ground ambient occlusion shadow
        const shadowMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.655 * 4, 1.3 * 4),
          new THREE.MeshBasicMaterial({
            map: aoShadow,
            blending: THREE.MultiplyBlending,
            premultipliedAlpha: true,
            transparent: true,
            depthWrite: false,
          })
        );
        shadowMesh.rotation.x = -Math.PI / 2;
        shadowMesh.renderOrder = 2;
        carModel.add(shadowMesh);

        carRoot = carModel;
        scene.add(carModel);
        setLoadError(null);
        setLoaded(true);
      },
      undefined,
      (err) => {
        if (!disposed) {
          setLoadError(err instanceof Error ? err.message : "Failed to load 3D model");
        }
      }
    );

    // Real 360-degree OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.autoRotate = autoSpinRef.current;
    controls.autoRotateSpeed = 2.0;
    controls.target.set(0, 0.55, 0);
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
        camera.fov = w < 480 ? 44 : 36;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener("start", handleStart);
      controls.dispose();
      dracoLoader.dispose();
      roomEnv.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      aoShadow.dispose();
      bodyMaterial.dispose();
      detailsMaterial.dispose();
      glassMaterial.dispose();
      if (carRoot) scene.remove(carRoot);
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-[240px] w-full sm:h-[340px]">
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2">
          {loadError ? (
            <span className="rounded-lg border border-yellow-400/40 bg-black/70 px-3 py-1.5 text-xs font-bold text-yellow-300">
              {loadError}
            </span>
          ) : (
            <>
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-300">
                Loading 3D Showroom...
              </span>
            </>
          )}
        </div>
      )}
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Z9 Automotive supercar viewer"
      />
    </div>
  );
}
