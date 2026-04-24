import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'

export default function Scene3D({
  children,
  cameraPosition = [0, 0, 5],
  fov = 45,
  style = {},
  className = '',
  enableShadows = true,
}) {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov }}
      style={{ ...style }}
      className={className}
      shadows={enableShadows}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
    >
      {/* Ambient light for base visibility */}
      <ambientLight intensity={0.3} color="#bec6e0" />

      {/* Main directional light for shadows and highlights */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Rim light for edge highlight */}
      <directionalLight
        position={[-3, 2, -3]}
        intensity={0.4}
        color="#4d8eff"
      />

      {/* Fill light */}
      <pointLight position={[0, -3, 2]} intensity={0.3} color="#ddb7ff" />

      {/* Environment for reflections */}
      <Environment preset="city" environmentIntensity={0.4} />

      {children}
    </Canvas>
  )
}
