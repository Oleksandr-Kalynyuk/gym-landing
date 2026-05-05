function App() {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5 bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-800">
        <span className="text-xl font-black uppercase tracking-widest">Iron<span className="text-red-500">Forge</span></span>
        <div className="hidden md:flex gap-10 text-sm uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-white transition">Programs</a>
          <a href="#" className="hover:text-white transition">About</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
        <button className="text-sm uppercase tracking-widest border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2 transition-all duration-300">
          Join Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <p className="text-zinc-400 uppercase tracking-widest text-sm mb-4">
          No excuses. No limits.
        </p>
        <h1 className="text-6xl md:text-8xl font-black uppercase leading-none mb-6">
          Forge Your <br />
          <span className="text-red-500">Body.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-md mb-10">
          Elite training programs designed for those who refuse to settle.
          Your transformation starts today.
        </p>
        <button className="bg-red-500 hover:bg-red-600 text-white font-bold uppercase tracking-widest px-10 py-4 transition-all duration-300">
          Start Training
        </button>
      </section>

      {/* Stats Section */}
      <section className="border-t border-zinc-800 py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <p className="text-5xl font-black text-red-500">12K+</p>
            <p className="text-zinc-400 uppercase tracking-widest text-sm mt-2">Members Trained</p>
          </div>
          <div>
            <p className="text-5xl font-black text-red-500">8+</p>
            <p className="text-zinc-400 uppercase tracking-widest text-sm mt-2">Years Experience</p>
          </div>
          <div>
            <p className="text-5xl font-black text-red-500">97%</p>
            <p className="text-zinc-400 uppercase tracking-widest text-sm mt-2">Success Rate</p>
          </div>
        </div>
      </section>

        {/* Programs Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-red-500 uppercase tracking-widest text-sm text-center mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-16">
            Choose Your <span className="text-red-500">Program</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Strength", desc: "Build raw power and muscle mass with our proven heavy lifting protocols.", tag: "Beginner Friendly" },
              { title: "Hybrid", desc: "The perfect balance of strength and cardio for a complete athletic body.", tag: "Most Popular" },
              { title: "Elite", desc: "Intense high-performance training for those who want to push every limit.", tag: "Advanced" },
            ].map((program, i) => (
              <div key={i} className="border border-zinc-800 p-8 hover:border-red-500 transition-all duration-300 group">
                <p className="text-red-500 text-xs uppercase tracking-widest mb-4">{program.tag}</p>
                <h3 className="text-2xl font-black uppercase mb-4 group-hover:text-red-500 transition">{program.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">{program.desc}</p>
                <button className="text-sm uppercase tracking-widest text-white border-b border-zinc-600 hover:border-red-500 hover:text-red-500 transition-all duration-300">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xl font-black uppercase tracking-widest">Iron<span className="text-red-500">Forge</span></span>
          <p className="text-zinc-600 text-sm">© 2025 IronForge. All rights reserved.</p>
          <div className="flex gap-6 text-sm uppercase tracking-widest text-zinc-400">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App