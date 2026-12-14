import { useState, useEffect } from 'react'; 
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  // Dark Mode State
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // useEffect
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // toggle function
  const toggleTheme = () => setIsDark(!isDark);

   return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-200 via-green-300 to-teal-200 text-purple-950 dark:from-gray-950 dark:via-indigo-950 dark:to-black dark:text-green-500 transition-colors duration-300">
      
      {/* Decorative background glows (pointer-events-none so they never block clicks) */}
      <div className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/30 dark:bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-400/30 dark:bg-indigo-500/20 blur-3xl" />

      <div className="relative z-10">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        
        <main className="flex flex-col gap-12 pb-12">
          <div id="home"><Hero /></div>
          <div id="about"><About /></div>
          <div id="projects"><Projects /></div>
          <div id="contact"><Contact /></div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App