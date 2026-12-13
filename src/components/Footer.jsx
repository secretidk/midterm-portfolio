export default function Footer() {
  return (
    <footer className="bg-indigo-950 dark:bg-black text-emerald-400 dark:text-emerald-500 py-8 text-center border-t border-indigo-900 dark:border-emerald-900 transition-colors">
      <p className="font-medium mb-2">© {new Date().getFullYear()} Wenard Espinosa. All rights reserved.</p>
      <div className="flex justify-center gap-4 text-sm opacity-80 hover:opacity-100 transition-opacity">
        <a href="https://github.com/secretidk" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
        <span>|</span>
        <a href="https://www.linkedin.com/in/wenard-espinosa-555010381/" className="hover:underline" >LinkedIn</a>
        <span>|</span>
        <a href="mailto:wenard.espinosa08gmail.com" className="hover:underline" >Email me!</a>
        

      </div>
    </footer>
  );
}