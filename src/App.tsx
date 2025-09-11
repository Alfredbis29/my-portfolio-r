import "./App.css";
import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skill";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";



function App() {
  return (
    <div className="App">
      <ThemeToggle />
      <Hero />
      <About />
      <Skill />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
