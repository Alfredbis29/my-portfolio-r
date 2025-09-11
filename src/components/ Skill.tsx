import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiRuby, SiNextdotjs, SiPrisma } from "react-icons/si";

const skills = [
  { icon: <FaReact />, title: "React" },
  { icon: <SiTypescript />, title: "TypeScript" },
  { icon: <SiTailwindcss />, title: "Tailwind CSS" },
  { icon: <FaNodeJs />, title: "Node.js" },
  { icon: <FaGithub />, title: "Git/GitHub" },
  { icon: <SiRuby />, title: "Ruby on Rails" },
  { icon: <SiNextdotjs />, title: "Next.js" },
  { icon: <SiPrisma />, title: "Prisma" },
];

const Skill = () => {
  return (
    <section className="px-10 py-20 text-center">
      <h3 className="text-3xl font-bold mb-10 text-teal-400">Skills</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {skills.map((s, i) => (
          <div
            key={i}
            className="flex flex-col items-center bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <div className="text-4xl text-teal-400 mb-2">{s.icon}</div>
            <p className="font-semibold">{s.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;
