import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <div className="min-h-screen text-white bg-[#0a0a0f] relative overflow-hidden">
      
      {/* Animated background blobs */}
      <div className="blob bg-blue-500 top-[-150px] left-[-150px]"></div>
      <div className="blob bg-green-500 bottom-[-150px] right-[-150px] animation-delay-2000"></div>
      <div className="blob bg-purple-500 top-[30%] right-[-200px] animation-delay-4000"></div>

      {/* Navbar should be first for fixed positioning */}
      <Navbar />

      {/* Page sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

    </div>
  );
}

export default App;
