export default function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 w-full py-6 px-10 flex justify-between items-center border-t border-white/5 bg-[var(--color-void-deep)]/80 backdrop-blur-md pointer-events-none">
            <div className="font-mono text-[10px] text-[var(--color-text-dim)] uppercase tracking-widest">
                System_Status: STABLE
            </div>
            <div className="flex gap-4">
                <span className="w-2 h-2 rounded-full bg-[var(--color-highlight)] animate-pulse" />
                <span className="font-mono text-[10px] text-[var(--color-text-dim)] uppercase tracking-widest">
                    Live Network
                </span>
            </div>
        </footer>
    )
}
