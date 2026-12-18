import { Billboard, ContactShadows, Float, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function createTexture(draw) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  draw(canvas.getContext('2d'), canvas)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

function drawScreen(ctx) {
  ctx.fillStyle = '#0d0d12'
  ctx.fillRect(0, 0, 1024, 640)
  ctx.fillStyle = '#17171d'
  ctx.fillRect(0, 0, 1024, 64)

  ;['#ff5f57', '#febc2e', '#28c840'].forEach((color, index) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(36 + index * 28, 32, 8, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.fillStyle = '#a39c93'
  ctx.font = '24px ui-monospace, Consolas, monospace'
  ctx.fillText('PortfolioApp.java', 128, 40)

  const lines = [
    { text: 'package com.shruti.portfolio;', color: '#8d8792' },
    { text: '', color: '#f6f1ea' },
    { text: '@SpringBootApplication', color: '#ff8a2a' },
    { text: 'public class PortfolioApp {', color: '#f6f1ea' },
    { text: '    public static void main(String[] args) {', color: '#f6f1ea' },
    { text: '        SpringApplication.run(', color: '#ffb07a' },
    { text: '            PortfolioApp.class, args);', color: '#ffb07a' },
    { text: '    }', color: '#f6f1ea' },
    { text: '}', color: '#f6f1ea' },
  ]

  lines.forEach((line, index) => {
    const y = 130 + index * 48
    ctx.fillStyle = '#5c574f'
    ctx.font = '22px ui-monospace, Consolas, monospace'
    ctx.fillText(String(index + 1).padStart(2, '0'), 28, y)
    ctx.fillStyle = line.color
    ctx.fillText(line.text, 84, y)
  })
}

function drawBadge(kind) {
  return (ctx) => {
    ctx.clearRect(0, 0, 1024, 1024)
    ctx.fillStyle = 'rgba(12, 12, 14, 0.94)'
    roundRect(ctx, 70, 70, 884, 884, 150)
    ctx.fill()

    const accent = kind === 'react' ? '#61dafb' : kind === 'spring' ? '#6db33f' : '#f89820'
    ctx.strokeStyle = accent
    ctx.lineWidth = 18
    roundRect(ctx, 70, 70, 884, 884, 150)
    ctx.stroke()

    ctx.save()
    ctx.translate(512, 430)
    ctx.lineWidth = 28
    ctx.strokeStyle = accent
    ctx.fillStyle = accent
    ctx.lineCap = 'round'

    if (kind === 'java') {
      ctx.beginPath()
      ctx.moveTo(-120, -90)
      ctx.lineTo(-90, 90)
      ctx.quadraticCurveTo(0, 180, 90, 90)
      ctx.lineTo(120, -90)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(150, 0, 58, -0.8, 0.9)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-40, -150)
      ctx.quadraticCurveTo(-10, -210, 20, -150)
      ctx.stroke()
    } else if (kind === 'react') {
      for (let index = 0; index < 3; index += 1) {
        ctx.save()
        ctx.rotate((index * Math.PI) / 3)
        ctx.beginPath()
        ctx.ellipse(0, 0, 168, 62, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }
      ctx.beginPath()
      ctx.arc(0, 0, 22, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.beginPath()
      ctx.moveTo(0, -170)
      ctx.bezierCurveTo(150, -90, 170, 70, 0, 180)
      ctx.bezierCurveTo(-170, 70, -150, -90, 0, -170)
      ctx.fill()
      ctx.strokeStyle = '#10200c'
      ctx.lineWidth = 16
      ctx.beginPath()
      ctx.moveTo(0, -120)
      ctx.lineTo(0, 130)
      ctx.stroke()
    }
    ctx.restore()

    ctx.fillStyle = '#f6f1ea'
    ctx.font = '800 92px Manrope, Segoe UI, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(kind === 'java' ? 'Java' : kind === 'react' ? 'React' : 'Spring', 512, 820)
  }
}

function Laptop({ screenMap }) {
  return (
    <group>
      <RoundedBox args={[2.55, 0.1, 1.72]} radius={0.045} position={[0, -0.04, 0.08]} smoothness={4}>
        <meshStandardMaterial color="#1b1b20" metalness={0.82} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0.02, 0.62]} rotation={[-0.55, 0, 0]}>
        <boxGeometry args={[1.15, 0.025, 0.38]} />
        <meshStandardMaterial color="#2a2a31" metalness={0.4} roughness={0.45} />
      </mesh>
      <group position={[0, 0.82, -0.7]} rotation={[-0.38, 0, 0]}>
        <RoundedBox args={[2.55, 1.62, 0.07]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#121216" metalness={0.7} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0.01, 0.04]}>
          <planeGeometry args={[2.32, 1.38]} />
          <meshBasicMaterial map={screenMap} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function OrbitIcons({ maps, reduceMotion }) {
  const group = useRef(null)
  const radius = 2.05
  const badges = [
    { map: maps.java, angle: 0.2 },
    { map: maps.react, angle: 2.3 },
    { map: maps.spring, angle: 4.3 },
  ]

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return
    group.current.rotation.y += delta * 0.38
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06
  })

  return (
    <group ref={group}>
      {badges.map((badge) => (
        <Billboard
          key={badge.angle}
          position={[
            Math.cos(badge.angle) * radius,
            0.45 + Math.sin(badge.angle) * 0.18,
            Math.sin(badge.angle) * radius * 0.72,
          ]}
        >
          <mesh>
            <planeGeometry args={[0.92, 0.92]} />
            <meshBasicMaterial map={badge.map} transparent toneMapped={false} />
          </mesh>
        </Billboard>
      ))}
    </group>
  )
}

function Scene({ reduceMotion }) {
  const maps = useMemo(
    () => ({
      screen: createTexture((ctx, canvas) => {
        canvas.width = 1024
        canvas.height = 640
        drawScreen(ctx)
      }),
      java: createTexture(drawBadge('java')),
      react: createTexture(drawBadge('react')),
      spring: createTexture(drawBadge('spring')),
    }),
    [],
  )

  const laptop = (
    <group rotation={[0.12, -0.5, 0.02]}>
      <Laptop screenMap={maps.screen} />
    </group>
  )

  return (
    <>
      <ambientLight intensity={0.55} />
      <spotLight position={[4, 6, 5]} intensity={28} angle={0.45} penumbra={0.85} color="#fff4ea" />
      <pointLight position={[-2.6, 1.4, 2]} intensity={14} color="#ff6a00" />
      <pointLight position={[2.2, 0.4, -1.5]} intensity={6} color="#ffb07a" />
      {reduceMotion ? laptop : (
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.55}>
          {laptop}
        </Float>
      )}
      <OrbitIcons maps={maps} reduceMotion={reduceMotion} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.72, 0]}>
        <torusGeometry args={[1.65, 0.012, 16, 90]} />
        <meshBasicMaterial color="#ff6a00" transparent opacity={0.75} />
      </mesh>
      <ContactShadows position={[0, -0.78, 0]} opacity={0.45} scale={8} blur={2.4} far={3.2} />
    </>
  )
}

export default function LaptopScene({ reduceMotion }) {
  return (
    <Canvas
      camera={{ position: [0, 0.85, 5.35], fov: 36 }}
      dpr={[1, 1.6]}
      frameloop={reduceMotion ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
    >
      <Scene reduceMotion={reduceMotion} />
    </Canvas>
  )
}
