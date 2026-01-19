import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createNoise3D } from 'simplex-noise'

const noise3D = createNoise3D()

export default function AzothField({ count = 2000, color = "#00ffff" }) {
  const mesh = useRef()
  const light = useRef()

  // Generate initial particle positions
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 50
      const y = (Math.random() - 0.5) * 20
      const z = (Math.random() - 0.5) * 50
      // Store initial positions and random speed factors
      temp.push({ x, y, z, speed: Math.random() * 0.2 + 0.1, t: Math.random() * 100 })
    }
    return temp
  }, [count])

  // Dummy object for instanced mesh
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    if (!mesh.current) return

    const time = state.clock.getElapsedTime()

    particles.forEach((particle, i) => {
      // Update time factor for noise
      particle.t += particle.speed * 0.01

      // Calculate noise-based displacement
      const noiseX = noise3D(particle.x * 0.1, particle.y * 0.1, particle.t) * 2
      const noiseY = noise3D(particle.x * 0.1 + 100, particle.y * 0.1, particle.t) * 2
      const noiseZ = noise3D(particle.x * 0.1 + 200, particle.y * 0.1, particle.t) * 2

      // Apply subtle movement properly
      const x = particle.x + Math.sin(time * particle.speed + particle.x) * 2
      const y = particle.y + Math.sin(time * particle.speed * 1.5 + particle.y) * 1 + noiseY
      const z = particle.z + Math.cos(time * particle.speed + particle.z) * 2

      // Reset position if it goes too far up/down (optional wrapping)
      // For now, let them float in a controlled volume

      dummy.position.set(x, y, z)

      // Scale based on "glow" intensity (e.g. noise)
      const scale = (Math.sin(time * particle.speed * 3) + 1.5) * 0.15
      dummy.scale.set(scale, scale, scale)

      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })

    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} blending={THREE.AdditiveBlending} />
      </instancedMesh>
      <pointLight ref={light} distance={40} intensity={8} color={color} />
    </>
  )
}
