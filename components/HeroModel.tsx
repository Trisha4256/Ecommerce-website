"use client"

import { Float, Text3D, Center, Sphere, Box, Torus } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import type * as THREE from "three"

export default function HeroModel() {
  const sphereRef = useRef<THREE.Mesh>(null)
  const boxRef = useRef<THREE.Mesh>(null)
  const torusRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time * 0.5) * 0.5
      sphereRef.current.rotation.x = time * 0.3
      sphereRef.current.rotation.z = time * 0.2
    }

    if (boxRef.current) {
      boxRef.current.position.y = Math.cos(time * 0.7) * 0.3
      boxRef.current.rotation.y = time * 0.4
      boxRef.current.rotation.x = time * 0.1
    }

    if (torusRef.current) {
      torusRef.current.position.y = Math.sin(time * 0.3) * 0.4
      torusRef.current.rotation.x = time * 0.2
      torusRef.current.rotation.y = time * 0.5
    }
  })

  return (
    <group>
      {/* Main LUXE Text */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Center>
          <Text3D
            font="/fonts/Geist_Bold.json"
            size={0.8}
            height={0.1}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelOffset={0}
            bevelSegments={5}
          >
            LUXE
            <meshStandardMaterial
              color="#8b5cf6"
              metalness={0.8}
              roughness={0.2}
              emissive="#4c1d95"
              emissiveIntensity={0.1}
            />
          </Text3D>
        </Center>
      </Float>

      {/* Floating Geometric Shapes */}
      <Sphere ref={sphereRef} args={[0.15, 32, 32]} position={[-3, 1, -1]}>
        <meshStandardMaterial
          color="#ec4899"
          metalness={0.9}
          roughness={0.1}
          emissive="#be185d"
          emissiveIntensity={0.2}
        />
      </Sphere>

      <Box ref={boxRef} args={[0.2, 0.2, 0.2]} position={[3, -0.5, -0.5]}>
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.7}
          roughness={0.3}
          emissive="#7c3aed"
          emissiveIntensity={0.15}
        />
      </Box>

      <Torus ref={torusRef} args={[0.2, 0.08, 16, 32]} position={[-2.5, -1, 0.5]}>
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.8}
          roughness={0.2}
          emissive="#0891b2"
          emissiveIntensity={0.1}
        />
      </Torus>

      {/* Additional floating elements */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <Sphere args={[0.1, 16, 16]} position={[2.5, 1.5, -2]}>
          <meshStandardMaterial
            color="#f59e0b"
            metalness={0.6}
            roughness={0.4}
            emissive="#d97706"
            emissiveIntensity={0.1}
          />
        </Sphere>
      </Float>

      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <Box args={[0.15, 0.15, 0.15]} position={[-3.5, 0.5, 1]}>
          <meshStandardMaterial
            color="#10b981"
            metalness={0.5}
            roughness={0.5}
            emissive="#059669"
            emissiveIntensity={0.1}
          />
        </Box>
      </Float>
    </group>
  )
}
