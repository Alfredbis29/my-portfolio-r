import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiRuby, SiNextdotjs, SiPrisma } from "react-icons/si";

export default function Skill() {
  return (
    <section className="py-10 text-center">
      <h2 className="text-3xl font-bold mb-6">My Skills</h2>
      <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto">
        <div className="flex flex-col items-center">
          <FaReact size={40} className="text-blue-500" />
          <span>React</span>
        </div>
        <div className="flex flex-col items-center">
          <SiTypescript size={40} className="text-blue-600" />
          <span>TypeScript</span>
        </div>
        <div className="flex flex-col items-center">
          <SiTailwindcss size={40} className="text-cyan-400" />
          <span>Tailwind</span>
        </div>
        <div className="flex flex-col items-center">
          <FaNodeJs size={40} className="text-green-600" />
          <span>Node.js</span>
        </div>
        <div className="flex flex-col items-center">
          <SiRuby size={40} className="text-red-500" />
          <span>Ruby</span>
        </div>
        <div className="flex flex-col items-center">
          <SiNextdotjs size={40} />
          <span>Next.js</span>
        </div>
        <div className="flex flex-col items-center">
          <SiPrisma size={40} className="text-teal-500" />
          <span>Prisma</span>
        </div>
        <div className="flex flex-col items-center">
          <FaGithub size={40} />
          <span>GitHub</span>
        </div>
      </div>
    </section>
  );
}
