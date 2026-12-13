export default function Hero() {
  return (
    <header className="max-w-4xl mx-auto text-center pt-20 pb-12 px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-indigo-950 dark:text-emerald-400 tracking-tight">
        Hi, I'm <span className="text-emerald-600 dark:text-indigo-400">Wenard</span>.
      </h1>
      <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
        A sophomore BSIT student at Asia Pacific College.
      </p>
      <a href="#projects" className="inline-block bg-indigo-950 text-emerald-400 dark:bg-emerald-600 dark:text-gray-950 font-bold px-8 py-3 rounded-lg shadow-md hover:bg-indigo-900 dark:hover:bg-emerald-500 transition-colors">
        View My Work
      </a>
    </header>
  );
}