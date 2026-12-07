
function Projects() {
  const projects = [
    {
      title: "Dynamic Podcast App",
      description:
        "A React application where users can explore podcasts, search, filter, play episodes and save their favourite podcasts.",
      technologies: ["React", "JavaScript", "CSS"],
      link: "https://sedmoh-24033-pto-2503-group-a-mohal-mu.vercel.app/",
    },
    {
      title: "Task Manager",
      description:
        "A task management application designed to organise tasks, track priorities and manage progress.",
      technologies: ["JavaScript", "HTML", "CSS"],
      link: "#",
    },
    {
      title: "Developer Portfolio",
      description:
        "A personal portfolio showcasing my development skills, projects and technical experience.",
      technologies: ["React", "Tailwind CSS"],
      link: "#",
    },
  ]

  return (
    <section
      id="projects"
      className="bg-slate-900 py-20 px-8 text-white"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-500 mb-4">
          My Projects
        </h2>

        <p className="text-gray-400 mb-10">
          Here are some projects I have worked on.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-950 border border-slate-800 p-7 rounded-xl hover:border-blue-500 transition"
            >

              <h3 className="text-xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((technology, i) => (
                  <span
                    key={i}
                    className="bg-blue-950 text-blue-300 px-3 py-1 rounded-full text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                View Project →
              </a>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
