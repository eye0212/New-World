import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

export default function Scene({ children, interactive = false, className = '' }) {
  return (
    <div className={`canvas-container ${interactive ? 'interactive' : ''} ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        {interactive && <OrbitControls enableZoom={false} enablePan={false} />}
        {children}
      </Canvas>
    </div>
  )
}
