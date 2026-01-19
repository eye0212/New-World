import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Module-level constants - extracted to prevent re-creation on every render
const NODE_POSITIONS = {
    head_center: [0, 2.5, 0],
    head_left: [-0.3, 2.6, 0.2],
    head_right: [0.3, 2.6, 0.2],
    head_back: [0, 2.4, -0.3],

    chest: [0, 1.2, 0],
    heart: [0.2, 1.3, 0.3],
    shoulder_left: [-0.7, 1.5, 0],
    shoulder_right: [0.7, 1.5, 0],

    core: [0, 0.3, 0],
    core_left: [-0.4, 0.2, 0.2],
    core_right: [0.4, 0.2, 0.2],

    foundation: [0, -1, 0],
    base_left: [-0.3, -1.2, 0],
    base_right: [0.3, -1.2, 0],

    left_hand: [-1.3, 0.5, 0.3],
    right_hand: [1.3, 0.5, 0.3],
    left_foot: [-0.4, -2.3, 0],
    right_foot: [0.4, -2.3, 0],
}

const CONNECTIONS = [
    ['head_center', 'head_left'], ['head_center', 'head_right'], ['head_center', 'head_back'],
    ['head_left', 'head_right'],
    ['head_center', 'chest'], ['head_left', 'shoulder_left'], ['head_right', 'shoulder_right'],
    ['shoulder_left', 'chest'], ['shoulder_right', 'chest'], ['chest', 'heart'], ['chest', 'core'],
    ['core', 'core_left'], ['core', 'core_right'], ['core_left', 'core_right'], ['core', 'foundation'],
    ['foundation', 'base_left'], ['foundation', 'base_right'], ['base_left', 'base_right'],
    ['shoulder_left', 'left_hand'], ['shoulder_right', 'right_hand'],
    ['foundation', 'left_foot'], ['foundation', 'right_foot'],
    ['heart', 'core'], ['core_left', 'shoulder_left'], ['core_right', 'shoulder_right'],
    ['base_left', 'left_foot'], ['base_right', 'right_foot'],
]

// Helper function to get color and size for a node based on its ID
function getNodeStyle(id) {
    if (id.startsWith('head')) {
        return { color: "#ffaa33", size: 0.18 }
    } else if (id === 'heart' || id === 'chest') {
        return { color: "#ff3366", size: 0.2 }
    } else if (id.startsWith('core')) {
        return { color: "#00ff88", size: 0.16 }
    }
    return { color: "#00d9ff", size: 0.15 }
}

// Helper function to get connection color
function getConnectionColor(start, end) {
    if (start.startsWith('head') || end.startsWith('head')) {
        return "#ffaa33"
    } else if (start.includes('heart') || end.includes('heart')) {
        return "#ff3366"
    } else if (start.startsWith('core') || end.startsWith('core')) {
        return "#00ff88"
    }
    return "#00d9ff"
}

// Neural node representing a persona attribute
function NeuralNode({ position, size = 0.15, color = "#00d9ff", intensity = 2, onHover, id, active }) {
    const mesh = useRef()
    const glowMesh = useRef()

    useFrame((state) => {
        if (mesh.current) {
            const pulse = Math.sin(state.clock.elapsedTime * 2 + position[0] * 2) * 0.1 + 1
            mesh.current.scale.setScalar(active === id ? pulse * 1.3 : pulse)
            mesh.current.rotation.y += 0.01
            mesh.current.rotation.z += 0.005
        }

        if (glowMesh.current) {
            const glowPulse = Math.sin(state.clock.elapsedTime * 3 + position[1]) * 0.3 + 0.7
            glowMesh.current.material.opacity = active === id ? 0.4 : glowPulse * 0.2
        }
    })

    return (
        <group position={position}>
            <mesh ref={glowMesh}>
                <sphereGeometry args={[size * 2, 16, 16]} />
                <meshBasicMaterial color={color} transparent opacity={0.2} />
            </mesh>

            <mesh
                ref={mesh}
                onPointerOver={(e) => { e.stopPropagation(); onHover(id) }}
                onPointerOut={() => onHover(null)}
            >
                <icosahedronGeometry args={[size, 1]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={active === id ? intensity * 1.5 : intensity}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>

            <mesh>
                <sphereGeometry args={[size * 0.5, 8, 8]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
            </mesh>
        </group>
    )
}

// Simple connection line
function NeuralConnection({ start, end, active = false, color = "#00d9ff" }) {
    const lineRef = useRef()

    useFrame(() => {
        if (lineRef.current) {
            lineRef.current.material.opacity = active ? 0.4 : 0.15
        }
    })

    return (
        <line ref={lineRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={2}
                    array={new Float32Array([...start, ...end])}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineBasicMaterial color={color} transparent opacity={0.15} />
        </line>
    )
}

// Background particle field
function ParticleField() {
    const count = 2000
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * 40
            pos[i + 1] = (Math.random() - 0.5) * 40
            pos[i + 2] = (Math.random() - 0.5) * 20 - 5
        }
        return pos
    }, [])

    const particlesRef = useRef()

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
        }
    })

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.03} color="#00d9ff" transparent opacity={0.15} sizeAttenuation />
        </points>
    )
}

export default function BioHuman({ onHover, mousePosition = { x: 0, y: 0 } }) {
    const [activePart, setActivePart] = useState(null)
    const group = useRef()

    const handleHover = (part) => {
        setActivePart(part)
        onHover && onHover(part)
    }

    useFrame((state) => {
        if (group.current) {
            group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1

            group.current.rotation.y = THREE.MathUtils.lerp(
                group.current.rotation.y,
                mousePosition.x * 0.3,
                0.05
            )
            group.current.rotation.x = THREE.MathUtils.lerp(
                group.current.rotation.x,
                -mousePosition.y * 0.2,
                0.05
            )
        }
    })

    return (
        <>
            <color attach="background" args={['#050510']} />
            <fog attach="fog" args={['#050510', 8, 25]} />

            <ParticleField />

            <group ref={group} position={[0, 0, 0]}>
                {Object.entries(NODE_POSITIONS).map(([id, pos]) => {
                    const { color, size } = getNodeStyle(id)

                    return (
                        <NeuralNode
                            key={id}
                            id={id}
                            position={pos}
                            size={size}
                            color={color}
                            onHover={handleHover}
                            active={activePart}
                        />
                    )
                })}

                {CONNECTIONS.map(([start, end], idx) => {
                    const startPos = NODE_POSITIONS[start]
                    const endPos = NODE_POSITIONS[end]
                    const color = getConnectionColor(start, end)

                    return (
                        <NeuralConnection
                            key={idx}
                            start={startPos}
                            end={endPos}
                            color={color}
                            active={activePart === start || activePart === end}
                        />
                    )
                })}
            </group>

            <ambientLight intensity={0.4} />
            <pointLight position={[0, 3, 5]} intensity={2} color="#00d9ff" />
            <pointLight position={[-5, 0, 3]} intensity={1.5} color="#ffaa33" />
            <pointLight position={[5, 0, 3]} intensity={1.5} color="#ff3366" />
            <hemisphereLight intensity={0.3} groundColor="#050510" color="#ffffff" />
        </>
    )
}
