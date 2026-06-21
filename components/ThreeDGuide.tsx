"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { FallbackMap2D } from "@/components/FallbackMap2D";

export function ThreeDGuide() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playingRef = useRef(true);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    let frameId = 0;
    let disposed = false;
    let cleanup = () => {};

    async function buildScene() {
      try {
        const THREE = await import("three");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
        const mount = mountRef.current;
        if (!mount || disposed) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf9f6ee);

        const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
        camera.position.set(4.5, 4, 5.5);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.shadowMap.enabled = true;
        mount.replaceChildren(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.minDistance = 3;
        controls.maxDistance = 9;
        controls.maxPolarAngle = Math.PI / 2.15;

        const ambient = new THREE.HemisphereLight(0xffffff, 0x170c79, 2.2);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
        keyLight.position.set(3, 6, 4);
        keyLight.castShadow = true;
        scene.add(keyLight);

        const floor = new THREE.Mesh(
          new THREE.CircleGeometry(3.35, 96),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        const kaaba = new THREE.Mesh(
          new THREE.BoxGeometry(1.35, 1.35, 1.35),
          new THREE.MeshStandardMaterial({ color: 0x17152a, roughness: 0.5, metalness: 0.08 })
        );
        kaaba.position.y = 0.72;
        kaaba.castShadow = true;
        scene.add(kaaba);

        const band = new THREE.Mesh(
          new THREE.BoxGeometry(1.39, 0.13, 1.39),
          new THREE.MeshStandardMaterial({ color: 0x8acbd0, roughness: 0.4 })
        );
        band.position.y = 1.02;
        scene.add(band);

        const radius = 2.3;
        const pathPoints = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2).getPoints(160);
        const pathGeometry = new THREE.BufferGeometry().setFromPoints(
          pathPoints.map((point) => new THREE.Vector3(point.x, 0.04, point.y))
        );
        const tawafPath = new THREE.LineLoop(
          pathGeometry,
          new THREE.LineBasicMaterial({ color: 0x8acbd0, linewidth: 4 })
        );
        scene.add(tawafPath);

        const person = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.08, 0.24, 4, 12),
          new THREE.MeshStandardMaterial({ color: 0x170c79, roughness: 0.45 })
        );
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0x8acbd0, roughness: 0.35 })
        );
        head.position.y = 0.25;
        person.add(body, head);
        scene.add(person);

        const maqam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.18, 0.18, 32),
          new THREE.MeshStandardMaterial({ color: 0xefe3ca, roughness: 0.2 })
        );
        maqam.position.set(1.45, 0.1, 1.15);
        scene.add(maqam);

        const hajar = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0x170c79, roughness: 0.3 })
        );
        hajar.position.set(-0.71, 0.82, -0.71);
        scene.add(hajar);

        let angle = 0;

        const resize = () => {
          if (!mountRef.current) return;
          const width = mountRef.current.clientWidth;
          const height = mountRef.current.clientHeight;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(mount);

        function animate() {
          if (disposed) return;
          if (playingRef.current) {
            angle -= 0.012;
          }
          person.position.set(Math.cos(angle) * radius, 0.28, Math.sin(angle) * radius);
          person.lookAt(0, 0.28, 0);
          controls.update();
          renderer.render(scene, camera);
          frameId = requestAnimationFrame(animate);
        }

        animate();
        setReady(true);

        cleanup = () => {
          resizeObserver.disconnect();
          cancelAnimationFrame(frameId);
          controls.dispose();
          renderer.dispose();
          mount.replaceChildren();
        };
      } catch {
        setFailed(true);
      }
    }

    buildScene();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  if (failed) {
    return <FallbackMap2D />;
  }

  return (
    <section className="mk-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-navy/10 bg-brand-cream/35 p-5">
        <div>
          <p className="text-sm font-black text-brand-teal">3D / Visual Guide</p>
          <h2 className="mt-1 text-2xl font-black text-brand-navy">نموونەی بینراوی تەواف</h2>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="mk-button gap-2"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {playing ? "وەستاندنی جووڵە" : "دەستپێکردنی جووڵە"}
        </button>
      </div>

      <div className="relative h-[440px] min-h-[360px] w-full bg-brand-mist md:h-[560px]">
        <div ref={mountRef} className="h-full w-full" />
        {!ready ? (
          <div className="absolute inset-0 grid place-items-center bg-brand-mist text-lg font-black text-brand-navy">
            بارکردنی بینراوی 3D...
          </div>
        ) : null}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap gap-2">
          {["کەعبە", "مەقامی ئیبراهیم", "حەجەری ئەسوەد", "ڕێگای تەواف"].map((label) => (
            <span key={label} className="rounded-full bg-white/88 px-3 py-2 text-xs font-black text-brand-navy shadow-sm backdrop-blur">
              {label}
            </span>
          ))}
        </div>
        <p className="pointer-events-none absolute bottom-4 left-4 rounded-lg bg-brand-navy/88 px-4 py-3 text-xs font-bold text-white backdrop-blur">
          بە دوو پەنجە یان ماوس بچەرخێنە و نزیک/دوور بکە.
        </p>
      </div>
    </section>
  );
}
