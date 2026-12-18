import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Globe({ reduceMotion }) {
  const group = useRef(null)

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return
    group.current.rotation.y += delta * 0.28
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08
  })

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.38, 32, 32]} />
        <meshStandardMaterial color="#15100c" emissive="#ff6a00" emissiveIntensity={0.12} roughness={0.55} metalness={0.35} wireframe />
      </mesh>
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((rotation) => (
        <mesh key={rotation} rotation={[0, rotation, 0]}>
          <torusGeometry args={[1.4, 0.012, 8, 80]} />
          <meshBasicMaterial color="#ff9d42" transparent opacity={0.72} />
        </mesh>
      ))}
      <mesh position={[0.75, 0.35, 1.15]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color="#ff6a00" />
      </mesh>
    </group>
  )
}

export default function GlobeScene({ reduceMotion }) {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 38 }} dpr={[1, 1.5]} frameloop={reduceMotion ? 'demand' : 'always'} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 2, 4]} intensity={18} color="#ff9d42" />
      <pointLight position={[-3, -1, 2]} intensity={8} color="#ff6a00" />
      <Globe reduceMotion={reduceMotion} />
    </Canvas>
  )
}
