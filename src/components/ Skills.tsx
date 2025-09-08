const skills = [
  "React", "TypeScript", "JavaScript", "TailwindCSS", "HTML", "CSS",
  "Node.js", "Git/GitHub", "REST APIs"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-100 dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4 px-6">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-white dark:bg-gray-700 rounded-lg shadow-md text-gray-800 dark:text-gray-200 hover:scale-105 transition-transform"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
