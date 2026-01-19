import { useState } from 'react'
import Scene from './components/Scene'
import SocietyNetwork from './visuals/SocietyNetwork'
import GlobalNetwork from './visuals/GlobalNetwork'
import CursorEffects from './components/CursorEffects'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import Footer from './components/Footer'

function App() {
  const [focusArea, setFocusArea] = useState(null)

  return (
    <>
      {/* Custom cursor effects */}
      <CursorEffects />

      {/* 3D Background */}
      <Scene interactive>
        {(mousePosition) => (
          <>
            <GlobalNetwork />
            <SocietyNetwork onHover={setFocusArea} mousePosition={mousePosition} />
          </>
        )}
      </Scene>

      {/* Content Layer - pointer-events-none ensures clicks pass through to 3D scene */}
      <div className="content-layer min-h-[200vh] flex flex-col overflow-x-hidden pointer-events-none">
        {/* Spacer for Experience First - Initial view is just 3D Interaction */}
        <div className="h-[100vh] w-full" />

        <div className="pointer-events-auto">
          <Navbar />
        </div>

        <div className="pointer-events-auto">
          <HeroSection focusArea={focusArea} />
        </div>

        <div className="pointer-events-auto">
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
