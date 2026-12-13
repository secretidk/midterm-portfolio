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
    
    <div className="min-h-screen bg-green-300 text-purple-950 dark:bg-indigo-950 dark:text-green-500 transition-colors duration-300">
      
      {/*Passed the propertiess to Navbar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <main className="flex flex-col gap-12 pb-12">
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <div id="projects"><Projects /></div>
        <div id="contact"><Contact /></div>
      </main>
      
      <Footer />
    </div>
  )
}

export default App