import { useState, useMemo } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import SearchBar from './SearchBar';

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Carousel State
  const [activeIndex, setActiveIndex] = useState(0);

  const allTags = ["All", ...new Set(projects.flatMap((project) => project.tags))];

  const filteredProjects = useMemo(() => {
    let result = projects;

    if (selectedTag !== "All") {
      result = result.filter((project) => project.tags.includes(selectedTag));
    }

    if (searchQuery.trim() !== "") {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(lowerQuery) ||
          project.description.toLowerCase().includes(lowerQuery)
      );
    }

    return result;
  }, [selectedTag, searchQuery]);

  // Carousel functions
  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  // Reset index if filters change and the index is out of bounds
  const safeIndex = activeIndex >= filteredProjects.length ? 0 : activeIndex;

  return (
    <section className="max-w-4xl mx-auto p-10" id="projects">
      <h2 className="text-3xl font-bold mb-6 text-indigo-950 dark:text-emerald-400">My Projects</h2>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="flex flex-wrap gap-3 mb-8">
        {allTags.map((tag) => (
          <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                selectedTag === tag
                  ? "bg-indigo-950 text-emerald-400 border-indigo-950 dark:bg-emerald-600 border-indigo-900 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800" // Selected (unchanged)
                  : "bg-white text-indigo-950 border-indigo-200 hover:bg-emerald-50 dark:bg-emerald-600 text-gray-950 dark:border-emerald-600" // Unselected
              }`}
            >
              {tag}
            </button>
        ))}
      </div>

      {/* The Carousel UI */}
      {filteredProjects.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No projects found matching your search.</p>
      ) : (
        <div className="flex flex-col items-center">
          {/* Only renders  ONE active project */}
          <div className="w-full">
            <ProjectCard project={filteredProjects[safeIndex]} />
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-6 mt-6">
            <button 
              onClick={prevProject}
              className="px-4 py-2 bg-indigo-950 text-emerald-400 dark:bg-emerald-600 dark:text-gray-950 font-bold rounded hover:opacity-80 transition"
            >
              ← Prev
            </button>
            <span className="font-medium">
              {safeIndex + 1} / {filteredProjects.length}
            </span>
            <button 
              onClick={nextProject}
              className="px-4 py-2 bg-indigo-950 text-emerald-400 dark:bg-emerald-600 dark:text-gray-950 font-bold rounded hover:opacity-80 transition"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}