export default function About() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12 ">
      <div className="bg-white dark:bg-gray-900 border border-emerald-200 dark:border-indigo-900 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-indigo-400 dark:hover:border-emerald-500 transition-all duration-300 ">
        <h2 className="text-3xl font-bold mb-6 text-indigo-950 dark:text-emerald-400">
          About Me
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          I am currently a student learning Web Programming. I plan to constantly improve my skills and expanding my tech stack. 
          When I'm not coding, you can usually find me doomscrolling.
        </p>
        

        
        <h3 className="text-xl font-semibold mb-4 text-indigo-900 dark:text-emerald-300">My Skills</h3>
        <div className="flex flex-wrap gap-3 ">
          {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git", "Outsystems", "Doomscrolling"].map((skill) => (
            <span key={skill} className="bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-emerald-400 px-4 py-2 rounded-full text-sm font-medium border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-200 dark:hover:bg-indigo-900 hover:border-indigo-400 dark:hover:border-emerald-500 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
              {skill}
            </span>
          ))}
        </div>


      </div>
    </section>
  );
}