import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function BodyPart({ position, args, type, onHover, active }) {
    const mesh = useRef()

    useFrame((state) => {
        if (mesh.current) {
            // Subtle breathing animation
            if (type === 'torso') {
                const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02
                mesh.current.scale.set(1, scale, 1)
            }
        }
    })

    return (
        <mesh
            ref={mesh}
            position={position}
            onPointerOver={() => onHover(type)}
            onPointerOut={() => onHover(null)}
        >
            {type === 'head' ? <sphereGeometry args={args} /> : <boxGeometry args={args} />}
            <meshBasicMaterial
                color={active === type ? "#ffae00" : "#45a29e"}
                wireframe
                transparent
                opacity={active === type ? 0.8 : 0.3}
            />
        </mesh>
    )
}

export default function SimulantModel({ onHover }) {
    const [activePart, setActivePart] = useState(null)
    const group = useRef()

    const handleHover = (part) => {
        setActivePart(part)
        onHover && onHover(part)
    }

    useFrame((state) => {
        if (group.current) {
            // Slow rotation
            group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
        }
    })

    return (
        <group ref={group} position={[0, -1, 0]}>
            {/* Head - Represents Mind/Beliefs */}
            <BodyPart
                position={[0, 3.5, 0]}
                args={[0.8, 16, 16]}
                type="head"
                active={activePart}
                onHover={handleHover}
            />

            {/* Torso - Represents Demographics/Core */}
            <BodyPart
                position={[0, 1.5, 0]}
                args={[1.5, 2.5, 1]}
                type="torso"
                active={activePart}
                onHover={handleHover}
            />

            {/* Arms */}
            <BodyPart position={[-2, 1.5, 0]} args={[0.5, 2.5, 0.5]} type="arm_l" active={activePart} onHover={handleHover} />
            <BodyPart position={[2, 1.5, 0]} args={[0.5, 2.5, 0.5]} type="arm_r" active={activePart} onHover={handleHover} />

            {/* Legs */}
            <BodyPart position={[-0.8, -1.5, 0]} args={[0.6, 3, 0.6]} type="leg_l" active={activePart} onHover={handleHover} />
            <BodyPart position={[0.8, -1.5, 0]} args={[0.6, 3, 0.6]} type="leg_r" active={activePart} onHover={handleHover} />

            {/* Internal "Nodes" representing neural network */}
            <points>
                <sphereGeometry args={[4, 32, 32]} />
                <pointsMaterial color="#ffae00" size={0.02} transparent opacity={0.2} />
            </points>

            {/* Scanning Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[4.5, 4.55, 64]} />
                <meshBasicMaterial color="#ffae00" side={THREE.DoubleSide} transparent opacity={0.3} />
            </mesh>
        </group>
    )
}
