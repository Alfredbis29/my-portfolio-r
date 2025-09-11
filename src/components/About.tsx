import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 max-w-4xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-6 text-center"
      >
        About Me
      </motion.h2>
      <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed text-center">
        Hi, I’m Alfred — a passionate Frontend Developer with expertise in{" "}
        <span className="font-semibold">React, TypeScript,Ruby , Ruby on rails</span>.
        I love building beautiful, fast, and user-friendly applications that
        solve real-world problems. My focus is on creating modern UIs and
        delivering excellent user experiences.
      </p>
    </section>
  );
}
