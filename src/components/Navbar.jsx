import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ isDark, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-emerald-100 dark:bg-gray-900 text-indigo-950 dark:text-emerald-400 border-b border-emerald-300 dark:border-indigo-900 transition-colors sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        
        <a href="#home" className="text-xl font-extrabold tracking-wider text-indigo-900 dark:text-emerald-400">
          Wenard's portfolio
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors">
              {link.name}
            </a>
          ))}
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-2xl p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col px-4 pb-4 gap-4 bg-emerald-100 dark:bg-gray-900 font-medium">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-emerald-600 dark:hover:text-emerald-300"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          </div>
        </div>
      )}
    </nav>
  );
}