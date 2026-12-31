"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type ThreeDStyle = "neural-network" | "data-ribbon" | "orbital-core";

interface Hero3DVisualProps {
  styleType?: ThreeDStyle;
  accentHex?: string;
  className?: string;
}

/**
 * Lightweight interactive Three.js WebGL hero canvas responding smoothly to pointer tilt.
 */
export function Hero3DVisual({
  styleType = "orbital-core",
  accentHex = "#8BA2B7",
  className = "",
}: Hero3DVisualProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const accentColor = new THREE.Color(accentHex);
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: { dispose: () => void }[] = [];

    if (styleType === "orbital-core") {
      // Multi-axis gyroscopic rings + glowing core icosahedron + orbit nodes
      const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);
      disposables.push(coreGeo, coreMat);

      const innerGeo = new THREE.OctahedronGeometry(0.62, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.85,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      rootGroup.add(innerMesh);
      disposables.push(innerGeo, innerMat);

      const ringConfigs = [
        { r: 1.75, rx: 0.45, ry: 0.2, op: 0.45 },
        { r: 2.15, rx: -0.65, ry: 0.5, op: 0.3 },
        { r: 2.55, rx: 0.9, ry: -0.35, op: 0.2 },
      ];
      const rings: THREE.Mesh[] = [];
      ringConfigs.forEach((cfg) => {
        const rg = new THREE.TorusGeometry(cfg.r, 0.012, 12, 96);
        const rm = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: cfg.op,
        });
        const ring = new THREE.Mesh(rg, rm);
        ring.rotation.set(cfg.rx, cfg.ry, 0);
        rootGroup.add(ring);
        rings.push(ring);
        disposables.push(rg, rm);
      });

      rootGroup.userData.tick = (t: number) => {
        coreMesh.rotation.y = t * 0.25;
        coreMesh.rotation.x = t * 0.14;
        innerMesh.rotation.y = -t * 0.45;
        rings.forEach((r, idx) => {
          r.rotation.z = t * (idx % 2 === 0 ? 0.18 : -0.14);
        });
      };
    } else if (styleType === "neural-network") {
      // Spatial point cloud + connecting neural struts
      const pts: THREE.Vector3[] = [];
      const count = 42;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const rad = 1.65 + (i % 3) * 0.32;
        pts.push(
          new THREE.Vector3(
            rad * Math.sin(phi) * Math.cos(theta),
            rad * Math.sin(phi) * Math.sin(theta),
            rad * Math.cos(phi)
          )
        );
      }

      const ptGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const ptMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.09,
        transparent: true,
        opacity: 0.9,
      });
      rootGroup.add(new THREE.Points(ptGeo, ptMat));
      disposables.push(ptGeo, ptMat);

      const linePts: THREE.Vector3[] = [];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (pts[i].distanceTo(pts[j]) < 1.32) {
            linePts.push(pts[i], pts[j]);
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
      const lineMat = new THREE.LineBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.42,
      });
      rootGroup.add(new THREE.LineSegments(lineGeo, lineMat));
      disposables.push(lineGeo, lineMat);

      rootGroup.userData.tick = (t: number) => {
        rootGroup.rotation.y = t * 0.2;
        rootGroup.rotation.x = Math.sin(t * 0.25) * 0.16;
      };
    } else {
      // "data-ribbon" kinetic 3D wave grid
      const planeGeo = new THREE.PlaneGeometry(5.6, 3.8, 28, 20);
      const planeMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      });
      const mesh = new THREE.Mesh(planeGeo, planeMat);
      mesh.rotation.x = -0.85;
      rootGroup.add(mesh);
      disposables.push(planeGeo, planeMat);

      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const baseZ = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i++) baseZ[i] = posAttr.getZ(i);

      rootGroup.userData.tick = (t: number) => {
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const z =
            baseZ[i] +
            Math.sin(x * 1.15 + t * 1.3) * 0.28 +
            Math.cos(y * 1.35 + t * 1.0) * 0.22;
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;
      };
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (typeof rootGroup.userData.tick === "function") {
        rootGroup.userData.tick(t);
      }
      rootGroup.rotation.y += (pointerX * 0.65 - rootGroup.rotation.y * 0.15) * 0.04;
      rootGroup.rotation.x += (-pointerY * 0.45 - rootGroup.rotation.x * 0.15) * 0.04;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [styleType, accentHex]);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}

