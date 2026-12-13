export default function ProjectCard({ project }) {
    return (
        <div className="bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-900 p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            
            <h3 className="text-2xl font-bold text-indigo-900 dark:text-emerald-300 mb-3">
                {project.title}
            </h3>
            
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
                {project.tags.map((tag, index) => (
                    /* Green in light mode, Purple in dark mode */
                    <span 
                        key={index} 
                        className="inline-block bg-emerald-100 text-emerald-800 dark:bg-indigo-950 dark:text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-md border border-emerald-300 dark:border-indigo-700"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            {/* Conditional Rendering */}
            {project.repoLink && (
                <a
                    href={project.repoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-5 text-indigo-600 dark:text-emerald-500 hover:text-purple-600 dark:hover:text-emerald-300 font-medium hover:underline transition-colors"
                >
                    View Repository
                </a>
            )}

        </div>
    );
}