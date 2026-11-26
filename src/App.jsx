
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import Solutions from "./sections/Solutions";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />

      <Hero />
      <Solutions />
      <About />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}

export default App;
