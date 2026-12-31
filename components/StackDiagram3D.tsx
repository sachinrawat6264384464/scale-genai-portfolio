"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Refined Three.js 3D isometric recreation of the "You own the stack" architecture diagram:
 * - Cleanly framed below & right of the heading with zero overlap
 * - Ground-level outer loop & inner platform loop with flat moving hollow triangle arrows
 * - Distinct spacing across origin triangle card, 3 parallel cards, 3-node bar, and tall back plate
 * - Smooth, untangled single-wave S-curves converging through the back focal hub
 */
export function StackDiagram3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const frustum = 5.15;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2,
      (frustum * aspect) / 2,
      frustum / 2,
      -frustum / 2,
      0.1,
      100
    );
    camera.position.set(5.3, 4.25, 5.15);
    camera.lookAt(0, 0.38, 0.08);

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
    scene.add(root);

    function roundedRectXZ(w: number, d: number, r: number, segs = 12) {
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

    function roundedRectXY(w: number, h: number, r: number, segs = 10) {
      const pts: THREE.Vector3[] = [];
      const hw = w / 2;
      const hh = h / 2;
      const corners = [
        { cx: hw - r, cy: -hh + r, start: -Math.PI / 2, end: 0 },
        { cx: hw - r, cy: hh - r, start: 0, end: Math.PI / 2 },
        { cx: -hw + r, cy: hh - r, start: Math.PI / 2, end: Math.PI },
        { cx: -hw + r, cy: -hh + r, start: Math.PI, end: (3 * Math.PI) / 2 },
      ];
      for (const c of corners) {
        for (let i = 0; i <= segs; i++) {
          const a = c.start + ((c.end - c.start) * i) / segs;
          pts.push(
            new THREE.Vector3(c.cx + Math.cos(a) * r, c.cy + Math.sin(a) * r, 0)
          );
        }
      }
      pts.push(pts[0].clone());
      return pts;
    }

    function makePanelXY(
      w: number,
      h: number,
      r: number,
      opacity = 0.65,
      fillOpacity = 0.55
    ) {
      const grp = new THREE.Group();
      const pts = roundedRectXY(w, h, r);
      grp.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity })
        )
      );
      if (fillOpacity > 0) {
        const shape = new THREE.Shape();
        const hw = w / 2;
        const hh = h / 2;
        shape.moveTo(-hw + r, -hh);
        shape.lineTo(hw - r, -hh);
        shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
        shape.lineTo(hw, hh - r);
        shape.quadraticCurveTo(hw, hh, hw - r, hh);
        shape.lineTo(-hw + r, hh);
        shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
        shape.lineTo(-hw, -hh + r);
        shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
        grp.add(
          new THREE.Mesh(
            new THREE.ShapeGeometry(shape),
            new THREE.MeshBasicMaterial({
              color: 0x161616,
              transparent: true,
              opacity: fillOpacity,
              side: THREE.DoubleSide,
              depthWrite: false,
            })
          )
        );
      }
      return grp;
    }

    function makeFlatArrowXZ() {
      const grp = new THREE.Group();
      const pts = [
        new THREE.Vector3(0, 0, 0.085),
        new THREE.Vector3(-0.055, 0, -0.055),
        new THREE.Vector3(0.055, 0, -0.055),
        new THREE.Vector3(0, 0, 0.085),
      ];
      grp.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.88,
          })
        )
      );
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.075);
      shape.lineTo(-0.048, -0.048);
      shape.lineTo(0.048, -0.048);
      shape.closePath();
      const fill = new THREE.Mesh(
        new THREE.ShapeGeometry(shape),
        new THREE.MeshBasicMaterial({
          color: 0x161616,
          side: THREE.DoubleSide,
        })
      );
      fill.rotation.x = -Math.PI / 2;
      grp.add(fill);
      return grp;
    }

    // 1. Outer Base Rounded Loop on ground plane (Y = 0)
    const outerPts = roundedRectXZ(3.05, 7.2, 0.28, 14);
    const outerCurve = new THREE.CatmullRomCurve3(outerPts.slice(0, -1), true);
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(outerPts),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.48,
        })
      )
    );

    // 2. Inner Platform Rounded Loop also on ground plane (Y = 0.01) around middle stages
    const innerPts = roundedRectXZ(2.35, 2.55, 0.22, 12).map(
      (p) => new THREE.Vector3(p.x, 0.01, p.z + 1.45)
    );
    const innerCurve = new THREE.CatmullRomCurve3(innerPts.slice(0, -1), true);
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(innerPts),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.4,
        })
      )
    );

    // 3. Central Spine Axis running cleanly from front origin card to far back rail
    const spineY = 0.56;
    const spineCurve = new THREE.LineCurve3(
      new THREE.Vector3(0, spineY, 3.6),
      new THREE.Vector3(0, spineY, -3.6)
    );
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, spineY, 3.6),
          new THREE.Vector3(0, spineY, -3.6),
        ]),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.52,
        })
      )
    );

    // 4. Front-Left Origin Card (Z = +3.35) with inner rounded border & forward-right tilted triangle
    const originCard = makePanelXY(0.98, 0.98, 0.14, 0.72, 0.88);
    originCard.position.set(0, spineY, 3.35);
    originCard.add(makePanelXY(0.6, 0.6, 0.09, 0.62, 0));
    const triShape = new THREE.Shape();
    triShape.moveTo(0.14, 0.02);
    triShape.lineTo(-0.1, 0.12);
    triShape.lineTo(-0.08, -0.11);
    triShape.closePath();
    const triMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(triShape),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    triMesh.position.z = 0.01;
    originCard.add(triMesh);
    root.add(originCard);

    // 5. Three Parallel Middle Vertical Cards at Z = +2.15
    const colXs = [-0.88, 0, 0.88];
    colXs.forEach((cx) => {
      const card = makePanelXY(0.7, 0.78, 0.1, 0.62, 0.68);
      card.position.set(cx, spineY, 2.15);
      const sock = makePanelXY(0.15, 0.15, 0.03, 0.6, 0.9);
      sock.position.z = 0.005;
      card.add(sock);
      root.add(card);
    });

    // 6. Wide 3-Node Horizontal Bar Plate at Z = +0.75
    const bar = makePanelXY(2.65, 0.74, 0.12, 0.66, 0.56);
    bar.position.set(0, spineY, 0.75);
    colXs.forEach((cx) => {
      const sock = makePanelXY(0.14, 0.14, 0.03, 0.62, 0.9);
      sock.position.set(cx, 0, 0.005);
      bar.add(sock);
    });
    root.add(bar);

    // 7. Tall Back Square Plate at Z = -2.35
    const backPlate = makePanelXY(2.35, 2.15, 0.16, 0.58, 0.12);
    backPlate.position.set(0, 0.94, -2.35);
    root.add(backPlate);

    // 8. Six Clean Smooth Single-Wave S-Curves from Bar (Z=+0.75) through Hub (0, 0.92, -2.35) to Back Rail (Z=-3.3)
    const WAVE_PTS = 56;
    const waveConfigs = [
      { sx: -0.88, ampY: 0.72, ampX: -0.35, phase: 0.0 },
      { sx: -0.88, ampY: -0.45, ampX: 0.25, phase: 0.8 },
      { sx: 0.0, ampY: 0.9, ampX: 0.4, phase: 0.4 },
      { sx: 0.0, ampY: -0.48, ampX: -0.35, phase: 1.5 },
      { sx: 0.88, ampY: 0.64, ampX: -0.25, phase: 1.0 },
      { sx: 0.88, ampY: -0.52, ampX: 0.35, phase: 2.1 },
    ];

    interface WaveTrack {
      line: THREE.Line;
      positions: Float32Array;
      cfg: (typeof waveConfigs)[number];
    }
    const waveTracks: WaveTrack[] = waveConfigs.map((cfg) => {
      const positions = new Float32Array((WAVE_PTS + 1) * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: 0xe4e4e7,
          transparent: true,
          opacity: 0.54,
        })
      );
      root.add(line);
      return { line, positions, cfg };
    });

    // 9. Flat Moving Hollow Triangle Arrows ONLY on straight/ground rails (zero crooked floating arrows)
    const outerArrows = Array.from({ length: 10 }, () => {
      const a = makeFlatArrowXZ();
      root.add(a);
      return a;
    });
    const innerArrows = Array.from({ length: 5 }, () => {
      const a = makeFlatArrowXZ();
      root.add(a);
      return a;
    });
    const spineArrows = Array.from({ length: 4 }, () => {
      const a = makeFlatArrowXZ();
      root.add(a);
      return a;
    });

    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.12;
      targetRotX = ny * 0.06;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 560;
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
    const tmpPos = new THREE.Vector3();
    const tmpTan = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      root.rotation.y += (targetRotY + Math.sin(t * 0.25) * 0.02 - root.rotation.y) * 0.05;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;

      // Smooth untangled single-arch wave ribbons converging at (0, 0.92, -2.35)
      const swell = 0.8 + 0.24 * Math.sin(t * 0.85);
      for (const wt of waveTracks) {
        const { sx, ampY, ampX, phase } = wt.cfg;
        for (let i = 0; i <= WAVE_PTS; i++) {
          const u = i / WAVE_PTS; // 0 at Z=0.75, 1 at Z=-3.15
          const z = 0.75 - u * 3.9;
          const focalU = 0.795; // Z = -2.35
          const baseY = spineY + (0.94 - spineY) * Math.min(1, u / focalU);
          const baseX = sx * (1 - Math.min(1, u / focalU));

          let offsetX = 0;
          let offsetY = 0;
          if (u <= focalU) {
            const k = u / focalU;
            const env = Math.sin(k * Math.PI);
            offsetY = Math.sin(k * Math.PI + t * 0.7 + phase) * ampY * env * swell;
            offsetX = Math.sin(k * Math.PI * 1.2 + phase) * ampX * env * swell;
          } else {
            const k = (u - focalU) / (1 - focalU);
            const env = Math.sin(k * Math.PI);
            offsetY = -ampY * 0.35 * env * swell;
            offsetX = -ampX * 0.35 * env * swell;
          }

          wt.positions[i * 3] = baseX + offsetX;
          wt.positions[i * 3 + 1] = baseY + offsetY;
          wt.positions[i * 3 + 2] = z;
        }
        wt.line.geometry.attributes.position.needsUpdate = true;
      }

      // Outer perimeter arrows gliding smoothly
      const outerBase = [0.04, 0.09, 0.16, 0.23, 0.48, 0.54, 0.62, 0.7, 0.78, 0.86];
      outerArrows.forEach((a, i) => {
        const u = (((outerBase[i] - t * 0.05) % 1) + 1) % 1;
        outerCurve.getPointAt(u, tmpPos);
        outerCurve.getTangentAt(u, tmpTan);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).sub(tmpTan);
        a.lookAt(lookTarget);
      });

      // Inner platform arrows
      const innerBase = [0.1, 0.22, 0.46, 0.65, 0.82];
      innerArrows.forEach((a, i) => {
        const u = (((innerBase[i] + t * 0.07) % 1) + 1) % 1;
        innerCurve.getPointAt(u, tmpPos);
        innerCurve.getTangentAt(u, tmpTan);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).add(tmpTan);
        a.lookAt(lookTarget);
      });

      // Central spine arrows
      const spineBase = [0.16, 0.38, 0.62, 0.84];
      spineArrows.forEach((a, i) => {
        const u = (((spineBase[i] + t * 0.09) % 1) + 1) % 1;
        spineCurve.getPointAt(u, tmpPos);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).add(new THREE.Vector3(0, 0, -1));
        a.lookAt(lookTarget);
      });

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
      className="w-full h-[360px] sm:h-[480px] lg:h-[580px] relative select-none overflow-hidden"
      aria-label="Stack Agnostic Integration 3D Architecture"
    />
  );
}
