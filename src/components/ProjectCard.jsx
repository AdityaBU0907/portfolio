export default function ProjectCard({ title, description, tech, image }) {
  return (
    <div className="bg-blue-900 p-6 rounded-xl shadow hover:scale-105 transition-transform hover:shadow-green-500/40">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-lg mb-4"
      />

      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-400 mb-4">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tech.map((t, index) => (
          <span
            key={index}
            className="text-sm bg-gray-700 px-2 py-1 rounded"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
