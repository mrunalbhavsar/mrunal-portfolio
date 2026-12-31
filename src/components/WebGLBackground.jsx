import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import './WebGLBackground.css';

// Well-separated perimeter positions — anchored on scroll, reactive to cursor
const ORB_SPECS = [
  { id: 'orb-lavender', position: [5.9, 0.8, -3.2], radius: 0.84, color: '#b99aff', speed: 0.65, depth: 0.45 },
  { id: 'orb-sky', position: [-6.0, -2.5, -3.0], radius: 0.78, color: '#82d5f4', speed: 0.55, depth: 0.5 },
  { id: 'orb-pink', position: [3.6, -3.1, -4.6], radius: 0.56, color: '#ff9fcb', speed: 0.8, depth: 0.34 },
  { id: 'orb-mint', position: [-6.1, 3.0, -3.8], radius: 0.58, color: '#91e2c4', speed: 0.62, depth: 0.38 },
  { id: 'orb-peach', position: [-2.7, 3.3, -5.4], radius: 0.48, color: '#ffd09a', speed: 0.72, depth: 0.28 },
  { id: 'orb-iris', position: [0.3, -3.5, -5.6], radius: 0.44, color: '#a689ff', speed: 0.68, depth: 0.24 },
];

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function AmbientSculptureField({ pointerRef, reducedMotion, isMobile }) {
  const fieldRef = useRef(null);
  const ringRef = useRef(null);
  const ringSmallRef = useRef(null);
  const torusRef = useRef(null);
  const crystalRef = useRef(null);
  const capsuleRef = useRef(null);
  const icosaRef = useRef(null);
  const orbRefs = useRef([]);

  const visibleOrbs = useMemo(
    () => (isMobile ? ORB_SPECS.slice(0, 4) : ORB_SPECS),
    [isMobile]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const pointer = pointerRef.current;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    // Gentle whole-scene tilt reacting strictly to cursor (anchored on scroll)
    if (fieldRef.current) {
      const targetRotY = pointer.x * 0.14;
      const targetRotX = -pointer.y * 0.09;
      fieldRef.current.rotation.y = THREE.MathUtils.lerp(fieldRef.current.rotation.y, targetRotY, dt * 3);
      fieldRef.current.rotation.x = THREE.MathUtils.lerp(fieldRef.current.rotation.x, targetRotX, dt * 3);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.06 + pointer.x * 0.18;
      ringRef.current.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.15) * 0.06 - pointer.y * 0.16;
    }

    if (ringSmallRef.current) {
      ringSmallRef.current.rotation.z = -t * 0.12 - pointer.x * 0.28;
      ringSmallRef.current.rotation.y = t * 0.1 + pointer.y * 0.25;
      ringSmallRef.current.position.x = THREE.MathUtils.lerp(ringSmallRef.current.position.x, 5.7 + pointer.x * 0.35, dt * 3);
      ringSmallRef.current.position.y = THREE.MathUtils.lerp(ringSmallRef.current.position.y, 3.0 + pointer.y * 0.3, dt * 3);
    }

    if (torusRef.current) {
      torusRef.current.rotation.y = -t * 0.1 + pointer.x * 0.24;
      torusRef.current.rotation.x = Math.PI * 0.24 - pointer.y * 0.2;
      torusRef.current.position.x = THREE.MathUtils.lerp(torusRef.current.position.x, -3.2 + pointer.x * 0.3, dt * 3);
      torusRef.current.position.y = THREE.MathUtils.lerp(torusRef.current.position.y, -3.3 + pointer.y * 0.25, dt * 3);
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.24 + pointer.x * 0.55;
      crystalRef.current.rotation.x = t * 0.16 - pointer.y * 0.45;
      crystalRef.current.position.x = THREE.MathUtils.lerp(crystalRef.current.position.x, 3.4 + pointer.x * 0.42, dt * 3.2);
      crystalRef.current.position.y = THREE.MathUtils.lerp(crystalRef.current.position.y, 2.75 + pointer.y * 0.36, dt * 3.2);
    }

    if (capsuleRef.current) {
      capsuleRef.current.rotation.z = 0.55 + Math.sin(t * 0.2) * 0.14 + pointer.x * 0.3;
      capsuleRef.current.rotation.x = t * 0.12 - pointer.y * 0.32;
      capsuleRef.current.position.x = THREE.MathUtils.lerp(capsuleRef.current.position.x, -5.5 + pointer.x * 0.4, dt * 3.2);
      capsuleRef.current.position.y = THREE.MathUtils.lerp(capsuleRef.current.position.y, 0.2 + pointer.y * 0.34, dt * 3.2);
    }

    if (icosaRef.current) {
      icosaRef.current.rotation.y = -t * 0.18 + pointer.x * 0.48;
      icosaRef.current.rotation.z = t * 0.12 + pointer.y * 0.35;
      icosaRef.current.position.x = THREE.MathUtils.lerp(icosaRef.current.position.x, 5.95 + pointer.x * 0.38, dt * 3.2);
      icosaRef.current.position.y = THREE.MathUtils.lerp(icosaRef.current.position.y, -2.25 + pointer.y * 0.32, dt * 3.2);
    }

    visibleOrbs.forEach((orb, idx) => {
      const mesh = orbRefs.current[idx];
      if (!mesh) return;
      const targetX = orb.position[0] + pointer.x * orb.depth;
      const targetY = orb.position[1] + pointer.y * orb.depth;
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, dt * 3);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, dt * 3);
      mesh.rotation.y = t * 0.2 * orb.speed + pointer.x * 0.35;
      mesh.rotation.x = -pointer.y * 0.25;
    });
  });

  return (
    <group ref={fieldRef}>
      {/* Far center pearl-chrome architectural ring (well separated in Z) */}
      <mesh ref={ringRef} position={[0.4, 0.15, -7.8]} scale={isMobile ? 0.65 : 1}>
        <torusGeometry args={[2.6, 0.036, 24, 128]} />
        <meshStandardMaterial
          color="#ebe6f5"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Top-right delicate halo ring */}
      {!isMobile && (
        <mesh ref={ringSmallRef} position={[5.7, 3.0, -4.4]}>
          <torusGeometry args={[0.88, 0.026, 20, 96]} />
          <meshStandardMaterial
            color="#cbb8ff"
            metalness={0.88}
            roughness={0.24}
            envMapIntensity={1.45}
          />
        </mesh>
      )}

      {/* Bottom-left sculpted glass torus */}
      <mesh ref={torusRef} position={[-3.2, -3.3, -5.8]} scale={isMobile ? 0.56 : 0.78}>
        <torusGeometry args={[1.25, 0.12, 24, 96]} />
        <meshPhysicalMaterial
          color="#d8f0fb"
          roughness={0.14}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={0.85}
          iridescenceIOR={1.32}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* Upper-right faceted lavender crystal octahedron */}
      <Float speed={reducedMotion ? 0 : 0.85} rotationIntensity={0.18} floatIntensity={0.32}>
        <mesh ref={crystalRef} position={[3.4, 2.75, -4.2]} scale={isMobile ? 0.52 : 0.74}>
          <octahedronGeometry args={[0.58, 0]} />
          <meshPhysicalMaterial
            color="#d8c8ff"
            roughness={0.12}
            metalness={0.26}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={1}
            iridescenceIOR={1.4}
            envMapIntensity={1.5}
          />
        </mesh>
      </Float>

      {/* Mid-left soft mint glass capsule rod (desktop/tablet) */}
      {!isMobile && (
        <Float speed={reducedMotion ? 0 : 0.75} rotationIntensity={0.15} floatIntensity={0.3}>
          <mesh ref={capsuleRef} position={[-5.5, 0.2, -3.6]}>
            <capsuleGeometry args={[0.24, 0.88, 16, 32]} />
            <meshPhysicalMaterial
              color="#a8ebd2"
              roughness={0.16}
              metalness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.08}
              iridescence={0.75}
              envMapIntensity={1.35}
            />
          </mesh>
        </Float>
      )}

      {/* Lower-right pastel pink faceted icosahedron pebble */}
      <Float speed={reducedMotion ? 0 : 0.92} rotationIntensity={0.16} floatIntensity={0.3}>
        <mesh ref={icosaRef} position={[5.95, -2.25, -3.8]} scale={isMobile ? 0.5 : 0.68}>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshPhysicalMaterial
            color="#ffb5d7"
            roughness={0.15}
            metalness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.82}
            envMapIntensity={1.35}
          />
        </mesh>
      </Float>

      {/* Floating physical pastel glass spheres */}
      {visibleOrbs.map((orb, idx) => (
        <Float
          key={orb.id}
          speed={reducedMotion ? 0 : orb.speed * 1.1}
          rotationIntensity={reducedMotion ? 0 : 0.16}
          floatIntensity={reducedMotion ? 0 : 0.34}
        >
          <mesh
            ref={(node) => {
              orbRefs.current[idx] = node;
            }}
            position={orb.position}
            scale={isMobile ? 0.58 : 1}
          >
            <sphereGeometry args={[orb.radius, isMobile ? 28 : 48, isMobile ? 28 : 48]} />
            <meshPhysicalMaterial
              color={orb.color}
              roughness={0.14}
              metalness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.08}
              iridescence={0.9}
              iridescenceIOR={1.35}
              iridescenceThicknessRange={[160, 480]}
              envMapIntensity={1.35}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function WebGLBackground() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [canRender, setCanRender] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setCanRender(supportsWebGL());
    const mobileMq = window.matchMedia('(max-width: 760px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(motionMq.matches);
    };
    update();
    mobileMq.addEventListener('change', update);
    motionMq.addEventListener('change', update);
    return () => {
      mobileMq.removeEventListener('change', update);
      motionMq.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  if (!canRender) return null;

  return (
    <div className="webgl-bg" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 1.75]}
        camera={{ position: [0, 0, 8.6], fov: 42 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        style={{ background: 'transparent' }}
      >
        <fog attach="fog" args={['#faf8f5', 7.5, 19]} />
        <ambientLight intensity={0.62} color="#fffaf5" />
        <directionalLight position={[5, 6, 6]} intensity={0.98} color="#ffffff" />
        <directionalLight position={[-6, -2, 4]} intensity={0.58} color="#cbb8ff" />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[0, 7, 4]}
            rotation={[Math.PI / 2.2, 0, 0]}
            scale={[14, 5, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.9}
            color="#c8b3ff"
            position={[-7, 2, 3]}
            rotation={[0, Math.PI / 2, 0]}
            scale={6}
          />
          <Lightformer
            form="circle"
            intensity={1.8}
            color="#8fdaf5"
            position={[7, 1, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={5.5}
          />
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#ffb5d7"
            position={[2, -5, 3]}
            rotation={[-Math.PI / 2.5, 0, 0]}
            scale={[10, 4, 1]}
          />
        </Environment>

        <AmbientSculptureField
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}

export default memo(WebGLBackground);
