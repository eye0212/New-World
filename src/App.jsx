import Scene from './components/Scene'
import CloudPointIceberg from './visuals/CloudPointIceberg'

function App() {
  return (
    <>
      {/* 3D Background */}
      <Scene interactive>
        <CloudPointIceberg colorScheme="red" />
      </Scene>

      {/* Content Layer */}
      <div className="content-layer min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              nw_wrld
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-10 max-w-2xl mx-auto">
              Event-driven audiovisual experiences. Create, perform, and explore
              generative art in real-time.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-black font-medium rounded-lg hover:bg-white/90 transition-colors">
                Get Started
              </button>
              <button className="px-8 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Footer hint */}
        <div className="pb-8 text-center text-white/40 text-sm">
          Drag to rotate the visual
        </div>
      </div>
    </>
  )
}

export default App
