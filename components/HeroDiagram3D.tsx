"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Exact Three.js recreation of the Scale GenAI Portfolio Hero 3D diagram
 * observed in the 01-03-52.mp4 recording and close-up reference frames:
 * - Tall rounded 3-layer wireframe cage (top wireframe, bright middle glass plane, bottom wireframe)
 * - 16 live drifting data nodes whose top flat triangles, upper vertical dashed conduits,
 *   middle-plane rounded-square badges (coral-peach & periwinkle triangles), and lower solid
 *   Bezier curves (with sweeping arcs/loops) deform dynamically in real time
 * - 7 multi-dash parallel dock pads along the front-bottom edge
 */
export function HeroDiagram3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 660;

    const scene = new THREE.Scene();

    const frustum = 5.35;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2,
      (frustum * aspect) / 2,
      frustum / 2,
      -frustum / 2,
      0.1,
      100
    );
    camera.position.set(4.8, 3.35, 6.4);
    camera.lookAt(0, 0.02, 0);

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
    root.rotation.y = -0.14;
    scene.add(root);

    const W = 4.25;
    const D = 2.35;
    const R = 0.28;
    const TOP_Y = 1.82;
    const MID_Y = 0.16;
    const BOT_Y = -1.72;

    function roundedRectPoints(w: number, d: number, r: number, segs = 14) {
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

    function createWireTriangle(size: number, color: number, opacity: number) {
      const pts = [
        new THREE.Vector3(0, 0, -size * 0.55),
        new THREE.Vector3(-size * 0.65, 0, size * 0.45),
        new THREE.Vector3(size * 0.65, 0, size * 0.45),
        new THREE.Vector3(0, 0, -size * 0.55),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      return new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
    }

    function createFilledTriangle(size: number, color: number, opacity: number) {
      const shape = new THREE.Shape();
      shape.moveTo(0, size * 0.58);
      shape.lineTo(-size * 0.65, -size * 0.45);
      shape.lineTo(size * 0.65, -size * 0.45);
      shape.closePath();
      const geo = new THREE.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      return new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          side: THREE.DoubleSide,
        })
      );
    }

    // Top, Middle, and Bottom rounded wireframe frames
    root.add(createRoundedLoop(W, D, R, TOP_Y, 0x9ca3af, 0.52));
    root.add(createRoundedLoop(W, D, R, MID_Y, 0xffffff, 0.92));

    // Middle subtle translucent glass surface
    const midShape = new THREE.Shape();
    const mw = W / 2;
    const md = D / 2;
    midShape.moveTo(-mw + R, -md);
    midShape.lineTo(mw - R, -md);
    midShape.quadraticCurveTo(mw, -md, mw, -md + R);
    midShape.lineTo(mw, md - R);
    midShape.quadraticCurveTo(mw, md, mw - R, md);
    midShape.lineTo(-mw + R, md);
    midShape.quadraticCurveTo(-mw, md, -mw, md - R);
    midShape.lineTo(-mw, -md + R);
    midShape.quadraticCurveTo(-mw, -md, -mw + R, -md);
    const midFillGeo = new THREE.ShapeGeometry(midShape);
    midFillGeo.rotateX(Math.PI / 2);
    const midFill = new THREE.Mesh(
      midFillGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.028,
        side: THREE.DoubleSide,
      })
    );
    midFill.position.y = MID_Y;
    root.add(midFill);

    root.add(createRoundedLoop(W, D, R, BOT_Y, 0x71717a, 0.34));

    // 4 Corner vertical dashed edges
    const cornerX = W / 2 - R * 0.32;
    const cornerZ = D / 2 - R * 0.32;
    [
      [-cornerX, -cornerZ],
      [cornerX, -cornerZ],
      [cornerX, cornerZ],
      [-cornerX, cornerZ],
    ].forEach(([cx, cz]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(cx, TOP_Y, cz),
        new THREE.Vector3(cx, BOT_Y, cz),
      ]);
      const mat = new THREE.LineDashedMaterial({
        color: 0x9ca3af,
        dashSize: 0.04,
        gapSize: 0.05,
        transparent: true,
        opacity: 0.38,
      });
      const line = new THREE.Line(geo, mat);
      line.computeLineDistances();
      root.add(line);
    });

    // 7 Bottom Dock Pads (multi-dash micro-arrays along front edge)
    const dockPositions = [-1.58, -1.06, -0.54, -0.02, 0.5, 1.02, 1.54];
    dockPositions.forEach((dx) => {
      const dz = D / 2 - 0.36;
      for (let lane = -1; lane <= 1; lane++) {
        for (let seg = 0; seg < 6; seg++) {
          const sx = dx + lane * 0.055;
          const sz = dz + seg * 0.045;
          const tickGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(sx, BOT_Y + 0.002, sz),
            new THREE.Vector3(sx + 0.018, BOT_Y + 0.002, sz + 0.026),
          ]);
          root.add(
            new THREE.Line(
              tickGeo,
              new THREE.LineBasicMaterial({
                color: 0xd4d4d8,
                transparent: true,
                opacity: 0.52,
              })
            )
          );
        }
      }
    });

    // 16 Dynamic drifting pipelines
    const CURVE_POINTS = 32;
    interface PipelineNode {
      baseX: number;
      baseZ: number;
      ampX: number;
      ampZ: number;
      freqX: number;
      freqZ: number;
      phase: number;
      dockX: number;
      dockZ: number;
      loopBias: number;
      hasBadge: boolean;
      topTri: THREE.Line;
      vLine: THREE.Line;
      vPositions: Float32Array;
      badgeGroup?: THREE.Group;
      curveLine: THREE.Line;
      curvePositions: Float32Array;
    }

    const nodes: PipelineNode[] = [];
    const PEACH = 0xebb4ab;
    const LAVENDER = 0x9aa4ec;

    const specs = [
      { bx: -1.52, bz: -0.55, ax: 0.25, az: 0.42, fx: 0.32, fz: 0.24, ph: 0.2, dock: 0, badge: true, col: PEACH, loop: 0.22 },
      { bx: -1.25, bz: 0.38, ax: 0.35, az: 0.32, fx: 0.28, fz: 0.35, ph: 1.4, dock: 0, badge: true, col: PEACH, loop: -0.18 },
      { bx: -1.05, bz: -0.25, ax: 0.32, az: 0.48, fx: 0.22, fz: 0.29, ph: 2.6, dock: 1, badge: false, col: LAVENDER, loop: 0.28 },
      { bx: -0.82, bz: 0.15, ax: 0.42, az: 0.44, fx: 0.25, fz: 0.31, ph: 3.1, dock: 1, badge: true, col: LAVENDER, loop: -0.26 },
      { bx: -0.55, bz: -0.62, ax: 0.36, az: 0.36, fx: 0.34, fz: 0.22, ph: 0.9, dock: 2, badge: true, col: PEACH, loop: 0.24 },
      { bx: -0.35, bz: 0.48, ax: 0.28, az: 0.38, fx: 0.26, fz: 0.36, ph: 4.2, dock: 2, badge: false, col: PEACH, loop: -0.22 },
      { bx: -0.12, bz: -0.15, ax: 0.45, az: 0.46, fx: 0.21, fz: 0.27, ph: 1.9, dock: 3, badge: true, col: LAVENDER, loop: 0.3 },
      { bx: 0.08, bz: 0.28, ax: 0.38, az: 0.4, fx: 0.31, fz: 0.25, ph: 5.0, dock: 3, badge: false, col: PEACH, loop: -0.25 },
      { bx: 0.32, bz: -0.52, ax: 0.34, az: 0.44, fx: 0.24, fz: 0.33, ph: 2.2, dock: 3, badge: false, col: LAVENDER, loop: 0.2 },
      { bx: 0.55, bz: 0.05, ax: 0.4, az: 0.46, fx: 0.29, fz: 0.23, ph: 3.8, dock: 4, badge: true, col: PEACH, loop: -0.28 },
      { bx: 0.78, bz: -0.32, ax: 0.32, az: 0.4, fx: 0.35, fz: 0.28, ph: 0.5, dock: 4, badge: false, col: LAVENDER, loop: 0.26 },
      { bx: 0.95, bz: 0.45, ax: 0.36, az: 0.34, fx: 0.23, fz: 0.34, ph: 4.7, dock: 5, badge: true, col: LAVENDER, loop: -0.2 },
      { bx: 1.15, bz: -0.45, ax: 0.28, az: 0.42, fx: 0.27, fz: 0.26, ph: 1.1, dock: 5, badge: false, col: PEACH, loop: 0.24 },
      { bx: 1.38, bz: 0.12, ax: 0.26, az: 0.45, fx: 0.33, fz: 0.22, ph: 2.9, dock: 6, badge: true, col: LAVENDER, loop: -0.24 },
      { bx: 1.54, bz: -0.22, ax: 0.22, az: 0.38, fx: 0.26, fz: 0.3, ph: 5.5, dock: 6, badge: false, col: PEACH, loop: 0.18 },
      { bx: -0.68, bz: -0.02, ax: 0.38, az: 0.48, fx: 0.2, fz: 0.29, ph: 4.0, dock: 2, badge: false, col: LAVENDER, loop: 0.22 },
    ];

    specs.forEach((s) => {
      const topTri = createWireTriangle(0.08, 0xd4d4d8, 0.78);
      root.add(topTri);

      // Dashed vertical line from TOP_Y to MID_Y (with 14 intermediate vertices for dashed look)
      const vSegs = 22;
      const vPositions = new Float32Array((vSegs + 1) * 3);
      const vGeo = new THREE.BufferGeometry();
      vGeo.setAttribute("position", new THREE.BufferAttribute(vPositions, 3));
      const vMat = new THREE.LineDashedMaterial({
        color: 0xd4d4d8,
        dashSize: 0.036,
        gapSize: 0.038,
        transparent: true,
        opacity: s.badge ? 0.75 : 0.42,
      });
      const vLine = new THREE.Line(vGeo, vMat);
      root.add(vLine);

      let badgeGroup: THREE.Group | undefined;
      if (s.badge) {
        badgeGroup = new THREE.Group();
        badgeGroup.add(createRoundedLoop(0.36, 0.26, 0.055, 0.008, 0xffffff, 0.92));
        const tri = createFilledTriangle(0.062, s.col, 0.95);
        tri.position.y = 0.012;
        badgeGroup.add(tri);
        root.add(badgeGroup);
      }

      // Solid flowing curve from MID_Y down to BOT_Y dock
      const curvePositions = new Float32Array((CURVE_POINTS + 1) * 3);
      const curveGeo = new THREE.BufferGeometry();
      curveGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(curvePositions, 3)
      );
      const curveLine = new THREE.Line(
        curveGeo,
        new THREE.LineBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: s.badge ? 0.62 : 0.36,
        })
      );
      root.add(curveLine);

      nodes.push({
        baseX: s.bx,
        baseZ: s.bz,
        ampX: s.ax,
        ampZ: s.az,
        freqX: s.fx,
        freqZ: s.fz,
        phase: s.ph,
        dockX: dockPositions[s.dock],
        dockZ: D / 2 - 0.36,
        loopBias: s.loop,
        hasBadge: s.badge,
        topTri,
        vLine,
        vPositions,
        badgeGroup,
        curveLine,
        curvePositions,
      });
    });

    let targetRotX = 0;
    let targetRotY = -0.14;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.14 + nx * 0.14;
      targetRotX = ny * 0.06;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 660;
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

    const p0 = new THREE.Vector3();
    const p1 = new THREE.Vector3();
    const p2 = new THREE.Vector3();
    const p3 = new THREE.Vector3();
    const tmp = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      root.rotation.y +=
        (targetRotY + Math.sin(t * 0.32) * 0.025 - root.rotation.y) * 0.05;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;

      for (const n of nodes) {
        const x = Math.max(
          -W / 2 + 0.34,
          Math.min(W / 2 - 0.34, n.baseX + Math.sin(t * n.freqX + n.phase) * n.ampX)
        );
        const z = Math.max(
          -D / 2 + 0.32,
          Math.min(D / 2 - 0.32, n.baseZ + Math.cos(t * n.freqZ + n.phase * 1.3) * n.ampZ)
        );

        n.topTri.position.set(x, TOP_Y + 0.004, z);
        if (n.badgeGroup) {
          n.badgeGroup.position.set(x, MID_Y, z);
        }

        // Update vertical dashed line (TOP_Y -> MID_Y)
        const vCount = n.vPositions.length / 3;
        for (let i = 0; i < vCount; i++) {
          const frac = i / (vCount - 1);
          n.vPositions[i * 3] = x;
          n.vPositions[i * 3 + 1] = TOP_Y - frac * (TOP_Y - MID_Y);
          n.vPositions[i * 3 + 2] = z;
        }
        n.vLine.geometry.attributes.position.needsUpdate = true;
        n.vLine.computeLineDistances();

        // Update lower flowing Cubic Bezier curve (MID_Y -> BOT_Y dock)
        // Drops vertically out of MID_Y, arcs sideways/loops gently near BOT_Y, lands at dock
        p0.set(x, MID_Y, z);
        p1.set(x, MID_Y - 1.15, z);
        p2.set(
          n.dockX + n.loopBias + Math.sin(t * 0.5 + n.phase) * 0.14,
          BOT_Y + 0.12,
          n.dockZ - 0.65 - Math.abs(n.loopBias) * 0.9
        );
        p3.set(n.dockX, BOT_Y + 0.005, n.dockZ);

        for (let i = 0; i <= CURVE_POINTS; i++) {
          const u = i / CURVE_POINTS;
          const inv = 1 - u;
          tmp
            .set(0, 0, 0)
            .addScaledVector(p0, inv * inv * inv)
            .addScaledVector(p1, 3 * inv * inv * u)
            .addScaledVector(p2, 3 * inv * u * u)
            .addScaledVector(p3, u * u * u);
          n.curvePositions[i * 3] = tmp.x;
          n.curvePositions[i * 3 + 1] = tmp.y;
          n.curvePositions[i * 3 + 2] = tmp.z;
        }
        n.curveLine.geometry.attributes.position.needsUpdate = true;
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
      className="w-full h-[340px] sm:h-[500px] lg:h-[670px] relative select-none overflow-hidden"
      aria-label="Scale GenAI Portfolio Infrastructure 3D Architecture Diagram"
    />
  );
}
