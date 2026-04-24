import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ProductModel({
  geometryType = 'torusKnot',
  geometryArgs = [1, 0.35, 128, 32],
  materialProps = {},
  isHovered = false,
  autoRotate = true,
  floatAnimation = true,
  onClick,
}) {
  const meshRef = useRef()
  const targetScale = useRef(1)

  const geometry = useMemo(() => {
    switch (geometryType) {
      case 'torusKnot':
        return new THREE.TorusKnotGeometry(...geometryArgs)
      case 'octahedron':
        return new THREE.OctahedronGeometry(...geometryArgs)
      case 'icosahedron':
        return new THREE.IcosahedronGeometry(...geometryArgs)
      case 'dodecahedron':
        return new THREE.DodecahedronGeometry(...geometryArgs)
      case 'torus':
        return new THREE.TorusGeometry(...geometryArgs)
      case 'sphere':
        return new THREE.SphereGeometry(...geometryArgs)
      default:
        return new THREE.TorusKnotGeometry(...geometryArgs)
    }
  }, [geometryType, geometryArgs])

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Smooth scale transition on hover
    targetScale.current = isHovered ? 1.12 : 1
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale.current, targetScale.current, targetScale.current),
      0.08
    )

    // Auto rotation
    if (autoRotate) {
      meshRef.current.rotation.y += delta * 0.4
      meshRef.current.rotation.x += delta * 0.15
    }

    // Floating animation (sine wave Y position)
    if (floatAnimation) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15
    }
  })

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onClick={onClick}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={materialProps.color || '#4d8eff'}
        emissive={materialProps.emissive || '#1a3a7a'}
        emissiveIntensity={isHovered ? 0.6 : 0.3}
        roughness={materialProps.roughness ?? 0.15}
        metalness={materialProps.metalness ?? 0.9}
        side={THREE.FrontSide}
        envMapIntensity={1.5}
      />
    </mesh>
  )
}
