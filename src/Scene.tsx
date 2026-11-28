import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const mobile = innerWidth < 768;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 7;
    const ACC = new THREE.Color("#ff6a1f");
    const BONE = new THREE.Color("#ece7dd");
    const BG = new THREE.Color("#0d0c0b");

    const core = new THREE.Group();
    scene.add(core);
    const ico = new THREE.IcosahedronGeometry(1.7, 1);
    const solid = new THREE.Mesh(ico, new THREE.MeshBasicMaterial({ color: BG, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    const wireMat = new THREE.LineBasicMaterial({ color: ACC, transparent: true, opacity: 0.7 });
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(ico), wireMat);
    const nodes = new THREE.Points(ico, new THREE.PointsMaterial({ color: BONE, size: 0.07, sizeAttenuation: true }));
    const inner = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.9, 0)), new THREE.LineBasicMaterial({ color: BONE, transparent: true, opacity: 0.35 }));
    core.add(solid, wire, nodes, inner);
    const rings: THREE.Mesh[] = [];
    [2.5, 3.1].forEach((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 160), new THREE.MeshBasicMaterial({ color: i ? BONE : ACC, transparent: true, opacity: i ? 0.3 : 0.8 }));
      m.rotation.x = Math.PI / 2 + i * 0.5;
      rings.push(m); core.add(m);
    });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), new THREE.MeshBasicMaterial({ color: ACC }));
    core.add(beacon);

    const N = mobile ? 900 : 2200;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 4 + Math.random() * 14, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t) * 0.7, r * Math.cos(p) - 4], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: BONE, size: 0.025, transparent: true, opacity: 0.55 }));
    scene.add(dust);

    const P = mobile ? 28 : 60;
    const pk = new Float32Array(P * 3), dir = new Float32Array(P * 3), spd = new Float32Array(P);
    const spawn = (i: number) => {
      const t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1), r = 9 + Math.random() * 4;
      const x = r * Math.sin(p) * Math.cos(t), y = r * Math.sin(p) * Math.sin(t), z = r * Math.cos(p);
      pk.set([x, y, z], i * 3);
      const l = Math.hypot(x, y, z);
      dir.set([-x / l, -y / l, -z / l], i * 3);
      spd[i] = 2.5 + Math.random() * 3;
    };
    for (let i = 0; i < P; i++) spawn(i);
    const pkGeo = new THREE.BufferGeometry();
    pkGeo.setAttribute("position", new THREE.BufferAttribute(pk, 3));
    const packets = new THREE.Points(pkGeo, new THREE.PointsMaterial({ color: ACC, size: 0.14, transparent: true, opacity: 0.95 }));
    core.add(packets);

    const resize = () => {
      const w = innerWidth, h = innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize(); addEventListener("resize", resize);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", onMove);

    let last = performance.now(), sv = 0, lastY = scrollY, raf = 0, time = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05); last = now; time += dt;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const p = scrollY / max;
      sv += ((scrollY - lastY) / Math.max(dt, 0.001) / 1500 - sv) * 0.1; lastY = scrollY;
      const v = Math.min(Math.abs(sv), 2);
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;

      const wide = innerWidth > 900;
      const tx = wide ? 2.6 * Math.cos(p * Math.PI * 5) : 0;
      const ty = wide ? 0 : 1.4 - Math.min(p * 12, 1.2);
      const tz = -Math.min(p * 14, 1) * (wide ? 2.5 : 3.5);
      core.position.x += (tx - core.position.x) * 0.05;
      core.position.y += (ty - core.position.y) * 0.05;
      core.position.z += (tz - core.position.z) * 0.05;
      const s = (mobile ? 0.7 : 1) * (1 + v * 0.12);
      core.scale.setScalar(s);
      core.rotation.y += dt * (reduce ? 0.03 : 0.22 + v * 0.8);
      core.rotation.x = Math.sin(time * 0.3) * 0.15 + p * 2;
      rings[0].rotation.z += dt * 0.5; rings[1].rotation.z -= dt * 0.25;
      rings[0].position.y = Math.sin(time * 0.9) * 1.7;
      const ringScale = Math.sqrt(Math.max(0.05, 1 - (rings[0].position.y / 1.9) ** 2));
      rings[0].scale.set(ringScale, ringScale, 1);
      beacon.position.set(Math.cos(time * 1.4) * 2.5 * 0.9, 0, Math.sin(time * 1.4) * 2.5 * 0.9);
      wireMat.opacity = 0.45 + v * 0.4 + Math.sin(time * 2) * 0.08;
      const pa = pkGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < P; i++) {
        const k = i * 3, d = spd[i] * dt * (1 + v);
        pk[k] += dir[k] * d; pk[k + 1] += dir[k + 1] * d; pk[k + 2] += dir[k + 2] * d;
        if (Math.hypot(pk[k], pk[k + 1], pk[k + 2]) < 1.75) spawn(i);
      }
      pa.needsUpdate = true;
      dust.rotation.y = p * Math.PI * 2 + time * 0.02;
      dust.rotation.x = p * 0.8;
      camera.position.x = mouse.x * 1.2; camera.position.y = -mouse.y * 0.8;
      camera.position.z = 7 - v * 0.8;
      camera.lookAt(0, 0, 0);
      canvas.style.transform = `translate3d(0,${scrollY}px,0)`;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize); removeEventListener("pointermove", onMove);
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); });
      renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute top-0 left-0 z-0 block w-full h-screen pointer-events-none" />;
}
