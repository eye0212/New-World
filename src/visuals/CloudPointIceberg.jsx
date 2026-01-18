import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Noise from 'noisejs'

export default function CloudPointIceberg({ colorScheme = 'red', autoRotate = true }) {
  const groupRef = useRef()
  const pointCloudRef = useRef()
  const noise = useMemo(() => new Noise.Noise(Math.random()), [])

  const { wireGeometry, pointGeometry } = useMemo(() => {
    const segments = 16
    const baseSize = 3.5
    const noiseSeed = Math.random() * 1000

    const vertexCount = (segments + 1) * (segments + 1)
    const vertices = new Float32Array(vertexCount * 3)
    const wireIndices = []
    const pointPositions = []
    const pointColors = []

    const redShellDirection = new THREE.Vector3(
      Math.random() * 2 - 1,
      Math.random() * 2 - 1,
      Math.random() * 2 - 1
    ).normalize()
    const redShellThreshold = 0.3

    const cosCache = new Float32Array(segments + 1)
    const sinCache = new Float32Array(segments + 1)
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2
      cosCache[i] = Math.cos(theta)
      sinCache[i] = Math.sin(theta)
    }

    const getRadiusAtPoint = (cosTheta, sinTheta, phi, normalizedY) => {
      const baseRadius = baseSize * (0.7 + normalizedY * 0.6)

      const noise1 = noise.simplex3(
        cosTheta * 3 + noiseSeed,
        sinTheta * 3 + noiseSeed,
        normalizedY * 3 + noiseSeed
      )
      const noise2 = noise.simplex3(
        sinTheta * 4.2 + noiseSeed * 1.3,
        cosTheta * 4.2 + noiseSeed * 1.3,
        normalizedY * 4.2 + noiseSeed * 1.3
      )
      const noise3 = noise.simplex3(
        cosTheta * 1.8 + noiseSeed * 2.1,
        sinTheta * 1.8 + noiseSeed * 2.1,
        normalizedY * 1.8 + noiseSeed * 2.1
      )

      const combinedNoise = noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2
      const irregularity = 0.5 + Math.abs(combinedNoise)

      const protrusionNoise = noise.simplex3(
        cosTheta * 2.5 + noiseSeed * 0.7,
        sinTheta * 2.5 + noiseSeed * 0.7,
        normalizedY * 2.5 + noiseSeed * 0.7
      )

      const elongationNoise = noise.simplex3(
        cosTheta * 1.5 + noiseSeed * 0.5,
        sinTheta * 1.5 + noiseSeed * 0.5,
        normalizedY * 1.5 + noiseSeed * 0.5
      )

      const carvedNoise = noise.simplex3(
        cosTheta * 3.5 + noiseSeed * 1.1,
        sinTheta * 3.5 + noiseSeed * 1.1,
        normalizedY * 3.5 + noiseSeed * 1.1
      )

      let protrusionStrength = 0
      if (protrusionNoise > 0.4) {
        protrusionStrength = (protrusionNoise - 0.4) * 2.0
      } else if (protrusionNoise < -0.4) {
        protrusionStrength = (protrusionNoise + 0.4) * 1.5
      }

      let elongationFactor = 1.0
      if (elongationNoise > 0.5) {
        elongationFactor = 1.0 + (elongationNoise - 0.5) * 1.8
      } else if (elongationNoise < -0.5) {
        elongationFactor = 0.4 + (elongationNoise + 0.5) * 0.6
      }

      let carvedFactor = 1.0
      if (carvedNoise < -0.3) {
        carvedFactor = 0.3 + (carvedNoise + 0.3) * 0.7
      }

      return baseRadius * irregularity * (1 + protrusionStrength) * elongationFactor * carvedFactor
    }

    let vertexIdx = 0
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2
      const cosTheta = cosCache[i]
      const sinTheta = sinCache[i]

      for (let j = 0; j <= segments; j++) {
        const normalizedY = j / segments
        const phi = Math.acos(1 - 2 * normalizedY)

        const radius = getRadiusAtPoint(cosTheta, sinTheta, phi, normalizedY)

        const sinPhi = Math.sin(phi)
        const x = radius * sinPhi * cosTheta
        const z = radius * sinPhi * sinTheta
        const y = (normalizedY - 0.5) * 7

        const verticalVariation = noise.simplex2(
          theta * 2.5 + noiseSeed,
          normalizedY * 3.5 + noiseSeed
        ) * 0.3
        const finalY = y + verticalVariation

        vertices[vertexIdx++] = x
        vertices[vertexIdx++] = finalY
        vertices[vertexIdx++] = z
      }
    }

    const segmentsPlus1 = segments + 1
    for (let i = 0; i < segments; i++) {
      const iOffset = i * segmentsPlus1
      const iNextOffset = (i + 1) * segmentsPlus1

      for (let j = 0; j < segments; j++) {
        const a = iOffset + j
        const b = a + 1
        const c = iNextOffset + j
        const d = c + 1

        wireIndices.push(a, b, a, c)
        if (j < segments && i < segments) {
          wireIndices.push(b, d, c, d)
        }
      }
    }

    // Generate point cloud
    const pointCount = 10000
    const redShellPointCount = Math.floor(pointCount * 0.3)
    const targetSurfaceThreshold = 0.92
    const maxAttempts = pointCount * 20

    const tempVec = new THREE.Vector3()
    const tempDir = new THREE.Vector3()

    let redPointsGenerated = 0
    let attempts = 0

    while (redPointsGenerated < redShellPointCount && attempts < maxAttempts) {
      attempts++

      const u = Math.random()
      const v = Math.random()
      const w = Math.random()

      const normalizedY = v
      const theta = u * Math.PI * 2
      const phi = Math.acos(1 - 2 * v)

      const cosTheta = Math.cos(theta)
      const sinTheta = Math.sin(theta)
      const radius = getRadiusAtPoint(cosTheta, sinTheta, phi, normalizedY)

      const sinPhi = Math.sin(phi)
      const x = radius * sinPhi * cosTheta
      const z = radius * sinPhi * sinTheta
      const y = (normalizedY - 0.5) * 7

      const verticalVariation = noise.simplex2(
        theta * 2.5 + noiseSeed,
        normalizedY * 3.5 + noiseSeed
      ) * 0.3
      const finalY = y + verticalVariation

      tempVec.set(x, finalY, z)
      const length = tempVec.length()
      tempDir.set(x / length, finalY / length, z / length)
      const dotProduct = tempDir.dot(redShellDirection)

      const isRedShellRegion = dotProduct > redShellThreshold
      const isSurfacePoint = w > targetSurfaceThreshold

      if (isRedShellRegion && isSurfacePoint) {
        const shellOffset = 0.06
        const shellX = x + tempDir.x * shellOffset
        const shellY = finalY + tempDir.y * shellOffset
        const shellZ = z + tempDir.z * shellOffset

        pointPositions.push(shellX, shellY, shellZ)

        // Color based on scheme
        if (colorScheme === 'gold') {
          pointColors.push(
            0.85 + Math.random() * 0.15,
            0.75 + Math.random() * 0.25,
            0.0 + Math.random() * 0.1
          )
        } else if (colorScheme === 'purple') {
          pointColors.push(
            0.6 + Math.random() * 0.2,
            0.1 + Math.random() * 0.15,
            0.7 + Math.random() * 0.3
          )
        } else {
          // red (default)
          const redIntensity = 0.7 + Math.random() * 0.3
          pointColors.push(
            0.8 + redIntensity * 0.2 + Math.random() * 0.2,
            0.2 + Math.random() * 0.15,
            0.2 + Math.random() * 0.15
          )
        }

        redPointsGenerated++
      }
    }

    const wireGeo = new THREE.BufferGeometry()
    wireGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    wireGeo.setIndex(wireIndices)

    const pointGeo = new THREE.BufferGeometry()
    pointGeo.setAttribute('position', new THREE.Float32BufferAttribute(pointPositions, 3))
    pointGeo.setAttribute('color', new THREE.Float32BufferAttribute(pointColors, 3))

    return { wireGeometry: wireGeo, pointGeometry: pointGeo }
  }, [noise, colorScheme])

  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.15
    }
  })

  useEffect(() => {
    return () => {
      wireGeometry.dispose()
      pointGeometry.dispose()
    }
  }, [wireGeometry, pointGeometry])

  return (
    <group ref={groupRef}>
      <lineSegments geometry={wireGeometry}>
        <lineBasicMaterial color={0xffffff} transparent opacity={0.5} />
      </lineSegments>
      <points ref={pointCloudRef} geometry={pointGeometry}>
        <pointsMaterial
          size={0.03}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>
    </group>
  )
}
