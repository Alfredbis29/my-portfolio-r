const projects = [
  {
    title: "Cab4NGO",
    description: "Taxi service app with options for airport pickup, daily rental, and logistics support.",
    tech: "React, TypeScript, Tailwind",
    link: "#",
  },
  {
    title: "Digital Services Marketplace",
    description: "Platform for freelancers to sell services securely with escrow payments.",
    tech: "Next.js, NestJS, Prisma",
    link: "#",
  },
];

const Projects = () => {
  return (
    <section className="px-10 py-20 bg-gray-800">
      <h3 className="text-3xl font-bold mb-10 text-teal-400 text-center">Projects</h3>
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((p, i) => (
          <div key={i} className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <h4 className="text-2xl font-bold text-teal-400 mb-2">{p.title}</h4>
            <p className="text-gray-300 mb-4">{p.description}</p>
            <p className="text-sm text-gray-400 mb-4">Tech: {p.tech}</p>
            <a href={p.link} className="text-teal-400 hover:underline font-semibold">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
