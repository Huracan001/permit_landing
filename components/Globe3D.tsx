'use client'

import { useRef, useMemo, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { Mesh, Group } from 'three'

// Location highlight data
const highlightedLocations = [
  // US Cities
  { name: 'Austin', lat: 30.2672, lng: -97.7431, size: 0.02, color: '#ff6b35' },
  { name: 'Miami', lat: 25.7617, lng: -80.1918, size: 0.02, color: '#ff6b35' },
  { name: 'Cincinnati', lat: 39.1031, lng: -84.5120, size: 0.02, color: '#ff6b35' },
  { name: 'San Francisco', lat: 37.7749, lng: -122.4194, size: 0.02, color: '#ff6b35' },
  { name: 'Raleigh', lat: 35.7796, lng: -78.6382, size: 0.02, color: '#ff6b35' },
  { name: 'Houston', lat: 29.7604, lng: -95.3698, size: 0.02, color: '#ff6b35' },
  { name: 'Seattle', lat: 47.6062, lng: -122.3321, size: 0.02, color: '#ff6b35' },
  { name: 'Portland', lat: 45.5152, lng: -122.6784, size: 0.02, color: '#ff6b35' },
  { name: 'Chicago', lat: 41.8781, lng: -87.6298, size: 0.02, color: '#ff6b35' },
  // Other countries
  { name: 'UK', lat: 51.5074, lng: -0.1278, size: 0.025, color: '#ff6b35' },
  { name: 'UAE', lat: 24.4539, lng: 54.3773, size: 0.02, color: '#ff6b35' },
  { name: 'Canada', lat: 43.6532, lng: -79.3832, size: 0.025, color: '#ff6b35' },
]

// Convert lat/lng to 3D position on sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  
  return new THREE.Vector3(x, y, z)
}

// Glowing marker component
function LocationMarker({ lat, lng, size, color }: { lat: number, lng: number, size: number, color: string }) {
  const meshRef = useRef<Mesh>(null)
  const glowRef = useRef<Mesh>(null)
  const position = useMemo(() => latLngToVector3(lat, lng, 1.02), [lat, lng])
  
  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.3
      meshRef.current.scale.setScalar(scale)
    }
    if (glowRef.current) {
      const glowScale = 1 + Math.sin(state.clock.elapsedTime * 3 + 0.5) * 0.4
      glowRef.current.scale.setScalar(glowScale)
    }
  })
  
  return (
    <group position={position}>
      <mesh ref={glowRef}>
        <sphereGeometry args={[size * 3, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <pointLight color={color} intensity={0.5} distance={0.3} />
    </group>
  )
}

// Earth with satellite texture
function SatelliteEarth() {
  const globeGroupRef = useRef<Group>(null)
  
  // Load satellite texture
  const earthTexture = useTexture('/textures/earth-satellite.jpg')
  const specularMap = useTexture('/textures/earth-specular.png')
  const bumpMap = useTexture('/textures/earth-topology.png')
  
  useEffect(() => {
    if (earthTexture) {
      earthTexture.colorSpace = THREE.SRGBColorSpace
    }
  }, [earthTexture])

  useFrame(() => {
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += 0.002
    }
  })

  return (
    <group scale={[0.85, 0.85, 0.85]}>
      <group ref={globeGroupRef}>
        {/* Earth sphere with satellite texture */}
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhongMaterial
            map={earthTexture}
            bumpMap={bumpMap}
            bumpScale={0.02}
            specularMap={specularMap}
            specular={new THREE.Color('#333333')}
            shininess={5}
          />
        </mesh>

        {/* Location markers */}
        {highlightedLocations.map((location) => (
          <LocationMarker
            key={location.name}
            lat={location.lat}
            lng={location.lng}
            size={location.size}
            color={location.color}
          />
        ))}
      </group>
      
      {/* Atmosphere glow - inner */}
      <Sphere args={[1.02, 64, 64]}>
        <meshBasicMaterial
          color="#4da6ff"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
      
      {/* Atmosphere glow - outer */}
      <Sphere args={[1.1, 64, 64]}>
        <meshBasicMaterial
          color="#1e90ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}

// Fallback globe (blue sphere while loading)
function FallbackGlobe() {
  const meshRef = useRef<Mesh>(null)
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })
  
  return (
    <mesh ref={meshRef} scale={[0.85, 0.85, 0.85]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#1a6bb5" roughness={0.8} />
    </mesh>
  )
}

export default function Globe3D() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ minHeight: '400px' }}>
        <div className="text-copper-100 animate-pulse">Loading Globe...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-full" style={{ minHeight: '400px' }}>
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#4da6ff" />
        
        <Suspense fallback={<FallbackGlobe />}>
          <SatelliteEarth />
        </Suspense>
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI - Math.PI / 4}
        />
      </Canvas>
    </div>
  )
}
