import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const BIO_DATA = {
    // Head nodes - cognitive/belief systems
    head_center: {
        title: "CORE BELIEFS",
        status: "ACTIVE",
        metrics: [
            { label: "Ideology Alignment", value: "Liberal" },
            { label: "Value Diversity", value: "High" },
            { label: "Cultural Background", value: "Western" }
        ],
        desc: "Central belief system governing decision-making patterns and worldview interpretation."
    },
    head_left: {
        title: "ANALYTICAL REASONING",
        status: "PROCESSING",
        metrics: [
            { label: "Logic Score", value: "8.7/10" },
            { label: "Pattern Recognition", value: "Advanced" }
        ],
        desc: "Cognitive processing for analytical problem-solving and data interpretation."
    },
    head_right: {
        title: "CREATIVE THINKING",
        status: "ACTIVE",
        metrics: [
            { label: "Innovation Index", value: "High" },
            { label: "Divergent Thought", value: "92%" }
        ],
        desc: "Capacity for novel solution generation and abstract conceptualization."
    },

    // Torso nodes - social/emotional
    chest: {
        title: "SOCIAL INTELLIGENCE",
        status: "OPTIMAL",
        metrics: [
            { label: "Network Influence", value: "7.2/10" },
            { label: "Interaction Depth", value: "Strong" },
            { label: "Collaboration Index", value: "High" }
        ],
        desc: "Social connectivity and influence within networked communities. Measures ability to form meaningful connections."
    },
    heart: {
        title: "EMOTIONAL CORE",
        status: "STABLE",
        metrics: [
            { label: "Empathy Level", value: "8.5/10" },
            { label: "Emotional Range", value: "Broad" },
            { label: "Response Type", value: "Adaptive" }
        ],
        desc: "Emotional processing center governing interpersonal dynamics and social bonding."
    },

    // Core nodes - behavioral patterns
    core: {
        title: "BEHAVIORAL PATTERNS",
        status: "LEARNING",
        metrics: [
            { label: "Decision Logic", value: "Rational" },
            { label: "Adaptive Learning", value: "Active" },
            { label: "Risk Tolerance", value: "Moderate" }
        ],
        desc: "Primary behavioral algorithms determining actions and responses in various scenarios."
    },
    core_left: {
        title: "ROUTINE BEHAVIORS",
        status: "STABLE",
        metrics: [
            { label: "Habit Strength", value: "7.8/10" },
            { label: "Consistency", value: "High" }
        ],
        desc: "Established behavioral routines and habitual response patterns."
    },
    core_right: {
        title: "ADAPTIVE RESPONSES",
        status: "EVOLVING",
        metrics: [
            { label: "Flexibility", value: "8.2/10" },
            { label: "Learning Rate", value: "Rapid" }
        ],
        desc: "Dynamic behavioral adaptation in response to new information and experiences."
    },

    // Foundation - background/identity
    foundation: {
        title: "IDENTITY FOUNDATION",
        status: "STABLE",
        metrics: [
            { label: "Background", value: "Urban Professional" },
            { label: "Education", value: "Advanced Degree" },
            { label: "Experience", value: "15+ years" }
        ],
        desc: "Core identity markers including background, education, and formative experiences."
    },

    // Limbs - external connections/actions
    left_hand: {
        title: "PROFESSIONAL NETWORK",
        status: "ACTIVE",
        metrics: [
            { label: "Connections", value: "347" },
            { label: "Engagement", value: "Daily" }
        ],
        desc: "Professional relationships and career-focused network interactions."
    },
    right_hand: {
        title: "PERSONAL NETWORK",
        status: "ACTIVE",
        metrics: [
            { label: "Close Bonds", value: "23" },
            { label: "Interaction Freq", value: "Weekly" }
        ],
        desc: "Personal relationships including family, friends, and social circles."
    },

    // Shoulders
    shoulder_left: {
        title: "WORK PERSONA",
        status: "ENGAGED",
        metrics: [
            { label: "Professionalism", value: "9.1/10" },
            { label: "Productivity", value: "High" }
        ],
        desc: "Professional identity and work-related behavioral patterns."
    },
    shoulder_right: {
        title: "SOCIAL PERSONA",
        status: "BALANCED",
        metrics: [
            { label: "Sociability", value: "7.5/10" },
            { label: "Authenticity", value: "High" }
        ],
        desc: "Social identity in personal and recreational contexts."
    }
}

function AnimatedMetric({ label, value }) {
    const [displayValue, setDisplayValue] = useState(value)

    useEffect(() => {
        // Only animate numeric values with /10 suffix
        if (typeof value === 'string' && value.includes('/10')) {
            const interval = setInterval(() => {
                const base = parseFloat(value)
                const variance = (Math.random() - 0.5) * 0.2
                const newValue = Math.max(0, Math.min(10, base + variance)).toFixed(1)
                setDisplayValue(`${newValue}/10`)
            }, 2000)
            return () => clearInterval(interval)
        } else {
            // For non-animated values, just set them directly
            setDisplayValue(value)
            // Explicitly return undefined for consistency
            return
        }
    }, [value])

    return (
        <div className="flex justify-between items-center">
            <span className="text-xs text-[#a0a0a0] font-medium">{label}</span>
            <motion.span
                className="font-mono text-sm text-white"
                key={displayValue}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {displayValue}
            </motion.span>
        </div>
    )
}

export default function BioInterface({ focusArea }) {
    const data = BIO_DATA[focusArea]

    return (
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-96 pointer-events-none z-40">
            <AnimatePresence mode="wait">
                {focusArea && data && (
                    <motion.div
                        key={focusArea}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="bg-[#050510]/95 backdrop-blur-xl border border-white/20 p-6 rounded-lg shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/20">
                            <h2 className="font-display font-semibold text-lg text-white tracking-wide">
                                {data.title}
                            </h2>
                            <span className="font-mono text-[10px] bg-white/10 px-2 py-1 rounded text-[var(--color-primary)]">
                                {data.status}
                            </span>
                        </div>

                        <div className="space-y-4 mb-6">
                            {data.metrics.map(m => (
                                <AnimatedMetric key={m.label} label={m.label} value={m.value} />
                            ))}
                        </div>

                        <p className="font-sans text-xs text-[#c0c0c0] leading-relaxed">
                            {data.desc}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
