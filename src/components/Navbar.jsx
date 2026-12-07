
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 bg-slate-950 text-white">
      <h1 className="text-2xl font-bold text-blue-500">
        Sedima.dev
      </h1>

      <div className="flex gap-6">
        <a href="#home" className="hover:text-blue-400">Home</a>
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#skills" className="hover:text-blue-400">Skills</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar
