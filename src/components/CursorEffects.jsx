import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

const MAX_TRAILS = 10 // Limit trail particles to prevent memory growth

export default function CursorEffects() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const [trails, setTrails] = useState([])

    const handleMouseMove = useCallback((e) => {
        setMousePos({ x: e.clientX, y: e.clientY })

        // Add trail particle with max limit
        const newTrail = {
            id: Date.now() + Math.random(), // Ensure uniqueness
            x: e.clientX,
            y: e.clientY
        }

        setTrails(prev => {
            const updated = [...prev, newTrail]
            // Keep only the most recent MAX_TRAILS particles
            return updated.slice(-MAX_TRAILS)
        })
    }, [])

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [handleMouseMove])

    // Remove old trails
    useEffect(() => {
        if (trails.length > 0) {
            const timer = setTimeout(() => {
                setTrails(prev => prev.slice(1))
            }, 100)
            return () => clearTimeout(timer)
        }
    }, [trails])

    return (
        <>
            {/* Custom cursor */}
            <motion.div
                className="fixed w-4 h-4 rounded-full border-2 border-[var(--color-primary)] pointer-events-none z-50 mix-blend-difference"
                style={{
                    left: mousePos.x - 8,
                    top: mousePos.y - 8,
                }}
                animate={{
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Trail particles */}
            {trails.map((trail) => (
                <motion.div
                    key={trail.id}
                    className="fixed w-2 h-2 rounded-full bg-[var(--color-primary)]/30 pointer-events-none z-40"
                    style={{
                        left: trail.x - 4,
                        top: trail.y - 4,
                    }}
                    initial={{ opacity: 0.6, scale: 1 }}
                    animate={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.8 }}
                />
            ))}
        </>
    )
}
