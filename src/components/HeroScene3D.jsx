import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function BrandSculpture({ scrollProgressRef, pointerRef, reducedMotion }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const satGroupRef = useRef(null);

  const satPositions = useMemo(
    () => [
      { pos: [1.75, 0.72, 0.45], radius: 0.24, color: '#ff9fcb' },
      { pos: [-1.58, -0.68, 0.65], radius: 0.19, color: '#82d5f4' },
      { pos: [0.65, -1.42, -0.35], radius: 0.15, color: '#91e2c4' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef?.current ?? 0;
    const pointer = pointerRef?.current ?? { x: 0, y: 0 };

    if (rootRef.current) {
      const targetRotY = pointer.x * 0.42 + p * Math.PI * 0.85;
      const targetRotX = -pointer.y * 0.28 + p * 0.45;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 3.5);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 3.5);

      const scale = 1 + p * 0.22;
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, scale, dt * 4));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -p * 0.35, dt * 4);
    }

    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      if (coreRef.current) {
        coreRef.current.rotation.y = t * 0.24 + p * 1.4;
        coreRef.current.rotation.x = Math.sin(t * 0.18) * 0.16;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z = t * 0.14 + p * 0.9;
        ringARef.current.position.z = THREE.MathUtils.lerp(ringARef.current.position.z, 0.1 + p * 0.65, dt * 4);
        ringARef.current.scale.setScalar(1 + p * 0.28);
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z = -t * 0.12 - p * 1.1;
        ringBRef.current.position.z = THREE.MathUtils.lerp(ringBRef.current.position.z, -0.15 - p * 0.6, dt * 4);
        ringBRef.current.scale.setScalar(1 + p * 0.36);
      }
      if (satGroupRef.current) {
        satGroupRef.current.rotation.y = t * 0.16 + p * 0.8;
        satGroupRef.current.scale.setScalar(1 + p * 0.42);
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.05, 0]} scale={0.82}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.16}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Sculptural iridescent optical glass core */}
        <mesh ref={coreRef} castShadow>
          <torusKnotGeometry args={[0.78, 0.27, 160, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#f5efff"
            transmission={0.86}
            thickness={1.45}
            ior={1.48}
            roughness={0.08}
            metalness={0.05}
            iridescence={1}
            iridescenceIOR={1.35}
            iridescenceThicknessRange={[180, 560]}
            clearcoat={1}
            clearcoatRoughness={0.06}
            attenuationColor="#b99aff"
            attenuationDistance={2.2}
          />
        </mesh>

        {/* Inner brushed chrome ring — separates forward on scroll */}
        <mesh ref={ringARef} rotation={[Math.PI * 0.36, 0.2, 0]}>
          <torusGeometry args={[1.42, 0.028, 32, 128]} />
          <meshStandardMaterial
            color="#e8e6f0"
            metalness={0.96}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Outer soft lavender-chrome halo — separates backward on scroll */}
        <mesh ref={ringBRef} rotation={[-Math.PI * 0.28, Math.PI * 0.14, 0]}>
          <torusGeometry args={[1.82, 0.014, 24, 128]} />
          <meshStandardMaterial
            color="#b99aff"
            metalness={0.9}
            roughness={0.22}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Orbiting pastel glass satellites */}
        <group ref={satGroupRef}>
          {satPositions.map((sat, idx) => (
            <mesh key={idx} position={sat.pos}>
              <sphereGeometry args={[sat.radius, 48, 48]} />
              <meshPhysicalMaterial
                color={sat.color}
                roughness={0.12}
                metalness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.08}
                iridescence={0.8}
                envMapIntensity={1.35}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

export default function HeroScene3D({ scrollProgressRef, pointerRef, reducedMotion }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    return () => {
      if (el) el.dataset.unmounted = 'true';
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-3d-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.4], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.45} color="#fffaf5" />
        <directionalLight position={[4, 6, 5]} intensity={1.15} color="#ffffff" />
        <directionalLight position={[-5, -2, 3]} intensity={0.65} color="#b99aff" />

        {/* Studio HDRI environment using Lightformers (zero external HDR fetch) */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffffff"
            position={[0, 6, 4]}
            rotation={[Math.PI / 2.2, 0, 0]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={2.1}
            color="#c8b3ff"
            position={[-6, 2, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={5}
          />
          <Lightformer
            form="circle"
            intensity={1.9}
            color="#93def7"
            position={[6, 1, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={4.5}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#ffb5d7"
            position={[2, -4, 3]}
            rotation={[-Math.PI / 2.5, 0, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#fff3e0"
            position={[0, 0, -6]}
            scale={9}
          />
        </Environment>

        <BrandSculpture
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />

        <ContactShadows
          position={[0, -2.05, 0]}
          opacity={0.22}
          scale={8}
          blur={2.8}
          far={4.2}
          color="#3b335c"
        />
      </Canvas>
    </div>
  );
}
