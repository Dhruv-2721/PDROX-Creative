import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { SculptureFallback } from './SculptureFallback';

interface PointerRef {
  x: number;
  y: number;
}

const GoldSculpture: React.FC<{ pointer: React.MutableRefObject<PointerRef> }> = ({ pointer }) => {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const motesRef = useRef<THREE.Points>(null);

  const moteGeometry = useMemo(() => {
    const count = 42;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.0 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      moteGeometry.dispose();
    };
  }, [moteGeometry]);

  const { viewport } = useThree();
  const baseScale = Math.min(Math.max(viewport.width / 5.4, 0.74), 0.96);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotX = pointer.current.y * 0.28 + Math.sin(t * 0.28) * 0.06;
      const targetRotY = pointer.current.x * 0.38 + t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 2.8,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 2.6,
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.z = Math.sin(t * 0.22) * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.26;
      coreRef.current.rotation.x = t * 0.14;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.12;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.09;
    }

    if (motesRef.current) {
      motesRef.current.rotation.y = t * 0.035;
    }
  });

  return (
    <group scale={baseScale} position={[0, 0.06, 0]}>
      <Float speed={1.55} rotationIntensity={0.2} floatIntensity={0.38} floatingRange={[-0.12, 0.12]}>
        <group ref={groupRef}>
          {/* Sculptural brushed metallic gold ribbon form */}
          <mesh ref={knotRef} castShadow receiveShadow>
            <torusKnotGeometry args={[1.02, 0.24, 220, 44, 2, 3]} />
            <meshPhysicalMaterial
              color="#D4AF37"
              metalness={0.97}
              roughness={0.18}
              clearcoat={0.9}
              clearcoatRoughness={0.1}
              reflectivity={1}
              envMapIntensity={1.65}
            />
          </mesh>

          {/* Smoked obsidian optical crystal core */}
          <mesh ref={coreRef}>
            <octahedronGeometry args={[0.64, 1]} />
            <meshPhysicalMaterial
              color="#141310"
              metalness={0.42}
              roughness={0.08}
              transmission={0.62}
              transparent
              opacity={0.95}
              ior={1.6}
              thickness={1.5}
              attenuationColor="#B88A36"
              attenuationDistance={1.8}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.9}
            />
          </mesh>

          {/* Brushed champagne gold orbital hairline 1 */}
          <mesh ref={ringOneRef} rotation={[Math.PI / 2.5, 0.4, 0]}>
            <torusGeometry args={[1.95, 0.012, 16, 160]} />
            <meshStandardMaterial
              color="#E8D5A3"
              metalness={0.95}
              roughness={0.2}
              emissive="#B88A36"
              emissiveIntensity={0.14}
            />
          </mesh>

          {/* Fine architectural dark-gold orbital hairline 2 */}
          <mesh ref={ringTwoRef} rotation={[Math.PI / 1.85, -0.55, 0.35]}>
            <torusGeometry args={[2.18, 0.008, 16, 160]} />
            <meshStandardMaterial
              color="#B88A36"
              metalness={0.9}
              roughness={0.28}
              emissive="#D4AF37"
              emissiveIntensity={0.08}
            />
          </mesh>
        </group>
      </Float>

      {/* Subtle floating champagne gold dust */}
      <points ref={motesRef} geometry={moteGeometry}>
        <pointsMaterial
          size={0.03}
          color="#E8D5A3"
          transparent
          opacity={0.5}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.55}
        scale={6.4}
        blur={2.8}
        far={4}
        color="#000000"
      />
    </group>
  );
};

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export const Hero3D: React.FC = () => {
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (contextLost) return <SculptureFallback />;

  return (
    <CanvasErrorBoundary fallback={<SculptureFallback />}>
      <div className="relative h-full w-full">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B88A36]/[0.18] blur-[95px]"
          aria-hidden="true"
        />
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.2, 5.6], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false,
            );
          }}
          className="h-full w-full"
          role="img"
          aria-label="Interactive metallic gold and smoked obsidian 3D sculpture"
        >
          <ambientLight intensity={0.28} color="#f5e6c4" />
          <spotLight
            position={[5, 7, 5]}
            angle={0.48}
            penumbra={0.9}
            intensity={3.6}
            color="#fff6e0"
            castShadow
          />
          <pointLight position={[-4.5, 2, 3]} intensity={2.1} color="#E8D5A3" distance={14} decay={2} />
          <pointLight position={[3, -3, -2]} intensity={2.2} color="#B88A36" distance={14} decay={2} />

          {/* Procedural offline warm-gold studio HDRI */}
          <Environment resolution={256} frames={1} environmentIntensity={1.05}>
            <Lightformer
              form="rect"
              intensity={3.4}
              position={[0, 6, 4]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[14, 3, 1]}
              color="#FFF6DF"
            />
            <Lightformer
              form="ring"
              intensity={2.6}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={6}
              color="#E8D5A3"
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              position={[6, -1, 1]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 4, 1]}
              color="#D4AF37"
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[0, -5, -2]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[12, 8, 1]}
              color="#B88A36"
            />
          </Environment>

          <Suspense fallback={null}>
            <GoldSculpture pointer={pointer} />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default Hero3D;
