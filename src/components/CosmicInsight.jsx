import { motion, AnimatePresence } from 'framer-motion'

const COSMIC_DATA = {
    frontal: {
        title: "THE EXECUTIVE",
        origin: "Prefrontal Cortex",
        insight: "Reality is a controlled hallucination. Here, the chaos of the universe is ordered into linear time and logical consequence.",
        quote: "\"I think, therefore I am a simulation.\""
    },
    parietal: {
        title: "THE NAVIGATOR",
        origin: "Parietal Lobe",
        insight: "Spatial awareness connects the self to the infinite. You are not in the universe; the universe is within you.",
        quote: "\"As above, so below.\""
    },
    temporal: {
        title: "THE ARCHIVIST",
        origin: "Temporal Lobe",
        insight: "Memory is the only form of time travel we possess. Accessing akashic records of personal existence.",
        quote: "\"All moments, lost in time, like tears in rain.\""
    },
    occipital: {
        title: "THE OBSERVER",
        origin: "Occipital Lobe",
        insight: "Light from dead stars is translated into the vibrant present. Vision is the mind touching the world at a distance.",
        quote: "\"The eye alters all.\""
    }
}

export default function CosmicInsight({ focusArea }) {
    const data = COSMIC_DATA[focusArea]

    return (
        <div className="absolute inset-x-0 bottom-20 md:bottom-32 flex justify-center pointer-events-none z-40">
            <AnimatePresence mode="wait">
                {focusArea && data && (
                    <motion.div
                        key={focusArea}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="text-center max-w-2xl px-6"
                    >
                        <div className="flex flex-col items-center gap-2 mb-4">
                            <div className="w-px h-12 bg-neuron-gold/50" />
                            <h2 className="font-display text-3xl md:text-5xl text-starlight tracking-tight">
                                {data.title}
                            </h2>
                            <span className="font-mono text-[10px] text-neuron-gold tracking-[0.2em] uppercase">
                // {data.origin}
                            </span>
                        </div>

                        <p className="font-sans text-sm md:text-base text-white/80 leading-relaxed font-light">
                            {data.insight}
                        </p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 font-display italic text-cosmos-blue tracking-wide"
                        >
                            {data.quote}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
