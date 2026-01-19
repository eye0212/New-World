import { motion } from 'framer-motion'
import { useState } from 'react'

const protocols = [
    {
        id: 'marauders',
        name: 'FORCE_PROTOCOL',
        color: 'border-green-500',
        text: 'text-green-500',
        bg: 'bg-green-500/10',
        desc: 'Militaristic sub-routine designed for maximum efficiency and conquest.'
    },
    {
        id: 'syndicate',
        name: 'INTEL_PROTOCOL',
        color: 'border-purple-500',
        text: 'text-purple-500',
        bg: 'bg-purple-500/10',
        desc: 'Data-mining collective focused on forbidden knowledge acquisition.'
    },
    {
        id: 'covenant',
        name: 'ID_PROTOCOL',
        color: 'border-orange-500',
        text: 'text-orange-500',
        bg: 'bg-orange-500/10',
        desc: 'Purification algorithm engaged. Removing all system anomalies.'
    }
]

export default function FactionSection() {
    const [hovered, setHovered] = useState(null)

    return (
        <section className="min-h-screen w-full py-32 px-6 flex flex-col items-center justify-center relative bg-cyber-black z-10">
            <div className="max-w-7xl w-full">
                <div className="flex items-center gap-4 mb-20">
                    <div className="w-12 h-[1px] bg-white/20" />
                    <h2 className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                        Select_Allegiance // Protocol_Init
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {protocols.map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            onHoverStart={() => setHovered(p.id)}
                            onHoverEnd={() => setHovered(null)}
                            className={`relative h-[600px] border border-white/10 p-8 flex flex-col group cursor-pointer overflow-hidden transition-all duration-500 ${hovered === p.id ? p.color : 'border-white/10'}`}
                        >
                            {/* Scanline Effect */}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
                            <div className={`absolute inset-0 ${p.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Header */}
                            <div className="flex justify-between items-start mb-auto relative z-10">
                                <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                                <div className={`w-2 h-2 ${p.bg.replace('/10', '')} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <h3 className={`font-display text-4xl mb-4 group-hover:translate-x-2 transition-transform duration-300 ${hovered === p.id ? 'text-white' : 'text-white/50'}`}>
                                    {p.name}
                                </h3>

                                <div className="overflow-hidden h-[0px] group-hover:h-auto transition-all duration-500">
                                    <p className={`font-mono text-xs leading-relaxed max-w-xs ${p.text}`}>
                                        {'>'} {p.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Tech Decoration */}
                            <div className="absolute bottom-4 right-4 font-mono text-[10px] text-white/20 opacity-0 group-hover:opacity-100">
                                sys.status: ONLINE
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
