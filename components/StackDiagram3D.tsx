"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * True Three.js 3D isometric recreation of the "You own the stack" architecture diagram
 * matching the exact angle, proportions, 3D sinusoidal wave ribbons, and moving hollow
 * triangle arrows seen in the Scale GenAI Portfolio recording.
 */
export function StackDiagram3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 560;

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
    // Positive-X, Positive-Z octant places Z+ (front-left origin card) at bottom-left
    // and Z- (tall back plate + 3D wave ribbons) at top-right — matching reference 1:1.
    camera.position.set(4.85, 3.65, 4.95);
    camera.lookAt(0, 0.45, 0.05);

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

    // Helper: rounded rectangle points in XZ plane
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

    // Helper: rounded rectangle points in XY plane (standing upright)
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
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      grp.add(
        new THREE.Line(
          lineGeo,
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
        const fillGeo = new THREE.ShapeGeometry(shape);
        grp.add(
          new THREE.Mesh(
            fillGeo,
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

    function makeHollowArrow() {
      const grp = new THREE.Group();
      const pts = [
        new THREE.Vector3(0, 0, 0.095),
        new THREE.Vector3(-0.06, 0, -0.065),
        new THREE.Vector3(0.06, 0, -0.065),
        new THREE.Vector3(0, 0, 0.095),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      grp.add(
        new THREE.Line(
          geo,
          new THREE.LineBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.92,
          })
        )
      );
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.085);
      shape.lineTo(-0.052, -0.055);
      shape.lineTo(0.052, -0.055);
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

    // 1. Outer Base Rounded Loop (Y = 0)
    const outerPts = roundedRectXZ(2.9, 6.8, 0.25, 14);
    const outerCurve = new THREE.CatmullRomCurve3(outerPts.slice(0, -1), true);
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(outerPts),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.52,
        })
      )
    );

    // 2. Inner Platform Rounded Loop (Y = 0.28, centered around Z = 1.1)
    const innerPts = roundedRectXZ(2.3, 2.35, 0.2, 12).map(
      (p) => new THREE.Vector3(p.x, 0.28, p.z + 1.1)
    );
    const innerCurve = new THREE.CatmullRomCurve3(innerPts.slice(0, -1), true);
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(innerPts),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.42,
        })
      )
    );

    // 3. Central Spine Axis running all the way from front card (Z=+3.4) through back plate to back rail (Z=-3.4)
    const spineCurve = new THREE.LineCurve3(
      new THREE.Vector3(0, 0.52, 3.4),
      new THREE.Vector3(0, 0.52, -3.4)
    );
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0.52, 3.4),
          new THREE.Vector3(0, 0.52, -3.4),
        ]),
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.52,
        })
      )
    );

    // 4. Front-Left Origin Card (Z = +3.1) with inner rounded border & bright white triangle
    const originCard = makePanelXY(1.05, 1.05, 0.14, 0.72, 0.85);
    originCard.position.set(0, 0.52, 3.1);
    const innerBox = makePanelXY(0.64, 0.64, 0.09, 0.65, 0);
    originCard.add(innerBox);
    const triShape = new THREE.Shape();
    triShape.moveTo(0, 0.14);
    triShape.lineTo(-0.13, -0.1);
    triShape.lineTo(0.13, -0.1);
    triShape.closePath();
    const triMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(triShape),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    triMesh.position.z = 0.01;
    originCard.add(triMesh);
    root.add(originCard);

    // 5. Three Parallel Middle Vertical Cards side-by-side at Z = +1.75
    const colXs = [-0.82, 0, 0.82];
    colXs.forEach((cx) => {
      const card = makePanelXY(0.72, 0.82, 0.1, 0.62, 0.65);
      card.position.set(cx, 0.52, 1.75);
      const sock = makePanelXY(0.16, 0.16, 0.03, 0.6, 0.9);
      sock.position.z = 0.005;
      card.add(sock);
      root.add(card);
    });

    // 6. Wide 3-Node Horizontal Bar Plate at Z = +0.4
    const bar = makePanelXY(2.55, 0.76, 0.12, 0.66, 0.55);
    bar.position.set(0, 0.52, 0.4);
    colXs.forEach((cx) => {
      const sock = makePanelXY(0.15, 0.15, 0.03, 0.62, 0.9);
      sock.position.set(cx, 0, 0.005);
      bar.add(sock);
    });
    root.add(bar);

    // 7. Tall Back Square Plate at Z = -2.25
    const backPlate = makePanelXY(2.25, 2.05, 0.16, 0.6, 0.12);
    backPlate.position.set(0, 0.82, -2.25);
    root.add(backPlate);

    // 8. Six 3D Sinusoidal Wave Ribbons (from 3 bar nodes at Z=0.4 through focal point on backPlate Z=-2.25 to back rail Z=-3.4)
    const WAVE_PTS = 56;
    const waveConfigs = [
      { sx: -0.82, ampY: 0.75, ampX: -0.42, phase: 0.0, cycles: 1.35 },
      { sx: -0.82, ampY: -0.48, ampX: 0.36, phase: 0.9, cycles: 1.25 },
      { sx: 0.0, ampY: 0.88, ampX: 0.48, phase: 0.5, cycles: 1.5 },
      { sx: 0.0, ampY: -0.52, ampX: -0.44, phase: 1.7, cycles: 1.4 },
      { sx: 0.82, ampY: 0.68, ampX: -0.35, phase: 1.1, cycles: 1.3 },
      { sx: 0.82, ampY: -0.44, ampX: 0.42, phase: 2.4, cycles: 1.45 },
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
          opacity: 0.56,
        })
      );
      root.add(line);
      return { line, positions, cfg };
    });

    // 9. Moving Hollow Triangle Arrowheads
    const outerArrows = Array.from({ length: 8 }, () => {
      const a = makeHollowArrow();
      root.add(a);
      return a;
    });
    const innerArrows = Array.from({ length: 4 }, () => {
      const a = makeHollowArrow();
      root.add(a);
      return a;
    });
    const spineArrows = Array.from({ length: 4 }, () => {
      const a = makeHollowArrow();
      root.add(a);
      return a;
    });
    const waveArrows = Array.from({ length: 4 }, (_, idx) => {
      const a = makeHollowArrow();
      root.add(a);
      return { mesh: a, trackIdx: idx % waveTracks.length, offset: idx * 0.27 };
    });

    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.14;
      targetRotX = ny * 0.08;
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

      root.rotation.y += (targetRotY + Math.sin(t * 0.28) * 0.025 - root.rotation.y) * 0.05;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;

      // Update 3D sinusoidal wave ribbons passing through focal point (0, 0.52, -2.25)
      const swell = 0.78 + 0.28 * Math.sin(t * 0.95);
      for (const wt of waveTracks) {
        const { sx, ampY, ampX, phase, cycles } = wt.cfg;
        for (let i = 0; i <= WAVE_PTS; i++) {
          const u = i / WAVE_PTS; // 0 at Z=0.4, 1 at Z=-2.9
          const z = 0.4 - u * 3.3;
          // Envelope peaks between bar and backPlate, pinching smoothly to 0 at focal point u=0.803 (Z=-2.25)
          const focalU = 0.803;
          const pinch = Math.sin(((u / focalU) * Math.PI));
          const env = u < focalU ? Math.pow(Math.max(0, pinch), 0.75) : -Math.sin(((u - focalU) / (1 - focalU)) * Math.PI) * 0.45;

          const baseX = sx * (1 - Math.min(1, u / focalU));
          const x = baseX + Math.sin(u * Math.PI * cycles + t * 0.8 + phase) * ampX * env * swell;
          const y = 0.52 + Math.sin(u * Math.PI * (cycles + 0.35) + t * 1.05 + phase) * ampY * env * swell;

          wt.positions[i * 3] = x;
          wt.positions[i * 3 + 1] = y;
          wt.positions[i * 3 + 2] = z;
        }
        wt.line.geometry.attributes.position.needsUpdate = true;
      }

      // Outer perimeter arrows
      const outerBase = [0.06, 0.11, 0.18, 0.55, 0.6, 0.66, 0.73, 0.8];
      outerArrows.forEach((a, i) => {
        const u = (((outerBase[i] - t * 0.055) % 1) + 1) % 1;
        outerCurve.getPointAt(u, tmpPos);
        outerCurve.getTangentAt(u, tmpTan);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).sub(tmpTan);
        a.lookAt(lookTarget);
      });

      // Inner platform arrows
      const innerBase = [0.12, 0.24, 0.62, 0.74];
      innerArrows.forEach((a, i) => {
        const u = (((innerBase[i] + t * 0.075) % 1) + 1) % 1;
        innerCurve.getPointAt(u, tmpPos);
        innerCurve.getTangentAt(u, tmpTan);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).add(tmpTan);
        a.lookAt(lookTarget);
      });

      // Central spine arrows
      const spineBase = [0.14, 0.38, 0.62, 0.84];
      spineArrows.forEach((a, i) => {
        const u = (((spineBase[i] + t * 0.095) % 1) + 1) % 1;
        spineCurve.getPointAt(u, tmpPos);
        a.position.copy(tmpPos);
        lookTarget.copy(tmpPos).add(new THREE.Vector3(0, 0, -1));
        a.lookAt(lookTarget);
      });

      // Wave ribbon arrows
      waveArrows.forEach((wa) => {
        const wt = waveTracks[wa.trackIdx];
        const u = (((wa.offset + t * 0.11) % 1) + 1) % 1;
        const idx = Math.min(WAVE_PTS - 1, Math.floor(u * WAVE_PTS));
        const p = wt.positions;
        tmpPos.set(p[idx * 3], p[idx * 3 + 1], p[idx * 3 + 2]);
        lookTarget.set(p[(idx + 1) * 3], p[(idx + 1) * 3 + 1], p[(idx + 1) * 3 + 2]);
        wa.mesh.position.copy(tmpPos);
        wa.mesh.lookAt(lookTarget);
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
      className="w-full h-[400px] sm:h-[540px] lg:h-[680px] relative select-none overflow-hidden"
      aria-label="Stack Agnostic Integration 3D Architecture"
    />
  );
}
