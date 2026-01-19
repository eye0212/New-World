import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// --- Angular Face Topology ---
const FACE_NODES = [
    // Forehead / Mind (Leader nodes)
    { id: 'mind_center', pos: [0, 3.0, 1.2], type: 'leader' },
    { id: 'mind_left', pos: [-2.2, 2.8, 0.5], type: 'member' },
    { id: 'mind_right', pos: [2.2, 2.8, 0.5], type: 'member' },

    // Eyes / Vision (Sensors)
    { id: 'eye_left', pos: [-1.4, 0.8, 1.8], type: 'sensor' },
    { id: 'eye_right', pos: [1.4, 0.8, 1.8], type: 'sensor' },
    { id: 'temple_left', pos: [-3.2, 1.0, -0.5], type: 'member' },
    { id: 'temple_right', pos: [3.2, 1.0, -0.5], type: 'member' },

    // Nose / Center
    { id: 'bridge', pos: [0, 0.5, 2.2], type: 'bridge' },

    // Cheeks / Structure
    { id: 'cheek_left', pos: [-2.4, -1.2, 1.2], type: 'connector' },
    { id: 'cheek_right', pos: [2.4, -1.2, 1.2], type: 'connector' },
    { id: 'jaw_upper_left', pos: [-3.5, -1.5, -0.5], type: 'member' },
    { id: 'jaw_upper_right', pos: [3.5, -1.5, -0.5], type: 'member' },

    // Mouth / Chin (Output)
    { id: 'mouth', pos: [0, -2.0, 1.8], type: 'connector' },
    { id: 'chin', pos: [0, -3.2, 1.5], type: 'leader' },
    { id: 'jaw_left', pos: [-2.0, -3.0, 0.5], type: 'member' },
    { id: 'jaw_right', pos: [2.0, -3.0, 0.5], type: 'member' },
]

// Explicit connections to form facial structure
const FACE_CONNECTIONS = [
    // Forehead to Brows
    ['mind_center', 'mind_left'], ['mind_center', 'mind_right'],
    ['mind_center', 'bridge'],
    ['mind_left', 'eye_left'], ['mind_right', 'eye_right'],
    ['mind_left', 'temple_left'], ['mind_right', 'temple_right'],

    // Eyes / Bridge
    ['eye_left', 'bridge'], ['eye_right', 'bridge'],
    ['eye_left', 'temple_left'], ['eye_right', 'temple_right'],
    ['eye_left', 'cheek_left'], ['eye_right', 'cheek_right'],

    // Mid Face
    ['bridge', 'mouth'],
    ['temple_left', 'jaw_upper_left'], ['temple_right', 'jaw_upper_right'],
    ['cheek_left', 'mouth'], ['cheek_right', 'mouth'],
    ['cheek_left', 'jaw_upper_left'], ['cheek_right', 'jaw_upper_right'],

    // Lower Face / Jaw
    ['mouth', 'chin'],
    ['cheek_left', 'jaw_left'], ['cheek_right', 'jaw_right'],
    ['jaw_left', 'chin'], ['jaw_right', 'chin'],
    ['jaw_upper_left', 'jaw_left'], ['jaw_upper_right', 'jaw_right'],
]

function getPersonaStyle(type) {
    switch (type) {
        case 'leader': // Key structural points (Chin, Forehead)
            return { geometry: 'octahedron', size: 0.45, color: '#d4d4d8' }
        case 'sensor': // Eyes
            return { geometry: 'octahedron', size: 0.35, color: '#4a90a4' }
        case 'connector': // Structural
            return { geometry: 'tetrahedron', size: 0.25, color: '#71717a' }
        default:
            return { geometry: 'box', size: 0.20, color: '#3f3f46' }
    }
}

function PersonaNode({ persona, onHover, active }) {
    const meshRef = useRef()
    const glowRef = useRef()
    const style = getPersonaStyle(persona.type)
    const isEye = persona.id.includes('eye')

    useFrame((state) => {
        if (!meshRef.current) return

        // Gentle individual rotation
        meshRef.current.rotation.y += 0.01
        meshRef.current.rotation.x += 0.005

        // Pulse effect
        const pulse = Math.sin(state.clock.elapsedTime * 2 + persona.pos[0]) * 0.1 + 1
        const activeScale = active === persona.id ? 1.4 : 1
        meshRef.current.scale.setScalar(style.size * pulse * activeScale)

        if (glowRef.current) {
            glowRef.current.material.opacity = active === persona.id ? 0.5 : 0.1
            // Eyes blink/pulse more
            if (isEye) {
                glowRef.current.material.opacity += Math.sin(state.clock.elapsedTime * 3) * 0.1
            }
        }
    })

    const renderGeometry = () => {
        if (style.geometry === 'octahedron') return <octahedronGeometry />
        if (style.geometry === 'tetrahedron') return <tetrahedronGeometry />
        return <boxGeometry />
    }

    return (
        <group position={persona.pos}>
            {/* Invisible Hit Box for easier hovering */}
            <mesh
                visible={false}
                onPointerOver={(e) => { e.stopPropagation(); onHover(persona.id) }}
                onPointerOut={() => onHover(null)}
            >
                <sphereGeometry args={[0.8, 8, 8]} />
                <meshBasicMaterial />
            </mesh>

            {/* Visible Node */}
            <mesh ref={meshRef}>
                {renderGeometry()}
                <meshStandardMaterial
                    color={style.color}
                    emissive={style.color}
                    emissiveIntensity={isEye ? 2 : (active === persona.id ? 1.5 : 0.5)}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>

            {/* Glow/Aura */}
            <mesh ref={glowRef}>
                {style.geometry === 'box' ? <boxGeometry args={[1, 1, 1]} /> : <octahedronGeometry args={[1, 0]} />}
                <meshBasicMaterial
                    color={style.color}
                    transparent
                    opacity={0.1}
                    wireframe
                />
            </mesh>
        </group>
    )
}

function ConnectionLine({ start, end, active }) {
    const ref = useRef()
    useFrame(() => {
        if (ref.current) {
            ref.current.material.opacity = active ? 0.5 : 0.12
            ref.current.material.color.set(active ? '#4a90a4' : '#52525b')
        }
    })

    // Create geometry once
    const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end])
    const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points])

    return (
        <line ref={ref} geometry={geometry}>
            <lineBasicMaterial transparent opacity={0.1} color="#5a7a94" />
        </line>
    )
}

export default function SocietyNetwork({ onHover, mousePosition }) {
    const groupRef = useRef()
    const [activePersona, setActivePersona] = useState(null)
    const [scrollY, setScrollY] = useState(0)

    // Handle Scroll Interaction
    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useFrame((state) => {
        if (!groupRef.current) return

        // --- Interaction Dynamics ---

        // 1. Mouse Interaction (Parallax)
        const mouseX = mousePosition?.x || 0
        const mouseY = mousePosition?.y || 0

        // 2. Scroll Interaction (Rotation & Zoom)
        // Scroll rotates the head up/down and slightly spins it
        const scrollProgress = Math.min(scrollY / 1000, 1) // Normalize somewhat

        const targetRotY = mouseX * 0.5 + (scrollProgress * Math.PI * 0.2)
        const targetRotX = -mouseY * 0.3 - (scrollProgress * 0.5)

        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05)
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05)

        // Zoom in as you scroll
        const targetZ = scrollProgress * 2
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05)
    })

    const handleHover = (id) => {
        setActivePersona(id)
        onHover && onHover(id)
    }

    const connections = useMemo(() => {
        return FACE_CONNECTIONS.map(([startId, endId]) => {
            const start = FACE_NODES.find(n => n.id === startId)
            const end = FACE_NODES.find(n => n.id === endId)
            return {
                start: start.pos,
                end: end.pos,
                id: `${startId}-${endId}`
            }
        })
    }, [])

    return (
        <>
            <group ref={groupRef}>
                {FACE_NODES.map(node => (
                    <PersonaNode
                        key={node.id}
                        persona={node}
                        onHover={handleHover}
                        active={activePersona}
                    />
                ))}

                {connections.map(conn => {
                    const startNode = conn.id.split('-')[0]
                    const endNode = conn.id.split('-')[1]
                    const isActive = activePersona === startNode || activePersona === endNode
                    return (
                        <ConnectionLine
                            key={conn.id}
                            start={conn.start}
                            end={conn.end}
                            active={isActive}
                        />
                    )
                })}
            </group>

            {/* Ambient Lighting for the face */}
            <ambientLight intensity={0.25} />
            <spotLight position={[10, 10, 10]} intensity={0.9} color="#f4f4f5" angle={0.5} penumbra={1} />
            <pointLight position={[-10, -5, 5]} intensity={0.35} color="#4a90a4" />
        </>
    )
}
