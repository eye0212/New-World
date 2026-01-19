import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function CyberGrid() {
    const meshRef = useRef()
    const lightRef = useRef()

    // Create a grid of moving lines/data points
    const count = 400
    const dummy = useMemo(() => new THREE.Object3D(), [])

    // Random positions for "data packets"
    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 100
            const y = (Math.random() - 0.5) * 40
            const z = (Math.random() - 0.5) * 60
            temp.push({
                x, y, z,
                speed: Math.random() * 0.5 + 0.2,
                scale: Math.random()
            })
        }
        return temp
    }, [])

    useFrame((state) => {
        if (!meshRef.current) return

        // Animate camera slightly for parallax
        state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 2
        state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.1) * 2
        state.camera.lookAt(0, 0, 0)

        particles.forEach((particle, i) => {
            // Move particles forward like a data stream
            particle.z += particle.speed
            if (particle.z > 30) particle.z = -50 // Reset position

            dummy.position.set(particle.x, particle.y, particle.z)

            // Pulse scale
            const pulse = Math.sin(state.clock.elapsedTime * 5 + particle.x) * 0.5 + 1
            dummy.scale.set(0.1, 0.1, particle.speed * 10 * pulse)

            dummy.updateMatrix()
            meshRef.current.setMatrixAt(i, dummy.matrix)
        })

        meshRef.current.instanceMatrix.needsUpdate = true
    })

    return (
        <>
            <color attach="background" args={['#050505']} />

            {/* Moving Data Stream */}
            <instancedMesh ref={meshRef} args={[null, null, count]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshBasicMaterial color="#00f3ff" transparent opacity={0.8} />
            </instancedMesh>

            {/* Static Grid Floor */}
            <gridHelper args={[100, 50, 0xbc13fe, 0x0a0a0a]} position={[0, -10, 0]} />
            <gridHelper args={[100, 50, 0xbc13fe, 0x0a0a0a]} position={[0, 10, 0]} rotation={[Math.PI, 0, 0]} />

            <ambientLight intensity={0.5} />
            <pointLight ref={lightRef} position={[10, 10, 10]} color="#00f3ff" intensity={2} />
        </>
    )
}
