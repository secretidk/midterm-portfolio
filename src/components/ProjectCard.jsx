export default function ProjectCard({ project }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-900 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      
      <div className="flex flex-col md:flex-row gap-6 p-6">
        
        {/* Image */}
        <div className="w-full md:w-1/3 shrink-0">
          <img 
            src={project.image || "https://placehold.co/600x400/1e1b4b/34d399?text=Project+Image"} 
            alt={project.title} 
            className="w-full h-48 md:h-full object-cover rounded-lg border border-indigo-100 dark:border-indigo-800"
          />
        </div>

        <div className="flex flex-col justify-between flex-grow">
          <div>
            <h3 className="text-2xl font-bold text-indigo-900 dark:text-emerald-300 mb-3">
              {project.title}
            </h3>
            
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="inline-block bg-emerald-100 text-emerald-800 dark:bg-indigo-950 dark:text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-md border border-emerald-300 dark:border-indigo-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.repoLink && (
            <div className="mt-5">
              <a
                href={project.repoLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-indigo-600 dark:text-emerald-500 hover:text-purple-600 dark:hover:text-emerald-300 font-medium hover:underline transition-colors"
              >
                View Repository →
              </a>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}