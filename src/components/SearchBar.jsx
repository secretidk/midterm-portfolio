export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search projects by title or description..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border border-emerald-300 dark:border-indigo-900 bg-white dark:bg-gray-900 text-indigo-950 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-indigo-500 transition-colors shadow-sm"
      />
    </div>
  );
}