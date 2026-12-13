import {projects} from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold mb-6">My Projects</h2>

      {/* The .map() loop */}
      <div>
        {projects.map((proj) => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </section>
  );
}