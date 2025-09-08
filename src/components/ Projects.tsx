import { motion } from "framer-motion";

const projects = [
  {
    title: "Cab4NGO",
    description: "Taxi service app with options for airport pickup, daily rental, and logistics support.",
    tech: "React, TypeScript, Tailwind",
    link: "#"
  },
  {
    title: "Digital Services Marketplace",
    description: "Platform for freelancers to sell design, writing, and coding services securely with escrow payments.",
    tech: "Next.js, NestJS, Prisma",
    link: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-700"
          >
            <h3 className="text-2xl font-semibold mb-2">{proj.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">{proj.description}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              <strong>Tech:</strong> {proj.tech}
            </p>
            <a
              href={proj.link}
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
