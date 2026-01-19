import { motion, AnimatePresence } from 'framer-motion'

const DATA_MAP = {
    head: {
        title: "COGNITIVE_MATRIX",
        stats: [
            { label: "Processing", value: "849 THz" },
            { label: "Memory", value: "99.9%" },
            { label: "State", value: "Lucid" }
        ],
        desc: "Neural pathways operating at peak efficiency. Simulant demonstrates advanced pattern recognition and abstract reasoning capabilities."
    },
    torso: {
        title: "CORE_SYSTEMS",
        stats: [
            { label: "Heart Rate", value: "54 BPM" },
            { label: "O2 Saturation", value: "100%" },
            { label: "Temp", value: "98.6 F" }
        ],
        desc: "Biometric stability confirmed. Core power systems functioning within optimal parameters. No anomalies detected in organ synthesis."
    },
    arm_l: { title: "MANIPULATORS_L", desc: "Fine motor control: 98%. Grip strength: 400psi." },
    arm_r: { title: "MANIPULATORS_R", desc: "Fine motor control: 98%. Grip strength: 400psi." },
    leg_l: { title: "LOCOMOTION_L", desc: "Balance stabilizers active. Kinetic potential: High." },
    leg_r: { title: "LOCOMOTION_R", desc: "Balance stabilizers active. Kinetic potential: High." },
}

export default function AnalysisOverlay({ focusArea }) {
    const data = DATA_MAP[focusArea]

    return (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-end px-12 md:px-32">
            <AnimatePresence mode="wait">
                {focusArea && data && (
                    <motion.div
                        key={focusArea}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="w-80 backdrop-blur-sm bg-lab-dark/50 border-l-2 border-data-amber p-6 relative"
                    >
                        {/* Corner Markers */}
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-data-amber" />
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-data-amber" />

                        <h2 className="font-mono text-data-amber text-lg tracking-widest mb-4 border-b border-white/10 pb-2">
                            {data.title}
                        </h2>

                        {data.stats && (
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {data.stats.map(s => (
                                    <div key={s.label}>
                                        <div className="text-[10px] text-white/40 uppercase tracking-wider">{s.label}</div>
                                        <div className="text-data-blue font-mono text-sm">{s.value}</div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <p className="text-xs text-white/70 font-mono leading-relaxed border-l border-white/10 pl-3">
                            {data.desc}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
