import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "RoadRunner",
    description: "Truck transportation platform with smart booking and driver support features.",
    tech: ["React", "Node.js", "MongoDB", "YOLO"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },
  {
    title: "Krishi",
    description: "Voice-based job portal for laborers with AI-powered profile generation.",
    tech: ["React", "Whisper", "Ollama", "Node.js"],
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  },
  {
    title: "Custom OS",
    description: "Bootloader and operating system built from scratch using x86 Assembly.",
    tech: ["Assembly", "QEMU", "NASM"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
];


export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
