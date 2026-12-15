import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural 3D Smartphone built from Three.js primitives.
 * To swap in a .glb asset later, replace this component's JSX with:
 *   const { scene } = useGLTF('/models/phone.glb');
 *   return <primitive object={scene} ... />;
 */
export default function PhoneModel({
  color = '#C86D44',
  scrollRotation = 0,
  mouseTilt = { x: 0, y: 0 },
  interactive = false,
}) {
  const groupRef = useRef();
  const bodyMatRef = useRef();
  const frameMatRef = useRef();
  const targetColor = useRef(new THREE.Color(color));
  targetColor.current.set(color);

  useFrame((state, delta) => {
    if (bodyMatRef.current) {
      bodyMatRef.current.color.lerp(targetColor.current, Math.min(1, delta * 6));
    }
    if (frameMatRef.current) {
      frameMatRef.current.color.lerp(targetColor.current, Math.min(1, delta * 4));
    }

    if (groupRef.current && !interactive) {
      const targetY = -0.35 + scrollRotation * Math.PI * 0.85 + mouseTilt.x * 0.25;
      const targetX = 0.08 + mouseTilt.y * 0.16;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        Math.sin(state.clock.elapsedTime * 0.6) * 0.03 - 0.06,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      {/* Outer Titanium Frame */}
      <RoundedBox args={[1.56, 3.18, 0.17]} radius={0.18} smoothness={6} castShadow receiveShadow>
        <meshStandardMaterial
          ref={frameMatRef}
          color={color}
          metalness={0.85}
          roughness={0.22}
        />
      </RoundedBox>

      {/* Back Matte Glass Panel */}
      <RoundedBox args={[1.48, 3.1, 0.18]} radius={0.15} smoothness={4} position={[0, 0, -0.005]}>
        <meshPhysicalMaterial
          ref={bodyMatRef}
          color={color}
          metalness={0.25}
          roughness={0.38}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>

      {/* Front OLED Glass Display */}
      <RoundedBox args={[1.46, 3.06, 0.02]} radius={0.14} smoothness={4} position={[0, 0, 0.082]}>
        <meshPhysicalMaterial
          color="#0D0E12"
          metalness={0.1}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* Subtle Screen Ambient Glow */}
      <mesh position={[0, 0, 0.094]}>
        <planeGeometry args={[1.32, 2.86]} />
        <meshStandardMaterial
          color="#16181D"
          emissive="#2E343B"
          emissiveIntensity={0.45}
          roughness={0.12}
          metalness={0.2}
        />
      </mesh>

      {/* Dynamic Island Pill */}
      <RoundedBox args={[0.38, 0.085, 0.01]} radius={0.04} position={[0, 1.28, 0.096]}>
        <meshStandardMaterial color="#050505" roughness={0.2} />
      </RoundedBox>

      {/* Camera Plateau (Rear) */}
      <RoundedBox
        args={[0.68, 0.72, 0.06]}
        radius={0.12}
        smoothness={4}
        position={[-0.32, 1.06, -0.11]}
        castShadow
      >
        <meshStandardMaterial color={color} metalness={0.65} roughness={0.28} />
      </RoundedBox>

      {/* Three Pro Camera Lenses */}
      {[
        [-0.46, 1.21, -0.145],
        [-0.46, 0.91, -0.145],
        [-0.18, 1.06, -0.145],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Outer Titanium Ring */}
          <mesh>
            <cylinderGeometry args={[0.125, 0.125, 0.04, 32]} />
            <meshStandardMaterial color="#2A2A2D" metalness={0.9} roughness={0.18} />
          </mesh>
          {/* Optical Glass */}
          <mesh position={[0, -0.015, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.03, 32]} />
            <meshPhysicalMaterial
              color="#0B101B"
              metalness={0.2}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        </group>
      ))}

      {/* Flash & LiDAR */}
      <mesh position={[-0.18, 1.24, -0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 24]} />
        <meshStandardMaterial color="#F2E9D8" emissive="#F2E9D8" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.18, 0.88, -0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.042, 0.02, 24]} />
        <meshStandardMaterial color="#141414" roughness={0.3} />
      </mesh>

      {/* Side Power & Volume Buttons */}
      <mesh position={[0.79, 0.35, 0]}>
        <boxGeometry args={[0.025, 0.34, 0.045]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.79, 0.52, 0]}>
        <boxGeometry args={[0.025, 0.22, 0.045]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.79, 0.22, 0]}>
        <boxGeometry args={[0.025, 0.22, 0.045]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
