"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Box, Sphere } from "@react-three/drei"
import { Suspense, useEffect, useState } from "react"

function ProductModel({ productType }: { productType: string }) {
  const getProductShape = () => {
    switch (productType) {
      case "Electronics":
        return (
          <Box args={[0.8, 0.5, 0.1]}>
            <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
          </Box>
        )
      case "Wearables":
        return (
          <Sphere args={[0.3, 32, 32]}>
            <meshStandardMaterial color="#ec4899" metalness={0.9} roughness={0.1} />
          </Sphere>
        )
      case "Fashion":
        return (
          <Box args={[0.6, 0.8, 0.3]}>
            <meshStandardMaterial color="#06b6d4" metalness={0.7} roughness={0.3} />
          </Box>
        )
      default:
        return (
          <Box args={[0.5, 0.5, 0.5]}>
            <meshStandardMaterial color="#a855f7" metalness={0.6} roughness={0.4} />
          </Box>
        )
    }
  }

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.1}>
      {getProductShape()}
    </Float>
  )
}

function isWebGLSupported() {
  try {
    const canvas = document.createElement("canvas")
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")))
  } catch (e) {
    return false
  }
}

export default function Product3D({ category }: { category: string }) {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null)

  useEffect(() => {
    setWebglSupported(isWebGLSupported())
  }, [])

  if (webglSupported === false) {
    return (
      <div className="w-full h-32 opacity-20 hover:opacity-40 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 animate-pulse" />
      </div>
    )
  }

  return (
    <div className="w-full h-32 opacity-20 hover:opacity-40 transition-opacity duration-300">
      <Canvas
        camera={{ position: [0, 0, 2], fov: 50 }}
        onCreated={({ gl }) => {
          try {
            gl.getContext()
          } catch (error) {
            console.warn("[v0] WebGL context creation failed in Product3D")
            setWebglSupported(false)
          }
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[2, 2, 2]} intensity={0.8} />
          <ProductModel productType={category} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
        </Suspense>
      </Canvas>
    </div>
  )
}
