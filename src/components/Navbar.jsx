export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between border-b border-white/10 bg-[#050508]/90 backdrop-blur-md">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5 relative">
                    <div className="w-2.5 h-2.5 bg-[var(--color-primary)] rounded-full" />
                </div>
                <div className="flex flex-col">
                    <span className="font-display font-medium text-sm tracking-wider text-white">NEURAL SOCIETIES</span>
                    <span className="font-mono text-[10px] text-[var(--color-text-dim)]/70 tracking-widest uppercase">AI Society Simulation Platform</span>
                </div>
            </div>

            <div className="flex gap-8">
                {['PERSONAS', 'NETWORKS', 'INSIGHTS'].map(item => (
                    <button
                        key={item}
                        className="font-mono text-xs text-[var(--color-text-dim)] hover:text-[var(--color-primary)] hover:scale-105 cursor-pointer transition-all duration-200 tracking-widest focus:outline-none"
                        onClick={() => console.log(`Clicked ${item}`)}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </nav>
    )
}
