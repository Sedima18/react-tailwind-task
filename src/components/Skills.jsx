
function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "SQL",
    "Azure DevOps",
    "Git & GitHub",
  ]

  return (
    <section id="skills" className="bg-slate-950 py-20 px-8 text-white">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-500 mb-4">
          My Technical Skills
        </h2>

        <p className="text-gray-400 mb-10">
          Technologies and tools I have worked with.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center hover:border-blue-500 hover:scale-105 transition"
            >
              <h3 className="font-semibold text-lg">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills
