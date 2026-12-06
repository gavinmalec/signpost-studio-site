import { useEffect, useRef, useState, type ReactNode } from "react";
import type * as T from "three";
import { createStage } from "./three-stage";

/*
 * A real-time 3D model of a Nairobi bungalow and its water system, built from real
 * CC0 materials (Poly Haven): clay roof tiles, white stucco, a pine door, lawn, brick
 * paving and a concrete tank pad, lit by a real sky. A ground tank, booster pump and a
 * rooftop tank on a steel stand are joined by pipes with water running through them.
 * On a supply day the county main runs; on a rationing day it stops and the tanks
 * carry the house. Without WebGL the 2D drawing is shown instead.
 */

type Mode = "supply" | "rationing";

export function House3D({ mode, fallback }: { mode: Mode; fallback: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const modeRef = useRef<Mode>(mode);
  const [failed, setFailed] = useState(false);
  modeRef.current = mode;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const { THREE, scene, pbr, loadModel, run, destroy } = await createStage(el);
      if (disposed) {
        destroy();
        return;
      }

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(12.5, 7.6, 14.5);
      camera.lookAt(0, 1.3, 0);

      const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
      sun.position.set(8, 12, 6);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
      sun.shadow.bias = -0.0004;
      sun.shadow.normalBias = 0.02;
      scene.add(sun);

      const solid = (color: number, roughness = 0.8, metalness = 0) =>
        new THREE.MeshStandardMaterial({ color, roughness, metalness });
      const shade = <M extends T.Mesh>(m: M) => {
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      };
      const box = (w: number, h: number, d: number, m: T.Material) =>
        shade(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m));
      const cyl = (r: number, h: number, m: T.Material, seg = 48) =>
        shade(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m));

      const model = new THREE.Group();
      scene.add(model);

      // Plot: a lawn on a slice of red murram, with a paved path and a tank pad
      const base = cyl(6.6, 0.4, solid(0x9b5a3a, 0.95), 96);
      base.position.y = -0.21;
      model.add(base);
      const lawn = shade(
        new THREE.Mesh(
          new THREE.CylinderGeometry(6.45, 6.45, 0.04, 96),
          pbr("grass", 6, { roughness: 1, color: 0xa9c47e }),
        ),
      );
      model.add(lawn);
      const path = box(1.3, 0.05, 3.4, pbr("paving", 1.4));
      path.position.set(0.2, 0.04, 4.0);
      model.add(path);
      const pad = box(2.2, 0.12, 2.2, pbr("pad", 1));
      pad.position.set(-3.9, 0.06, 1.3);
      model.add(pad);

      // House walls (white stucco), plinth band and verandah
      const W = 5.2;
      const D = 3.6;
      const H = 2.3;
      const stucco = pbr("wall", 1.6, { color: 0xf7f1e6 });
      const body = box(W, H, D, stucco);
      body.position.set(0, H / 2 + 0.05, 0);
      model.add(body);
      const plinth = box(W + 0.08, 0.32, D + 0.08, solid(0x7e766c, 0.95));
      plinth.position.set(0, 0.16, 0);
      model.add(plinth);
      const verandah = box(W + 0.6, 0.16, 1.5, pbr("pad", 1.2));
      verandah.position.set(0, 0.08, D / 2 + 0.7);
      model.add(verandah);
      for (const x of [-W / 2 + 0.1, W / 2 - 0.1]) {
        const post = box(0.2, H + 0.1, 0.2, stucco);
        post.position.set(x, H / 2 + 0.1, D / 2 + 1.35);
        model.add(post);
      }

      // Hip roof in real clay tiles: two trapezoids and two triangles
      const zc = 0.38;
      const roofGeo = (() => {
        const o = 0.55;
        const w = W / 2 + o;
        const d = D / 2 + o + 0.75;
        const h = 1.55;
        const r = w - d;
        const A = [-w, 0, -d + zc];
        const B = [w, 0, -d + zc];
        const C = [w, 0, d + zc];
        const Dd = [-w, 0, d + zc];
        const R1 = [-r, h, zc];
        const R2 = [r, h, zc];
        const tris = [
          [Dd, C, R2],
          [Dd, R2, R1],
          [B, A, R1],
          [B, R1, R2],
          [A, Dd, R1],
          [C, B, R2],
        ];
        const pos: number[] = [];
        const uv: number[] = [];
        for (const t of tris)
          for (const p of t) {
            const [x, y, z] = p as [number, number, number];
            pos.push(x, y, z);
            uv.push(x * 0.55, y * 0.9 + Math.abs(z - zc) * 0.5);
          }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        g.computeVertexNormals();
        return g;
      })();
      const roof = shade(new THREE.Mesh(roofGeo, pbr("roof", 1.6, { side: THREE.DoubleSide })));
      roof.position.y = H + 0.05;
      model.add(roof);
      const fascia = box(W + 1.18, 0.14, D + 2.7, solid(0xf4efe6, 0.8));
      fascia.position.set(0, H + 0.02, zc);
      model.add(fascia);

      // Door and windows
      const door = box(0.95, 1.75, 0.08, pbr("door", 1));
      door.position.set(0.35, 0.37 + 0.875, D / 2 + 0.02);
      model.add(door);
      const glass = new THREE.MeshPhysicalMaterial({
        color: 0x93b4cc,
        roughness: 0.05,
        metalness: 0.1,
        envMapIntensity: 1.4,
      });
      const frameMat = solid(0x30373f, 0.5, 0.3);
      const sillMat = solid(0xd8d0c4, 0.85);
      const windowAt = (x: number, z: number, rotY = 0) => {
        const g = new THREE.Group();
        g.add(box(1.25, 1.05, 0.08, frameMat));
        g.add(box(1.1, 0.9, 0.09, glass));
        g.add(box(0.04, 0.9, 0.1, frameMat));
        const s = box(1.4, 0.07, 0.22, sillMat);
        s.position.set(0, -0.56, 0.08);
        g.add(s);
        g.position.set(x, 1.55, z);
        g.rotation.y = rotY;
        model.add(g);
      };
      windowAt(-1.55, D / 2 + 0.01);
      windowAt(1.75, D / 2 + 0.01);
      windowAt(W / 2 + 0.01, -0.2, Math.PI / 2);

      // Steel stand with a ribbed black rooftop tank
      const steel = solid(0x7b838b, 0.4, 0.8);
      const tankMat = solid(0x1c1e21, 0.5, 0.05);
      const sx = W / 2 + 1.25;
      const stand = new THREE.Group();
      stand.position.set(sx, 0, -0.9);
      for (const [x, z] of [
        [-0.6, -0.6],
        [0.6, -0.6],
        [-0.6, 0.6],
        [0.6, 0.6],
      ] as const) {
        const leg = box(0.1, 3.4, 0.1, steel);
        leg.position.set(x, 1.7, z);
        stand.add(leg);
      }
      for (const y of [1.1, 2.3]) {
        const ring = box(1.3, 0.06, 1.3, steel);
        ring.position.y = y;
        stand.add(ring);
      }
      const deck = box(1.45, 0.1, 1.45, steel);
      deck.position.y = 3.42;
      stand.add(deck);
      const roofTank = cyl(0.66, 1.25, tankMat);
      roofTank.position.y = 4.1;
      const lid = cyl(0.32, 0.12, tankMat);
      lid.position.y = 4.78;
      stand.add(roofTank, lid);
      for (const y of [3.75, 4.05, 4.35]) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.665, 0.022, 8, 56), tankMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.y = y;
        stand.add(rib);
      }
      model.add(stand);

      // Ground tank and booster pump
      const groundTank = cyl(0.85, 1.4, tankMat);
      groundTank.position.set(-3.9, 0.82, 1.3);
      model.add(groundTank);
      for (const y of [0.45, 0.85, 1.25]) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.855, 0.025, 8, 56), tankMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.set(-3.9, y, 1.3);
        model.add(rib);
      }
      const pump = cyl(0.22, 0.45, solid(0x1a8cff, 0.35, 0.4));
      pump.rotation.z = Math.PI / 2;
      pump.position.set(-2.6, 0.36, 2.5);
      const pumpBase = box(0.62, 0.12, 0.42, solid(0x3c4247, 0.6, 0.4));
      pumpBase.position.set(-2.6, 0.12, 2.5);
      model.add(pump, pumpBase);

      // Pipes with flowing water
      const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
      const runs: { pts: T.Vector3[]; county?: boolean }[] = [
        {
          pts: [V(-6.4, 0.22, 2.9), V(-5.0, 0.22, 2.9), V(-4.55, 0.22, 2.2), V(-4.55, 1.0, 1.95)],
          county: true,
        },
        { pts: [V(-3.2, 0.36, 2.0), V(-2.85, 0.36, 2.5)] },
        {
          pts: [
            V(-2.35, 0.36, 2.5),
            V(-1.6, 0.36, 2.5),
            V(-1.4, 0.36, 2.25),
            V(W / 2 + 0.35, 0.36, 2.25),
            V(sx - 0.45, 0.36, -0.3),
            V(sx - 0.45, 3.7, -0.3),
            V(sx - 0.25, 3.95, -0.6),
          ],
        },
        {
          pts: [
            V(sx, 3.45, -0.9),
            V(sx, 3.0, -0.9),
            V(W / 2 + 0.2, 2.6, -0.9),
            V(W / 2 + 0.06, 2.1, -0.9),
          ],
        },
      ];
      const pipeMat = solid(0xd5dadf, 0.3, 0.7);
      const stripe = document.createElement("canvas");
      stripe.width = 64;
      stripe.height = 4;
      const sctx = stripe.getContext("2d")!;
      sctx.fillStyle = "#1565c0";
      sctx.fillRect(0, 0, 64, 4);
      sctx.fillStyle = "#6cbcff";
      sctx.fillRect(0, 0, 14, 4);
      const flows: { mat: T.MeshBasicMaterial; county: boolean }[] = [];
      for (const runDef of runs) {
        const curve = new THREE.CatmullRomCurve3(runDef.pts, false, "catmullrom", 0.05);
        model.add(
          shade(new THREE.Mesh(new THREE.TubeGeometry(curve, 140, 0.075, 12, false), pipeMat)),
        );
        const tex = new THREE.CanvasTexture(stripe);
        tex.wrapS = THREE.RepeatWrapping;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.repeat.set(curve.getLength() * 1.6, 1);
        const fm = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
        model.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 140, 0.082, 12, false), fm));
        flows.push({ mat: fm, county: !!runDef.county });
      }

      // Real potted plants (CC0 scan) by the door and on the verandah
      loadModel("/demo3d/plant/plant.gltf")
        .then((plant) => {
          if (disposed) return;
          const spots: [number, number, number][] = [
            [-0.55, D / 2 + 0.55, 1.1],
            [1.2, D / 2 + 0.55, 0.95],
            [-W / 2 - 0.3, D / 2 + 1.2, 1.25],
          ];
          for (const [x, z, s] of spots) {
            const p = plant.clone();
            p.scale.setScalar(s);
            p.position.set(x, 0.16, z);
            p.rotation.y = x * 2;
            model.add(p);
          }
        })
        .catch(() => {});

      let level = modeRef.current === "supply" ? 1 : 0;
      cleanup = run(camera, (t) => {
        const r = el.getBoundingClientRect();
        const through = 1 - (r.top + r.height) / (window.innerHeight + r.height);
        model.rotation.y = -0.6 + through * 0.9 + Math.sin(t * 0.25) * 0.04;
        const target = modeRef.current === "supply" ? 1 : 0;
        level += (target - level) * 0.06;
        for (const f of flows) {
          const on = f.county ? level : 1;
          f.mat.opacity = 0.2 + 0.75 * on;
          f.mat.map!.offset.x -= 0.02 * on;
        }
      });
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className="r-house3d">
      {failed ? fallback : null}
    </div>
  );
}
