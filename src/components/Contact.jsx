
function Contact() {
  return (
    <div>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-slate-950 py-20 px-8 text-white"
      >
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-blue-500 mb-6">
            Let's Connect
          </h2>

          <p className="text-gray-400 text-lg mb-8">
            Interested in working together or discussing a project?
            Feel free to get in touch.
          </p>

          <a
            href="mailto:sedimamohale18@gmail.com"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            Send Me an Email
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 Sedima. Built with React and Tailwind CSS.
        </p>
      </footer>

    </div>
  )
}

export default Contact
