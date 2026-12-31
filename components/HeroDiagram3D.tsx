"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Pixel-matched Three.js recreation of the Scale GenAI Portfolio Hero 3D cage
 * matching the exact camera angle (long axis sloping up-right, short axis down-right),
 * vertical upper dashed conduits, gliding middle-plane rounded badges,
 * vertical-drop -> flat bottom S-loop curves, and 7 front-edge multi-dash dock pads.
 */
export function HeroDiagram3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 670;

    const scene = new THREE.Scene();

    const frustum = 5.4;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2,
      (frustum * aspect) / 2,
      frustum / 2,
      -frustum / 2,
      0.1,
      100
    );
    // Negative-X, Positive-Z octant places the short edge on the left (sloping down-right)
    // and the long edge going up-right — matching the exact reference orientation.
    camera.position.set(-3.75, 3.05, 6.75);
    camera.lookAt(0, 0.04, 0);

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

    const W = 4.35;
    const D = 2.35;
    const R = 0.28;
    const TOP_Y = 1.84;
    const MID_Y = 0.14;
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
    root.add(createRoundedLoop(W, D, R, TOP_Y, 0x9ca3af, 0.42));
    root.add(createRoundedLoop(W, D, R, MID_Y, 0xffffff, 0.94));

    // Middle glass subtle translucent plane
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
        opacity: 0.025,
        side: THREE.DoubleSide,
      })
    );
    midFill.position.y = MID_Y;
    root.add(midFill);

    root.add(createRoundedLoop(W, D, R, BOT_Y, 0x71717a, 0.28));

    // 4 Corner vertical dashed edges
    const cornerX = W / 2 - R * 0.3;
    const cornerZ = D / 2 - R * 0.3;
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
        dashSize: 0.036,
        gapSize: 0.044,
        transparent: true,
        opacity: 0.36,
      });
      const line = new THREE.Line(geo, mat);
      line.computeLineDistances();
      root.add(line);
    });

    // 7 Bottom Dock Pads (3 parallel lanes of crisp micro-dashes along front long edge)
    const dockXs = [-1.62, -1.08, -0.54, 0.0, 0.54, 1.08, 1.62];
    const dockZ = D / 2 - 0.38;
    dockXs.forEach((dx) => {
      for (let lane = -1; lane <= 1; lane++) {
        for (let seg = 0; seg < 8; seg++) {
          const sx = dx + lane * 0.048;
          const sz = dockZ + seg * 0.036;
          const tickGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(sx, BOT_Y + 0.002, sz),
            new THREE.Vector3(sx + 0.012, BOT_Y + 0.002, sz + 0.022),
          ]);
          root.add(
            new THREE.Line(
              tickGeo,
              new THREE.LineBasicMaterial({
                color: 0xd4d4d8,
                transparent: true,
                opacity: 0.48,
              })
            )
          );
        }
      }
    });

    // 16 Dynamic drifting pipelines
    const CURVE_POINTS = 40;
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
      curlX: number;
      curlZ: number;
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
      { bx: -1.6, bz: 0.25, ax: 0.28, az: 0.42, fx: 0.26, fz: 0.22, ph: 0.2, dock: 0, badge: true, col: PEACH, cx: -0.25, cz: -0.55 },
      { bx: -1.42, bz: -0.42, ax: 0.32, az: 0.38, fx: 0.22, fz: 0.28, ph: 1.4, dock: 0, badge: true, col: PEACH, cx: 0.22, cz: -0.45 },
      { bx: -1.15, bz: 0.05, ax: 0.34, az: 0.48, fx: 0.2, fz: 0.25, ph: 2.6, dock: 1, badge: true, col: LAVENDER, cx: -0.28, cz: -0.62 },
      { bx: -0.92, bz: -0.38, ax: 0.38, az: 0.42, fx: 0.24, fz: 0.31, ph: 3.3, dock: 1, badge: true, col: PEACH, cx: 0.32, cz: -0.5 },
      { bx: -0.62, bz: 0.42, ax: 0.34, az: 0.38, fx: 0.28, fz: 0.2, ph: 0.9, dock: 2, badge: false, col: PEACH, cx: -0.3, cz: -0.58 },
      { bx: -0.42, bz: -0.25, ax: 0.32, az: 0.44, fx: 0.23, fz: 0.32, ph: 4.2, dock: 2, badge: false, col: LAVENDER, cx: 0.28, cz: -0.48 },
      { bx: -0.15, bz: 0.12, ax: 0.42, az: 0.46, fx: 0.19, fz: 0.26, ph: 1.9, dock: 3, badge: false, col: LAVENDER, cx: -0.26, cz: -0.65 },
      { bx: 0.12, bz: -0.48, ax: 0.36, az: 0.4, fx: 0.27, fz: 0.24, ph: 5.0, dock: 3, badge: false, col: PEACH, cx: 0.34, cz: -0.52 },
      { bx: 0.38, bz: 0.08, ax: 0.34, az: 0.44, fx: 0.22, fz: 0.3, ph: 2.2, dock: 4, badge: true, col: PEACH, cx: -0.25, cz: -0.6 },
      { bx: 0.62, bz: -0.35, ax: 0.36, az: 0.46, fx: 0.26, fz: 0.22, ph: 3.8, dock: 4, badge: false, col: LAVENDER, cx: 0.3, cz: -0.48 },
      { bx: 0.88, bz: 0.35, ax: 0.3, az: 0.38, fx: 0.29, fz: 0.25, ph: 0.5, dock: 5, badge: true, col: LAVENDER, cx: -0.28, cz: -0.55 },
      { bx: 1.12, bz: -0.18, ax: 0.32, az: 0.4, fx: 0.21, fz: 0.31, ph: 4.7, dock: 5, badge: false, col: PEACH, cx: 0.26, cz: -0.5 },
      { bx: 1.32, bz: 0.15, ax: 0.26, az: 0.42, fx: 0.25, fz: 0.24, ph: 1.1, dock: 6, badge: true, col: LAVENDER, cx: -0.24, cz: -0.58 },
      { bx: 1.56, bz: -0.28, ax: 0.22, az: 0.42, fx: 0.28, fz: 0.21, ph: 2.9, dock: 6, badge: false, col: PEACH, cx: 0.2, cz: -0.45 },
      { bx: -0.75, bz: 0.18, ax: 0.35, az: 0.42, fx: 0.2, fz: 0.27, ph: 4.0, dock: 2, badge: false, col: LAVENDER, cx: -0.22, cz: -0.52 },
      { bx: 0.25, bz: 0.45, ax: 0.34, az: 0.34, fx: 0.24, fz: 0.29, ph: 5.6, dock: 3, badge: false, col: PEACH, cx: 0.24, cz: -0.56 },
    ];

    specs.forEach((s) => {
      const topTri = createWireTriangle(0.08, 0xd4d4d8, 0.72);
      root.add(topTri);

      const vSegs = 22;
      const vPositions = new Float32Array((vSegs + 1) * 3);
      const vGeo = new THREE.BufferGeometry();
      vGeo.setAttribute("position", new THREE.BufferAttribute(vPositions, 3));
      const vMat = new THREE.LineDashedMaterial({
        color: 0xd4d4d8,
        dashSize: 0.036,
        gapSize: 0.038,
        transparent: true,
        opacity: s.badge ? 0.72 : 0.38,
      });
      const vLine = new THREE.Line(vGeo, vMat);
      root.add(vLine);

      let badgeGroup: THREE.Group | undefined;
      if (s.badge) {
        badgeGroup = new THREE.Group();
        badgeGroup.add(createRoundedLoop(0.36, 0.27, 0.055, 0.008, 0xffffff, 0.92));

        // Subtle translucent fill inside badge
        const fillGeo = new THREE.PlaneGeometry(0.3, 0.2);
        fillGeo.rotateX(-Math.PI / 2);
        const fillMesh = new THREE.Mesh(
          fillGeo,
          new THREE.MeshBasicMaterial({
            color: s.col,
            transparent: true,
            opacity: 0.08,
          })
        );
        fillMesh.position.y = 0.004;
        badgeGroup.add(fillMesh);

        const tri = createFilledTriangle(0.062, s.col, 0.95);
        tri.position.y = 0.012;
        badgeGroup.add(tri);
        root.add(badgeGroup);
      }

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
          opacity: s.badge ? 0.56 : 0.32,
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
        dockX: dockXs[s.dock],
        dockZ,
        curlX: s.cx,
        curlZ: s.cz,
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
      const h = container.clientHeight || 670;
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

    // 5-waypoint Catmull-Rom curve produces crisp vertical drop followed by graceful bottom S-loop
    const cp0 = new THREE.Vector3();
    const cp1 = new THREE.Vector3();
    const cp2 = new THREE.Vector3();
    const cp3 = new THREE.Vector3();
    const cp4 = new THREE.Vector3();
    const spline = new THREE.CatmullRomCurve3([cp0, cp1, cp2, cp3, cp4]);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      root.rotation.y += (targetRotY + Math.sin(t * 0.3) * 0.02 - root.rotation.y) * 0.05;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;

      for (const n of nodes) {
        const x = Math.max(
          -W / 2 + 0.36,
          Math.min(W / 2 - 0.36, n.baseX + Math.sin(t * n.freqX + n.phase) * n.ampX)
        );
        const z = Math.max(
          -D / 2 + 0.34,
          Math.min(D / 2 - 0.34, n.baseZ + Math.cos(t * n.freqZ + n.phase * 1.25) * n.ampZ)
        );

        n.topTri.position.set(x, TOP_Y + 0.004, z);
        if (n.badgeGroup) {
          n.badgeGroup.position.set(x, MID_Y, z);
        }

        // Upper vertical dashed drop (TOP_Y -> MID_Y)
        const vCount = n.vPositions.length / 3;
        for (let i = 0; i < vCount; i++) {
          const frac = i / (vCount - 1);
          n.vPositions[i * 3] = x;
          n.vPositions[i * 3 + 1] = TOP_Y - frac * (TOP_Y - MID_Y);
          n.vPositions[i * 3 + 2] = z;
        }
        n.vLine.geometry.attributes.position.needsUpdate = true;
        n.vLine.computeLineDistances();

        // Lower curve: vertical drop from MID_Y down to near BOT_Y, then sweeping loop on BOT_Y to dock
        const driftLoop = Math.sin(t * 0.45 + n.phase) * 0.12;
        cp0.set(x, MID_Y, z);
        cp1.set(x, BOT_Y + 0.62, z);
        cp2.set(
          x + n.curlX + driftLoop,
          BOT_Y + 0.04,
          Math.min(D / 2 - 0.42, z + 0.12)
        );
        cp3.set(
          n.dockX - n.curlX * 0.55,
          BOT_Y + 0.01,
          n.dockZ + n.curlZ
        );
        cp4.set(n.dockX, BOT_Y + 0.003, n.dockZ);

        const pts = spline.getPoints(CURVE_POINTS);
        for (let i = 0; i <= CURVE_POINTS; i++) {
          n.curvePositions[i * 3] = pts[i].x;
          n.curvePositions[i * 3 + 1] = pts[i].y;
          n.curvePositions[i * 3 + 2] = pts[i].z;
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
