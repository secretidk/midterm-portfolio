import beastIcon from '../assets/beast-icon.jpg';
import ravenIcon from '../assets/raven-icon.jpg';

export default function ThemeToggle({ isDark, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="z-50 relative inline-flex items-center gap-2 whitespace-nowrap cursor-pointer p-2 px-4 rounded-lg bg-gray-300 dark:bg-gray-700 text-black dark:text-white font-medium transition-colors hover:opacity-90"
    >
      {isDark ? (
        <>
          <img src={beastIcon} alt="" className="w-6 h-6 shrink-0 rounded-full object-cover" />
          <span>Light Mode</span>
        </>
      ) : (
        <>
          <img src={ravenIcon} alt="" className="w-6 h-6 shrink-0 rounded-full object-cover" />
          <span>Dark Mode</span>
        </>
      )}
    </button>
  );
}
