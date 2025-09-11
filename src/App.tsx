import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skill";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-gray-950 shadow-md fixed top-0 w-full z-50">
        <h1 className="text-2xl font-bold text-teal-400">Alfred.dev</h1>
        <ul className="hidden md:flex gap-8 text-lg">
          <li className="hover:text-teal-400 cursor-pointer">Home</li>
          <li className="hover:text-teal-400 cursor-pointer">About</li>
          <li className="hover:text-teal-400 cursor-pointer">Skills</li>
          <li className="hover:text-teal-400 cursor-pointer">Projects</li>
          <li className="hover:text-teal-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Sections */}
      <Hero />
      <About />
      <Skill />
      <Projects />
      <Contact />

      <footer className="text-center py-6 bg-gray-950 text-gray-400">
        © 2025 Alfred Bisimwa. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
