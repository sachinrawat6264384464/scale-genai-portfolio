"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * High-precision Three.js 3D isometric multi-layer architecture diagram
 * matching the Hero visual in Scale GenAI Portfolio:
 * - Top rounded wireframe cage with flat isometric triangle nodes
 * - Middle glowing translucent glass plane with colored rounded-square badges
 * - Bottom wireframe routing paths with S-curved conduits & multi-dash tick arrays
 * - Animated signal pulses travelling along vertical conduits
 */
export function HeroDiagram3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();

    const frustum = 4.65;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2,
      (frustum * aspect) / 2,
      frustum / 2,
      -frustum / 2,
      0.1,
      100
    );
    camera.position.set(5.2, 4.1, 6.2);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const root = new THREE.Group();
    root.rotation.y = -0.08;
    scene.add(root);

    function roundedRectPoints(w: number, d: number, r: number, segs = 12) {
      const pts: THREE.Vector3[] = [];
      const hw = w / 2;
      const hd = d / 2;
      const corners = [
        { cx: hw - r, cz: -hd + r, start: -Math.PI / 2, end: 0 },
        { cx: hw - r, cz: hd - r, start: 0, end: Math.PI / 2 },
        { cx: -hw + r, cz: hd - r, start: Math.PI / 2, end: Math.PI },
        { cx: -hw + r, cz: -hd + r, start: Math.PI, end: (3 * Math.PI) / 2 },
      ];
      for (const c of corners) {
        for (let i = 0; i <= segs; i++) {
          const a = c.start + ((c.end - c.start) * i) / segs;
          pts.push(
            new THREE.Vector3(c.cx + Math.cos(a) * r, 0, c.cz + Math.sin(a) * r)
          );
        }
      }
      pts.push(pts[0].clone());
      return pts;
    }

    function createRoundedLoop(
      w: number,
      d: number,
      r: number,
      y: number,
      color: number,
      opacity: number
    ) {
      const pts = roundedRectPoints(w, d, r);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
      });
      const line = new THREE.Line(geo, mat);
      line.position.y = y;
      return line;
    }

    function createFlatTriangle(size: number, color: number, opacity: number) {
      const shape = new THREE.Shape();
      shape.moveTo(0, size * 0.6);
      shape.lineTo(-size * 0.65, -size * 0.45);
      shape.lineTo(size * 0.65, -size * 0.45);
      shape.closePath();
      const geo = new THREE.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
      });
      return new THREE.Mesh(geo, mat);
    }

    const TOP_Y = 1.68;
    const MID_Y = 0.22;
    const BOT_Y = -1.55;

    // Top rounded wireframe plane
    root.add(createRoundedLoop(3.95, 2.48, 0.26, TOP_Y, 0x9ca3af, 0.55));

    // Middle rounded glass plane (crisp white edge + subtle fill)
    root.add(createRoundedLoop(3.95, 2.48, 0.26, MID_Y, 0xffffff, 0.92));
    const midShape = new THREE.Shape();
    const mw = 3.95 / 2;
    const md = 2.48 / 2;
    const mr = 0.26;
    midShape.moveTo(-mw + mr, -md);
    midShape.lineTo(mw - mr, -md);
    midShape.quadraticCurveTo(mw, -md, mw, -md + mr);
    midShape.lineTo(mw, md - mr);
    midShape.quadraticCurveTo(mw, md, mw - mr, md);
    midShape.lineTo(-mw + mr, md);
    midShape.quadraticCurveTo(-mw, md, -mw, md - mr);
    midShape.lineTo(-mw, -md + mr);
    midShape.quadraticCurveTo(-mw, -md, -mw + mr, -md);
    const midFillGeo = new THREE.ShapeGeometry(midShape);
    midFillGeo.rotateX(Math.PI / 2);
    const midFill = new THREE.Mesh(
      midFillGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.032,
        side: THREE.DoubleSide,
      })
    );
    midFill.position.y = MID_Y;
    root.add(midFill);

    // Bottom rounded wireframe plane
    root.add(createRoundedLoop(3.95, 2.48, 0.26, BOT_Y, 0x71717a, 0.35));

    // 4 Corner vertical dashed pillars
    [
      [-1.88, -1.12],
      [1.88, -1.12],
      [1.88, 1.12],
      [-1.88, 1.12],
    ].forEach(([cx, cz]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(cx, TOP_Y, cz),
        new THREE.Vector3(cx, BOT_Y, cz),
      ]);
      const mat = new THREE.LineDashedMaterial({
        color: 0x71717a,
        dashSize: 0.04,
        gapSize: 0.045,
        transparent: true,
        opacity: 0.35,
      });
      const line = new THREE.Line(geo, mat);
      line.computeLineDistances();
      root.add(line);
    });

    const cols = [-1.24, -0.42, 0.4, 1.22];
    const rows = [-0.72, -0.24, 0.26, 0.74];

    const highlightedBadges: Record<string, number> = {
      "0,2": 0x8f8cd4, // periwinkle
      "1,1": 0xd8a8a8, // soft peach/rose
      "2,0": 0x9aa4d9, // lavender blue
      "2,2": 0xd8a8a8, // soft peach/rose
      "3,3": 0x8f8cd4, // periwinkle
    };

    interface PulseTrack {
      mesh: THREE.Mesh;
      speed: number;
      offset: number;
      x: number;
      z: number;
    }
    const pulseTracks: PulseTrack[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.024, 8, 8);

    cols.forEach((cx, ci) => {
      rows.forEach((rz, ri) => {
        // Flat isometric triangle node on TOP plane
        const topTri = createFlatTriangle(0.055, 0xa1a1aa, 0.72);
        topTri.position.set(cx, TOP_Y + 0.005, rz);
        root.add(topTri);

        // Vertical dashed conduit
        const vGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(cx, TOP_Y, rz),
          new THREE.Vector3(cx, BOT_Y, rz),
        ]);
        const vMat = new THREE.LineDashedMaterial({
          color: 0x9ca3af,
          dashSize: 0.042,
          gapSize: 0.042,
          transparent: true,
          opacity: highlightedBadges[`${ci},${ri}`] ? 0.62 : 0.36,
        });
        const vLine = new THREE.Line(vGeo, vMat);
        vLine.computeLineDistances();
        root.add(vLine);

        // Highlighted middle-plane badge cards
        const key = `${ci},${ri}`;
        if (highlightedBadges[key]) {
          const badgeGroup = new THREE.Group();
          badgeGroup.position.set(cx, MID_Y + 0.008, rz);

          badgeGroup.add(createRoundedLoop(0.38, 0.27, 0.055, 0, 0xffffff, 0.92));

          const fillGeo = new THREE.PlaneGeometry(0.31, 0.2);
          fillGeo.rotateX(-Math.PI / 2);
          badgeGroup.add(
            new THREE.Mesh(
              fillGeo,
              new THREE.MeshBasicMaterial({
                color: highlightedBadges[key],
                transparent: true,
                opacity: 0.28,
              })
            )
          );

          const innerTri = createFlatTriangle(0.048, highlightedBadges[key], 0.95);
          innerTri.position.y = 0.008;
          badgeGroup.add(innerTri);

          root.add(badgeGroup);
        }

        // Animated signal pulse travelling top -> bottom
        const pulse = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({
            color: highlightedBadges[key] || 0xe4e4e7,
            transparent: true,
            opacity: 0.9,
          })
        );
        root.add(pulse);
        pulseTracks.push({
          mesh: pulse,
          speed: 0.26 + ((ci * 3 + ri) % 5) * 0.055,
          offset: (ci * 0.21 + ri * 0.39) % 1,
          x: cx,
          z: rz,
        });

        // Bottom S-curved routing path toward front-edge tick arrays
        const targetX = cx + 0.32 + (ri - 1.5) * 0.045;
        const targetZ = 1.08;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(cx, BOT_Y, rz),
          new THREE.Vector3(cx + 0.08, BOT_Y, rz + (targetZ - rz) * 0.34),
          new THREE.Vector3(targetX - 0.18, BOT_Y, rz + (targetZ - rz) * 0.68),
          new THREE.Vector3(targetX, BOT_Y, targetZ),
        ]);
        const cGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(26));
        root.add(
          new THREE.Line(
            cGeo,
            new THREE.LineBasicMaterial({
              color: 0xa1a1aa,
              transparent: true,
              opacity: 0.45,
            })
          )
        );
      });

      // Multi-dash diagonal tick arrays at bottom edge per column (matching f_000_5.png)
      for (let k = 0; k < 7; k++) {
        const tx = cx + 0.18 + k * 0.052;
        const tz = 1.06 + k * 0.015;
        const tickGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(tx, BOT_Y, tz),
          new THREE.Vector3(tx + 0.055, BOT_Y, tz + 0.095),
        ]);
        root.add(
          new THREE.Line(
            tickGeo,
            new THREE.LineBasicMaterial({
              color: 0xd4d4d8,
              transparent: true,
              opacity: 0.65,
            })
          )
        );
      }
    });

    let targetRotX = 0;
    let targetRotY = -0.08;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.08 + nx * 0.15;
      targetRotX = ny * 0.07;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 640;
      const asp = w / h;
      camera.left = (-frustum * asp) / 2;
      camera.right = (frustum * asp) / 2;
      camera.top = frustum / 2;
      camera.bottom = -frustum / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      root.rotation.y +=
        (targetRotY + Math.sin(t * 0.35) * 0.025 - root.rotation.y) * 0.05;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;
      root.position.y = Math.sin(t * 0.8) * 0.03;

      for (const p of pulseTracks) {
        const progress = (t * p.speed + p.offset) % 1;
        p.mesh.position.set(p.x, TOP_Y - progress * (TOP_Y - BOT_Y), p.z);
        const fade = Math.sin(progress * Math.PI);
        (p.mesh.material as THREE.MeshBasicMaterial).opacity = fade * 0.95;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[320px] sm:h-[480px] lg:h-[660px] relative select-none overflow-hidden"
      aria-label="Scale GenAI Portfolio Infrastructure 3D Architecture Diagram"
    />
  );
}
