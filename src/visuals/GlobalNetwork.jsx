import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function GlobalNetwork() {
    const cubeRef = useRef()
    const connectionsRef = useRef()

    // Create angular wireframe cube instead of sphere
    const cubeGeometry = useMemo(() => new THREE.BoxGeometry(16, 16, 16, 8, 8, 8), [])

    // Create connection points around the cube
    const connectionCount = 50
    const { connectionPoints, connectionPositions } = useMemo(() => {
        const points = []
        const positions = new Float32Array(connectionCount * 3)

        for (let i = 0; i < connectionCount; i++) {
            // Distribute points around a cube instead of sphere
            const side = Math.floor(Math.random() * 6)
            let x, y, z

            switch (side) {
                case 0: // front
                    x = (Math.random() - 0.5) * 16
                    y = (Math.random() - 0.5) * 16
                    z = 8
                    break
                case 1: // back
                    x = (Math.random() - 0.5) * 16
                    y = (Math.random() - 0.5) * 16
                    z = -8
                    break
                case 2: // top
                    x = (Math.random() - 0.5) * 16
                    y = 8
                    z = (Math.random() - 0.5) * 16
                    break
                case 3: // bottom
                    x = (Math.random() - 0.5) * 16
                    y = -8
                    z = (Math.random() - 0.5) * 16
                    break
                case 4: // left
                    x = -8
                    y = (Math.random() - 0.5) * 16
                    z = (Math.random() - 0.5) * 16
                    break
                case 5: // right
                default:
                    x = 8
                    y = (Math.random() - 0.5) * 16
                    z = (Math.random() - 0.5) * 16
                    break
            }

            positions[i * 3] = x
            positions[i * 3 + 1] = y
            positions[i * 3 + 2] = z

            points.push([x, y, z])
        }

        return { connectionPoints: points, connectionPositions: positions }
    }, [])

    // Create connection lines between nearby points
    const connectionLines = useMemo(() => {
        const lines = []
        for (let i = 0; i < connectionPoints.length; i++) {
            for (let j = i + 1; j < connectionPoints.length; j++) {
                const dist = Math.sqrt(
                    Math.pow(connectionPoints[i][0] - connectionPoints[j][0], 2) +
                    Math.pow(connectionPoints[i][1] - connectionPoints[j][1], 2) +
                    Math.pow(connectionPoints[i][2] - connectionPoints[j][2], 2)
                )
                if (dist < 8 && Math.random() > 0.7) {
                    lines.push([connectionPoints[i], connectionPoints[j]])
                }
            }
        }
        return lines
    }, [connectionPoints])

    useFrame((state) => {
        if (cubeRef.current) {
            cubeRef.current.rotation.y = state.clock.elapsedTime * 0.04
            cubeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.15
        }

        if (connectionsRef.current) {
            connectionsRef.current.rotation.y = state.clock.elapsedTime * 0.04
        }
    })

    return (
        <group position={[0, 0, -15]}>
            {/* Wireframe cube */}
            <mesh ref={cubeRef} geometry={cubeGeometry}>
                <meshBasicMaterial
                    color="#4a90a4"
                    wireframe
                    transparent
                    opacity={0.04}
                />
            </mesh>

            {/* Connection points */}
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={connectionCount}
                        array={connectionPositions}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.1}
                    color="#4a90a4"
                    transparent
                    opacity={0.15}
                    sizeAttenuation
                />
            </points>

            {/* Connection lines */}
            <group ref={connectionsRef}>
                {connectionLines.map((line, idx) => (
                    <line key={idx}>
                        <bufferGeometry>
                            <bufferAttribute
                                attach="attributes-position"
                                count={2}
                                array={new Float32Array([...line[0], ...line[1]])}
                                itemSize={3}
                            />
                        </bufferGeometry>
                        <lineBasicMaterial
                            color="#3f3f46"
                            transparent
                            opacity={0.06}
                        />
                    </line>
                ))}
            </group>

            {/* Subtle glow around cube */}
            <mesh>
                <boxGeometry args={[17, 17, 17]} />
                <meshBasicMaterial
                    color="#4a90a4"
                    transparent
                    opacity={0.02}
                    side={THREE.BackSide}
                />
            </mesh>
        </group>
    )
}
