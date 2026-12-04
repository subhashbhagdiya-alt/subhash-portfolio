/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Pose } from "./poses";

// Three.js loads in the visitor's browser, so the build needs no new package.
// The character is built from simple shapes, so there is no model file to download.
// If anything fails (offline, blocked, no WebGL), the drawn hero stays on screen.
const THREE_URL = "https://esm.sh/three@0.160.0";

type Move = {
  /** Arm raise (radians, outward from the body). */
  r: number;
  l: number;
  /** Arms reaching forward. */
  fwd?: number;
  hop?: number;
  sway?: number;
  wave?: number;
  wink?: boolean;
  burst?: boolean;
};

const REST = 0.22;
const MOVES: Record<string, Move> = {
  idle: { r: REST, l: REST },
  wave: { r: 2.5, l: REST, wave: 0.4 },
  dance: { r: 1.7, l: 1.7, sway: 0.14, hop: 0.12, wave: 0.3 },
  cheer: { r: 2.7, l: 2.7, hop: 0.34 },
  jump: { r: 2.7, l: 2.7, hop: 0.4 },
  cast: { r: 0.5, l: 0.5, fwd: 1.4, burst: true },
  fix: { r: 0.5, l: 0.5, fwd: 1.4, burst: true },
  wink: { r: 2.2, l: REST, wave: 0.2, wink: true },
  point: { r: 1.5, l: REST, fwd: 0.3 },
};

/** A cute chibi character made of simple 3D shapes, with its own idle and tricks. */
export function Cutie3D({
  pose,
  reduced,
  onReady,
  children,
}: {
  pose: Pose;
  reduced: boolean;
  onReady?: (ready: boolean) => void;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const move = useRef<Move>(MOVES.idle!);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    move.current = MOVES[pose] ?? MOVES.idle!;
  }, [pose]);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let dead = false;
    let frame = 0;
    const cleanup: (() => void)[] = [];

    (async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return;
        const url = (value: string) => value;
        const THREE: any = await import(/* @vite-ignore */ url(THREE_URL));
        if (dead) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        scene.add(new THREE.HemisphereLight(0xffffff, 0xffc9e0, 1.9));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(2, 4, 5);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xff9ad5, 1.6);
        rim.position.set(-3, 2, -3);
        scene.add(rim);

        // ---- helpers
        const INK = 0x4a2a52;
        const mat = (color: number, extra: object = {}) =>
          new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...extra });
        const add = (parent: any, mesh: any, x = 0, y = 0, z = 0) => {
          mesh.position.set(x, y, z);
          parent.add(mesh);
          return mesh;
        };
        const ball = (r: number, color: number, sx = 1, sy = 1, sz = 1) => {
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat(color));
          mesh.scale.set(sx, sy, sz);
          return mesh;
        };
        // Soft dark outline: a slightly larger back-face copy.
        const outlined = (mesh: any, k = 1.07) => {
          const hull = new THREE.Mesh(
            mesh.geometry,
            new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }),
          );
          hull.scale.setScalar(k);
          mesh.add(hull);
          return mesh;
        };

        const SKIN = 0xfff0e4;
        const HAIR = 0xb9a0ff;
        const HOOD = 0xff8fbd;
        const PINK = 0xff9db8;

        // ---- character
        const root = new THREE.Group();
        const body = new THREE.Group();
        root.add(body);

        // torso, hoodie and legs
        add(body, outlined(ball(0.62, HOOD, 1, 1.08, 0.9)), 0, 0.62, 0);
        add(body, ball(0.2, 0xffe27a, 1, 1, 0.5), 0, 0.72, 0.52);
        for (const s of [-1, 1]) {
          add(body, outlined(ball(0.23, 0xffffff, 1, 0.8, 1.3), 1.1), s * 0.26, 0.04, 0.08);
        }

        // arms hang from shoulder pivots
        const makeArm = (side: number) => {
          const pivot = new THREE.Group();
          pivot.position.set(side * 0.64, 0.95, 0);
          const sleeve = outlined(
            new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.3, 8, 16), mat(HOOD)),
            1.1,
          );
          add(pivot, sleeve, 0, -0.26, 0);
          add(pivot, outlined(ball(0.17, SKIN), 1.1), 0, -0.56, 0);
          body.add(pivot);
          return pivot;
        };
        const armR = makeArm(1);
        const armL = makeArm(-1);

        // tail
        const tail = new THREE.Group();
        tail.position.set(0, 0.3, -0.5);
        add(tail, outlined(ball(0.14, HAIR, 1, 1.9, 1), 1.1), 0.18, 0.22, 0);
        add(tail, ball(0.1, 0xffffff), 0.32, 0.5, 0);
        body.add(tail);

        // head
        const head = new THREE.Group();
        head.position.set(0, 1.85, 0);
        body.add(head);
        add(head, outlined(ball(1, SKIN, 1.1, 0.96, 1), 1.05), 0, 0, 0);

        // hair cap and fringe
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(1.06, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
          mat(HAIR),
        );
        cap.scale.set(1.12, 0.98, 1.04);
        cap.rotation.x = -0.32;
        add(head, outlined(cap, 1.03), 0, 0.02, -0.02);
        for (const [x, y, w] of [
          [-0.5, 0.66, 0.34],
          [-0.12, 0.74, 0.3],
          [0.28, 0.72, 0.34],
          [0.62, 0.6, 0.28],
        ] as const) {
          add(head, outlined(ball(w, HAIR, 0.9, 1.1, 0.55), 1.06), x, y, 0.78);
        }

        // cat ears
        const ears: any[] = [];
        for (const s of [-1, 1]) {
          const ear = new THREE.Group();
          ear.position.set(s * 0.68, 0.86, 0.02);
          ear.rotation.z = -s * 0.42;
          add(ear, outlined(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.52, 4), mat(HAIR)), 1.08));
          add(ear, new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.3, 4), mat(PINK)), 0, -0.04, 0.12);
          head.add(ear);
          ears.push(ear);
        }

        // hair bow
        const bow = new THREE.Group();
        bow.position.set(0.74, 0.98, 0.5);
        bow.rotation.z = -0.4;
        for (const s of [-1, 1]) {
          const wing = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.34, 3), mat(0xff5f8f));
          wing.rotation.z = -s * Math.PI * 0.5;
          add(bow, outlined(wing, 1.1), s * 0.17, 0, 0);
        }
        add(bow, ball(0.09, 0xff3f78), 0, 0, 0.04);
        head.add(bow);

        // big sparkly eyes
        const eyes: any[] = [];
        for (const s of [-1, 1]) {
          const eye = new THREE.Group();
          eye.position.set(s * 0.38, -0.04, 0.88);
          add(eye, ball(0.26, 0x2b1d3a, 1, 1.28, 0.42), 0, 0, 0);
          add(eye, ball(0.2, 0x8a6bff, 1, 1.2, 0.4), 0, -0.02, 0.05);
          add(eye, ball(0.11, 0x2b1d3a, 1, 1.2, 0.4), 0, -0.02, 0.1);
          add(eye, ball(0.085, 0xffffff), 0.08, 0.14, 0.17);
          add(eye, ball(0.045, 0xffffff), -0.08, -0.1, 0.16);
          head.add(eye);
          eyes.push(eye);
        }

        // blush and smile
        for (const s of [-1, 1]) {
          const blush = new THREE.Mesh(
            new THREE.CircleGeometry(0.17, 24),
            new THREE.MeshBasicMaterial({ color: 0xff7fa3, transparent: true, opacity: 0.6 }),
          );
          blush.scale.set(1.3, 0.8, 1);
          blush.rotation.y = s * 0.55;
          add(head, blush, s * 0.66, -0.3, 0.78);
        }
        const smile = new THREE.Mesh(
          new THREE.TorusGeometry(0.1, 0.022, 8, 20, Math.PI),
          new THREE.MeshBasicMaterial({ color: 0xa4375a }),
        );
        smile.rotation.z = Math.PI;
        add(head, smile, 0, -0.28, 0.96);

        // soft shadow on the floor
        const shade = new THREE.Mesh(
          new THREE.CircleGeometry(0.9, 32),
          new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 }),
        );
        shade.rotation.x = -Math.PI / 2;
        shade.position.y = -0.2;
        root.add(shade);

        scene.add(root);

        // sparkles that float around the character
        const sparks = new THREE.Group();
        const sparkList: any[] = [];
        const sparkColors = [0xffe27a, 0xff9ad5, 0x9fe8ff, 0xffffff];
        for (let i = 0; i < 9; i++) {
          const mesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.1, 0),
            new THREE.MeshBasicMaterial({ color: sparkColors[i % 4]! }),
          );
          mesh.scale.set(0.7, 1.4, 0.7);
          sparks.add(mesh);
          sparkList.push(mesh);
        }
        root.add(sparks);

        // ---- frame the character whatever the container size
        const frame3 = new THREE.Box3().setFromObject(body);
        const size = frame3.getSize(new THREE.Vector3());
        const center = frame3.getCenter(new THREE.Vector3());
        const fit = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const tan = Math.tan((camera.fov * Math.PI) / 360);
          const needY = size.y * 0.5 + 0.55;
          const needX = size.x * 0.5 + 0.9;
          const distance = Math.max(needY / tan, needX / (tan * camera.aspect)) + size.z;
          camera.position.set(0, center.y + 0.1, distance);
          camera.lookAt(0, center.y, 0);
          camera.updateProjectionMatrix();
        };
        fit();
        const resize = new ResizeObserver(fit);
        resize.observe(host);

        // ---- animation
        const tween = { r: REST, l: REST, fwd: 0, hop: 0, sway: 0, burst: 0 };
        const ease = (from: number, to: number, k: number) => from + (to - from) * k;
        const clock = new THREE.Clock();
        let t = 0;
        const tick = () => {
          frame = requestAnimationFrame(tick);
          if (host.closest("[data-paused]")) {
            clock.getDelta();
            return;
          }
          const dt = Math.min(clock.getDelta(), 0.05);
          if (!reduced) t += dt;
          const m = move.current;
          const k = Math.min(1, dt * 9);
          tween.r = ease(tween.r, m.r, k);
          tween.l = ease(tween.l, m.l, k);
          tween.fwd = ease(tween.fwd, m.fwd ?? 0, k);
          tween.hop = ease(tween.hop, m.hop ?? 0, k);
          tween.sway = ease(tween.sway, m.sway ?? 0, k);
          tween.burst = ease(tween.burst, m.burst ? 1 : 0, k);

          const waving = Math.sin(t * 10) * (m.wave ?? 0);
          armR.rotation.z = tween.r + waving;
          armL.rotation.z = -(tween.l + (m.sway ? -waving : 0));
          armR.rotation.x = -tween.fwd;
          armL.rotation.x = -tween.fwd;

          const hop = Math.abs(Math.sin(t * 5)) * tween.hop;
          body.position.y = Math.sin(t * 2.2) * 0.035 + hop;
          body.scale.y = 1 + Math.sin(t * 2.2) * 0.012;
          body.rotation.z = Math.sin(t * 5) * tween.sway;
          head.rotation.z = Math.sin(t * 1.3) * 0.07;
          head.rotation.y = Math.sin(t * 0.9) * 0.14;
          tail.rotation.z = Math.sin(t * 3) * 0.32;
          ears[0].rotation.z = 0.42 + Math.sin(t * 4.5) * 0.03;
          ears[1].rotation.z = -0.42 - Math.sin(t * 4.1) * 0.03;
          shade.scale.setScalar(1 - hop * 0.6);

          const blink = t % 3.4 < 0.12 ? 0.1 : 1;
          eyes[0].scale.y = m.wink ? 0.1 : blink;
          eyes[1].scale.y = blink;

          sparkList.forEach((mesh, i) => {
            const angle = t * 0.8 + (i * Math.PI * 2) / sparkList.length;
            const radius = ease(1.45, 2, tween.burst) + Math.sin(t * 1.7 + i) * 0.1;
            mesh.position.set(
              Math.cos(angle) * radius,
              1.15 + Math.sin(t * 1.3 + i * 1.7) * 0.7 + hop,
              Math.sin(angle) * radius * 0.5,
            );
            mesh.rotation.y = t * 2 + i;
            mesh.scale.setScalar(1 + tween.burst * 0.6);
            mesh.scale.y *= 1.4;
          });

          renderer.render(scene, camera);
        };
        tick();

        cleanup.push(() => {
          cancelAnimationFrame(frame);
          resize.disconnect();
          scene.traverse((obj: any) => {
            obj.geometry?.dispose?.();
            const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
            materials.forEach((material: any) => material?.dispose?.());
          });
          renderer.dispose();
          renderer.domElement.remove();
        });
        setReady(true);
        onReady?.(true);
      } catch {
        // Keep the drawn hero.
      }
    })();

    return () => {
      dead = true;
      cleanup.forEach((fn) => fn());
      onReady?.(false);
    };
    // The scene is built once; pose changes go through the move ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative size-full">
      <div ref={box} className="absolute inset-0" aria-hidden="true" />
      <div className="size-full" hidden={ready}>
        {children}
      </div>
    </div>
  );
}
