export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-xl w-full text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>

        <p className="text-gray-400 mb-8">
          Want to collaborate, hire me, or just say hi? My inbox is always open 🙂
        </p>

        <a
          href="mailto:adityabu0907@bennett.edu.in"
          className="inline-block bg-blue-500 hover:bg-blue-600 transition px-8 py-3 rounded-lg font-semibold"
        >
          Send Email
        </a>
      </div>
    </section>
  );
}
