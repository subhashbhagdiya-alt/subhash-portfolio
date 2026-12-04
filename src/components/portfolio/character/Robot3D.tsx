/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Pose } from "./poses";

// Three.js and the model load in the visitor's browser, so the build needs no new package.
// If anything fails (offline, blocked, no WebGL), the drawn hero stays on screen.
const THREE_URL = "https://esm.sh/three@0.160.0";
const LOADER_URL = "https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";
// RobotExpressive by Tomás Laulhé, CC0, from the three.js examples.
const MODEL_URL =
  "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/RobotExpressive/RobotExpressive.glb";

const CLIP: Partial<Record<Pose, string>> = {
  wave: "Wave",
  dance: "Dance",
  cheer: "Jump",
  jump: "Jump",
  cast: "ThumbsUp",
  wink: "Yes",
  point: "ThumbsUp",
};

type Player = { play: (clip: string) => void; dispose: () => void };

/** A real 3D model with its own animations. `children` is shown until it is ready. */
export function Robot3D({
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
  const player = useRef<Player | null>(null);
  const [ready, setReady] = useState(false);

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
        const { GLTFLoader }: any = await import(/* @vite-ignore */ url(LOADER_URL));
        const gltf: any = await new GLTFLoader().loadAsync(MODEL_URL);
        if (dead) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(0, 2.4, 9);
        camera.lookAt(0, 1.7, 0);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x334466, 2.2));
        const key = new THREE.DirectionalLight(0xffffff, 2.6);
        key.position.set(3, 6, 5);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x66ccff, 2);
        rim.position.set(-4, 3, -4);
        scene.add(rim);

        const model = gltf.scene;
        scene.add(model);
        const mixer = new THREE.AnimationMixer(model);
        const clips: Record<string, any> = {};
        for (const clip of gltf.animations) clips[clip.name] = clip;
        let current: any = null;
        const play = (name: string) => {
          const clip = clips[name] ?? clips.Idle;
          if (!clip) return;
          const next = mixer.clipAction(clip);
          if (next === current) return;
          next.reset().fadeIn(0.3).play();
          current?.fadeOut(0.3);
          current = next;
          // One-shot emotes return to idle.
          if (name !== "Idle") {
            next.setLoop(THREE.LoopOnce, 1);
            next.clampWhenFinished = true;
          }
        };
        play("Idle");
        player.current = { play, dispose: () => {} };

        const size = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        size();
        const resize = new ResizeObserver(size);
        resize.observe(host);

        const clock = new THREE.Clock();
        const tick = () => {
          frame = requestAnimationFrame(tick);
          if (!host.closest("[data-paused]")) {
            mixer.update(reduced ? 0 : clock.getDelta());
            renderer.render(scene, camera);
          } else {
            clock.getDelta();
          }
        };
        tick();
        cleanup.push(() => {
          cancelAnimationFrame(frame);
          resize.disconnect();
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
      player.current = null;
      onReady?.(false);
    };
    // The scene is built once; pose changes go through the player ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    player.current?.play(CLIP[pose] ?? "Idle");
  }, [pose, ready]);

  return (
    <div className="relative size-full">
      <div ref={box} className="absolute inset-0" aria-hidden="true" />
      <div className="size-full" hidden={ready}>
        {children}
      </div>
    </div>
  );
}
