import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ============================================================
   Fondo 3D del Hero: polvo estelar + nebulosas + estrellas fugaces
   ============================================================ */

// Textura circular suave generada al vuelo (para las partículas)
function makeCircleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.65)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Textura alargada con degradado (estela de las estrellas fugaces)
function makeTrailTexture() {
  const w = 256, h = 16;
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(0.75, "rgba(200,215,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,1)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  return new THREE.CanvasTexture(canvas);
}

// Textura radial difusa para las nebulosas (mancha de color suave)
function makeNebulaTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(0.4, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function DustLayer({ count, spread, size, opacity, speed, depth, mouse, hue, twinkle = false }) {
  const groupRef = useRef();
  const matRef = useRef();
  const tex = useMemo(makeCircleTexture, []);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const base = new THREE.Color();
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * depth;
      // blanco frío en su mayoría, con algunos acentos azules
      const t = Math.random();
      if (t > 0.82) base.setHSL(hue, 0.7, 0.62);
      else base.setHSL(0.62, 0.1, 0.85 + Math.random() * 0.15);
      colors[i * 3] = base.r;
      colors[i * 3 + 1] = base.g;
      colors[i * 3 + 2] = base.b;
    }
    return { positions, colors };
  }, [count, spread, depth, hue]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * speed;
    groupRef.current.rotation.z += delta * speed * 0.3;
    const tx = mouse.current.y * 0.18;
    const ty = mouse.current.x * 0.18;
    groupRef.current.rotation.x += (tx - groupRef.current.rotation.x) * 0.04;
    groupRef.current.position.x += (ty * 1.4 - groupRef.current.position.x) * 0.04;
    // Parpadeo sutil de la capa completa
    if (twinkle && matRef.current) {
      matRef.current.opacity = opacity * (0.82 + 0.18 * Math.sin(state.clock.elapsedTime * 1.4 + phase));
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          ref={matRef}
          map={tex}
          size={size}
          sizeAttenuation
          transparent
          opacity={opacity}
          vertexColors
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Nebulosa: mancha de color difusa que "respira" y sigue al ratón
function Nebula({ mouse, color, position, radius, opacity, breathSpeed = 0.35 }) {
  const ref = useRef();
  const matRef = useRef();
  const tex = useMemo(makeNebulaTexture, []);
  const base = useMemo(() => ({ x: position[0], y: position[1] }), [position]);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    // deriva hacia el ratón
    ref.current.position.x += (base.x + mouse.current.x * 2 - ref.current.position.x) * 0.03;
    ref.current.position.y += (base.y - mouse.current.y * 1.5 - ref.current.position.y) * 0.03;
    // respiración: escala y opacidad oscilan lentamente
    const b = Math.sin(state.clock.elapsedTime * breathSpeed + phase);
    const s = 1 + b * 0.08;
    ref.current.scale.set(s, s, 1);
    if (matRef.current) matRef.current.opacity = opacity * (0.85 + 0.15 * b);
  });

  return (
    <mesh ref={ref} position={position}>
      <circleGeometry args={[radius, 48]} />
      <meshBasicMaterial
        ref={matRef}
        map={tex}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// Estrella fugaz: estela que cruza la escena de vez en cuando
function ShootingStar({ trailTex }) {
  const ref = useRef();
  const state = useRef({
    t: 2 + Math.random() * 6, // espera inicial
    active: false,
    from: new THREE.Vector3(),
    to: new THREE.Vector3(),
    duration: 1,
  });

  const spawn = () => {
    const s = state.current;
    const y = 1 + Math.random() * 4.5;
    const z = -4 - Math.random() * 4;
    const dir = Math.random() > 0.5 ? 1 : -1;
    s.from.set(-14 * dir, y + 2 + Math.random() * 2, z);
    s.to.set(14 * dir, y - 2, z);
    s.duration = 0.9 + Math.random() * 0.7;
    s.t = 0;
    s.active = true;
    if (ref.current) {
      const angle = Math.atan2(s.to.y - s.from.y, s.to.x - s.from.x);
      ref.current.rotation.z = angle;
      ref.current.scale.x = dir; // la estela apunta en el sentido del movimiento
    }
  };

  useFrame((_, delta) => {
    const s = state.current;
    if (!ref.current) return;
    s.t += delta;
    if (!s.active) {
      ref.current.visible = false;
      if (s.t > 0) return spawn();
      return;
    }
    const p = s.t / s.duration;
    if (p >= 1) {
      s.active = false;
      s.t = -(4 + Math.random() * 9); // pausa hasta la siguiente
      ref.current.visible = false;
      return;
    }
    ref.current.visible = true;
    ref.current.position.lerpVectors(s.from, s.to, p);
    // fundido de entrada y salida
    const fade = Math.sin(p * Math.PI);
    ref.current.material.opacity = 0.75 * fade;
  });

  return (
    <mesh ref={ref} visible={false}>
      <planeGeometry args={[3.2, 0.055]} />
      <meshBasicMaterial
        map={trailTex}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function ShootingStars({ count = 3 }) {
  const trailTex = useMemo(makeTrailTexture, []);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <ShootingStar key={i} trailTex={trailTex} />
      ))}
    </>
  );
}

function CameraRig({ mouse }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (mouse.current.y * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Background3D() {
  const mouse = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  // En pantallas táctiles/pequeñas bajamos partículas y resolución:
  // mismo aspecto, mucha menos batería y GPU.
  const [isMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
  );
  const density = isMobile ? 0.5 : 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const handleMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 70 }}
        dpr={isMobile ? [1, 1.5] : [1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#07070b", 9, 22]} />

        {/* Nebulosas: azul principal + violeta secundaria + brillo cian lejano */}
        <Nebula mouse={mouse} color="#22408f" position={[2.5, 0, -6]} radius={6} opacity={0.2} />
        <Nebula mouse={mouse} color="#5b2a86" position={[-4.5, 1.8, -8]} radius={5} opacity={0.13} breathSpeed={0.25} />
        <Nebula mouse={mouse} color="#1a6d7a" position={[0.5, -3, -10]} radius={7} opacity={0.08} breathSpeed={0.18} />

        {/* Capas de polvo estelar con parpadeo */}
        <DustLayer count={Math.round(1600 * density)} spread={26} depth={16} size={0.05} opacity={0.55} speed={0.012} mouse={mouse} hue={0.62} />
        <DustLayer count={Math.round(1100 * density)} spread={18} depth={12} size={0.08} opacity={0.85} speed={0.02} mouse={mouse} hue={0.62} twinkle />
        <DustLayer count={Math.round(500 * density)} spread={10} depth={8} size={0.13} opacity={0.95} speed={0.03} mouse={mouse} hue={0.6} twinkle />

        {/* Estrellas fugaces ocasionales (se desactivan con reduced-motion) */}
        {!reducedMotion && <ShootingStars count={isMobile ? 2 : 3} />}

        <CameraRig mouse={mouse} />
      </Canvas>
    </div>
  );
}
