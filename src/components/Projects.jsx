import { useState, useMemo } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import SearchBar from './SearchBar'; 

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState(""); 

  const allTags = ["All", ...new Set(projects.flatMap((project) => project.tags))];

  //  filters based on the state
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

  return (
    <section className="max-w-4xl mx-auto p-10" id="projects">
      <h2 className="text-3xl font-bold mb-6 text-indigo-950 dark:text-emerald-400">My Projects</h2>

      {/* Render the SearchBar and pass the props */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Tag Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border-2 ${
              selectedTag === tag
                ? "bg-indigo-950 text-emerald-400 border-indigo-950 dark:bg-emerald-600 dark:text-gray-950 dark:border-emerald-600"
                : "bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-emerald-100 dark:hover:bg-gray-800"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6">
        {filteredProjects.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No projects found matching your search.</p>
        ) : (
          filteredProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))
        )}
      </div>
    </section>
  );
}