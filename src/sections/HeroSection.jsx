import { motion, AnimatePresence } from 'framer-motion'

const nodeDescriptions = {
    mind_center: { label: 'CENTRAL COGNITION', desc: 'Primary decision-making neural cluster' },
    mind_left: { label: 'ANALYTICAL CORTEX', desc: 'Logical processing and pattern recognition' },
    mind_right: { label: 'CREATIVE MATRIX', desc: 'Divergent thinking and synthesis' },
    eye_left: { label: 'PERCEPTION NODE L', desc: 'Environmental data acquisition sensor' },
    eye_right: { label: 'PERCEPTION NODE R', desc: 'Behavioral pattern recognition sensor' },
    temple_left: { label: 'MEMORY BANK L', desc: 'Long-term data storage array' },
    temple_right: { label: 'MEMORY BANK R', desc: 'Experience cache and retrieval' },
    bridge: { label: 'INTEGRATION HUB', desc: 'Cross-modal sensory fusion point' },
    cheek_left: { label: 'EXPRESSION RELAY L', desc: 'Emotional signal transmitter' },
    cheek_right: { label: 'EXPRESSION RELAY R', desc: 'Social response modulator' },
    jaw_upper_left: { label: 'STRUCTURAL NODE UL', desc: 'Framework stability anchor' },
    jaw_upper_right: { label: 'STRUCTURAL NODE UR', desc: 'Framework stability anchor' },
    mouth: { label: 'OUTPUT INTERFACE', desc: 'Communication and response generator' },
    chin: { label: 'IDENTITY ANCHOR', desc: 'Core personality persistence node' },
    jaw_left: { label: 'FOUNDATION NODE L', desc: 'Behavioral baseline stabilizer' },
    jaw_right: { label: 'FOUNDATION NODE R', desc: 'Behavioral baseline stabilizer' },
}

export default function HeroSection({ focusArea }) {
    const activeNode = focusArea ? nodeDescriptions[focusArea] : null

    return (
        <section className="min-h-screen w-full flex flex-col items-start justify-center relative px-6 md:px-16 lg:px-24 py-32">
            <div className="max-w-2xl w-full text-left">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-[var(--color-primary)]/30" />
                        <span className="font-mono text-xs tracking-[0.3em] text-[var(--color-text-dim)] uppercase">
                            Neural Society Simulation
                        </span>
                    </div>

                    <h1 className="font-display text-5xl md:text-7xl font-medium mb-6 text-[var(--color-text-bright)]">
                        OBSERVE THE
                        <br />
                        <span className="text-[var(--color-primary)]">COLLECTIVE MIND</span>
                    </h1>

                    <p className="font-body text-lg text-[var(--color-text-dim)] max-w-xl mb-12">
                        Interact with an AI-driven society simulation. Each node represents a persona
                        with unique behaviors, relationships, and emergent social dynamics.
                    </p>
                </motion.div>

                {/* Node Info Display */}
                <AnimatePresence mode="wait">
                    {activeNode ? (
                        <motion.div
                            key={focusArea}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-[var(--color-panel-bg)] border border-[var(--color-primary)]/30 px-8 py-6 inline-block"
                        >
                            <div className="font-mono text-xs text-[var(--color-primary)] tracking-widest mb-2">
                                {activeNode.label}
                            </div>
                            <div className="font-body text-sm text-[var(--color-text-dim)]">
                                {'>'} {activeNode.desc}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="default"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="font-mono text-xs text-[var(--color-text-dim)]/50 tracking-wider"
                        >
                            [ HOVER NODES TO INSPECT ]
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}
