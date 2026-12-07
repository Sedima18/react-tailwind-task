import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6"
      >

        <p className="text-blue-400 text-lg mb-4">
          Hello, I'm a Software Developer
        </p>

        <h2 className="text-5xl md:text-7xl font-bold mb-6">
          Building Digital
          <span className="text-blue-500"> Experiences</span>
        </h2>

        <p className="text-gray-400 max-w-xl text-lg mb-8">
          I enjoy building modern web applications,
          solving problems and learning new technologies.
        </p>

        <a
          href="#projects"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
        >
          View My Projects
        </a>

      </section>

       <About />
       <Skills />
       <Projects />
       <Contact/>

    </div>
  )
}

export default App
