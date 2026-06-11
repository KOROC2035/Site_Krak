import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vision from './components/Vision' // Nouvel import
import Features from './components/Features'
import Pricing from './components/Pricing'
import Team from './components/Team'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-krak-light">
      <Navbar />
      
      <main className="pt-20">
        <div id="accueil">
          <Hero />
        </div>
        
        {/* On insère la nouvelle section ici */}
        <div id="vision">
          <Vision />
        </div>
        
        <div id="modules">
          <Features />
        </div>
        
        <div id="tarif">
          <Pricing />
        </div>
        
        <div id="projet">
          <Team />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App