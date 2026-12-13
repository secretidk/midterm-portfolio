import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import Projects from './components/Projects';

function App() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">
      <Navbar />
      <main className="grid-row">
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}


export default App