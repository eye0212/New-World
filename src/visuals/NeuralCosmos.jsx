import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createNoise3D } from 'simplex-noise'

const noise3D = createNoise3D()

function BrainParticles({ count = 4000, onHover }) {
    const mesh = useRef()
    const [activeRegion, setActiveRegion] = useState(null)

    const dummy = useMemo(() => new THREE.Object3D(), [])

    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            // Generate brain-like shape using multiple spheres/ellipsoids
            let x, y, z, region
            const r = Math.random()

            if (r < 0.35) { // Frontal Lobe (Front)
                x = (Math.random() - 0.5) * 2.5
                y = (Math.random() - 0.5) * 2 + 0.5
                z = (Math.random()) * 2 + 0.5
                region = 'frontal'
            } else if (r < 0.6) { // Parietal Lobe (Top/Back)
                x = (Math.random() - 0.5) * 2.8
                y = (Math.random()) * 1.5 + 1
                z = (Math.random() - 0.5) * 2 - 1
                region = 'parietal'
            } else if (r < 0.8) { // Temporal Lobe (Sides)
                x = (Math.random() - 0.5) * 3.5
                y = (Math.random() - 0.5) * 1.5 - 0.5
                z = (Math.random() - 0.5) * 2
                if (Math.abs(x) < 1) x = x > 0 ? 1.2 : -1.2 // Push out from center
                region = 'temporal'
            } else { // Occipital (Back) / Cerebellum
                x = (Math.random() - 0.5) * 2.5
                y = (Math.random() - 0.5) * 2
                z = (Math.random()) * -2 - 1
                region = 'occipital'
            }

            // Normalize slightly to keep it cohesive
            const len = Math.sqrt(x * x + y * y + z * z)
            const scale = 1 + Math.random() * 0.2

            temp.push({
                x: x * scale,
                y: y * scale,
                z: z * scale,
                originalX: x * scale,
                originalY: y * scale,
                originalZ: z * scale,
                region,
                speed: Math.random() * 0.2,
                noiseOffset: Math.random() * 100
            })
        }
        return temp
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return
        const time = state.clock.getElapsedTime()

        // Rotate entire brain slowly
        mesh.current.rotation.y = time * 0.1

        // Update hover check (simplified raycasting simulation via mouse position relative to screen center could be done in canvas parent, 
        // but here we just animate based on activeRegion state passed from parent or internal logic if we implemented raycasting)

        // Let's rely on the parent component or raycasting for region detection. 
        // For visual flare:

        particles.forEach((particle, i) => {
            // Neural pulse animation
            const noise = noise3D(particle.originalX * 0.5, particle.originalY * 0.5, time * 0.5 + particle.noiseOffset)

            const pulse = activeRegion === particle.region ? 1.5 : 1

            const x = particle.originalX + Math.sin(time * particle.speed) * 0.05
            const y = particle.originalY + Math.cos(time * particle.speed) * 0.05
            const z = particle.originalZ + noise * 0.1

            dummy.position.set(x, y, z)

            // Scale up if in active region
            const s = (Math.random() * 0.03 + 0.01) * pulse
            dummy.scale.set(s, s, s)

            // Color needs to be handled via instanceColor or shader for best performance, 
            // but for simple point resizing we can just use scale.

            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    // Raycasting helper (Invisible spheres for interaction zones)
    const InteractionZone = ({ position, args, region }) => (
        <mesh
            position={position}
            onPointerOver={(e) => { e.stopPropagation(); onHover(region); setActiveRegion(region) }}
            onPointerOut={() => { onHover(null); setActiveRegion(null) }}
            visible={false}
        >
            <sphereGeometry args={args} />
            <meshBasicMaterial transparent opacity={0.1} color="red" />
        </mesh>
    )

    return (
        <group>
            <instancedMesh ref={mesh} args={[null, null, count]} position={[0, 0, 0]}>
                <sphereGeometry args={[1, 8, 8]} />
                <meshBasicMaterial color="#ffd700" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
            </instancedMesh>

            {/* Interaction Zones matching the procedural generation roughly */}
            <InteractionZone position={[0, 1, 1.5]} args={[1.5]} region="frontal" />
            <InteractionZone position={[0, 1.5, -0.5]} args={[1.4]} region="parietal" />
            <InteractionZone position={[1.8, 0, 0]} args={[1.2]} region="temporal" />
            <InteractionZone position={[-1.8, 0, 0]} args={[1.2]} region="temporal" />
            <InteractionZone position={[0, 0, -2]} args={[1.4]} region="occipital" />
        </group>
    )
}

function StarField({ count = 2000 }) {
    const mesh = useRef()
    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            const r = 20 + Math.random() * 30
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const x = r * Math.sin(phi) * Math.cos(theta)
            const y = r * Math.sin(phi) * Math.sin(theta)
            const z = r * Math.cos(phi)
            temp.push({ x, y, z })
        }
        return temp
    }, [count])

    const dummy = useMemo(() => new THREE.Object3D(), [])

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.02
        }
    })

    useMemo(() => {
        if (mesh.current) {
            particles.forEach((p, i) => {
                dummy.position.set(p.x, p.y, p.z)
                const s = Math.random() * 0.1
                dummy.scale.set(s, s, s)
                dummy.updateMatrix()
                mesh.current.setMatrixAt(i, dummy.matrix)
            })
            mesh.current.instanceMatrix.needsUpdate = true
        }
    }, [particles]) // Only run once

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <sphereGeometry args={[1, 4, 4]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
        </instancedMesh>
    )
}

export default function NeuralCosmos({ onHover }) {
    return (
        <>
            <color attach="background" args={['#000000']} />
            <fog attach="fog" args={['#000000', 10, 50]} />

            <group position={[0, -0.5, 0]}>
                <BrainParticles onHover={onHover} />
            </group>
            <StarField />

            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#4b0082" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#ffd700" />
        </>
    )
}
