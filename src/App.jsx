import React from 'react'

function App() {
  return (
    <div className='bg-gradient-to-r from-purple-700 via-blue-800 to-pink-800' id='bg'>

      {/* Navbar */}
      <section className='flex justify-end bg-black gap-10 p-2 sticky top-0'>
        <a href="#home" className='transition duration-200 hover:scale-125 font-bold text-white'>Home</a>
        <a href="#about" className='transition duration-200 hover:scale-125 font-bold text-white'>About</a>
        <a href="#projects" className='transition duration-200 hover:scale-125 font-bold text-white'>Projects</a>
        <a href="#contact" className='transition duration-200 hover:scale-125 font-bold text-white'>Contact</a>
      </section>

      {/* Home Section */}
      <section id='home' className='h-screen flex flex-col justify-center items-center'>
        <h1 className='font-extrabold text-6xl bg-gradient-to-r from-cyan-500 via-white to-purple-500 bg-clip-text text-transparent'>
          Ananada Gunasekaran R
        </h1>
        <h2 className='text-4xl font-black mt-5 animate-bounce'>Frontend Developer</h2>
      </section>

      {/* About Section */}
      <section id='about' className='h-[70vh] flex flex-col justify-center items-center'>
        <h2 className='text-center font-bold text-3xl mb-4'>About</h2>
        <p className='w-[700px] text-justify text-xl'>
          Hi, I'm Anand, a passionate Frontend Developer from Chennai.
          I create clean, responsive, and modern web interfaces using JavaScript, React, and Tailwind CSS.
          I also know Python and I'm currently learning SQL to strengthen my backend skills.
          I enjoy learning new technologies and building real-world projects.
          I'm hardworking, self-motivated, and always improving my coding skills.
        </p>
      </section>

      {/* Projects Section */}
      <section id='projects' className='flex flex-col h-[50vh] justify-center items-center gap-5'>
        <h1 className='font-bold text-3xl mb-5'>Projects</h1>

        <div className='border-2 bg-black text-white p-2 rounded-xl w-40 h-20 flex flex-col justify-center items-center hover:scale-110 transition duration-200'>
          <h2>To do List</h2>
          <a href="https://github.com/anandanand142000-a11y/projects/tree/main/project0.5" target='_blank'>view</a>
        </div>

        <div className='border-2 bg-black text-white p-2 rounded-xl w-40 h-20 flex flex-col justify-center items-center hover:scale-110 transition duration-200'>
          <h2>Calculator</h2>
          <a href="https://github.com/anandanand142000-a11y/projects/tree/main/project0.4" target='_blank'>view</a>
        </div>

        <div className='border-2 bg-black text-white p-2 rounded-xl w-40 h-20 flex flex-col justify-center items-center hover:scale-110 transition duration-200'>
          <h2>Portfolio</h2>
          <a href="https://github.com/anandanand142000-a11y/projects/tree/main/project0.2" target='_blank'>view</a>
        </div>
      </section>

      {/* Contact Section */}
      <section id='contact' className='h-[50vh] flex flex-col justify-center items-center'>
        <h2 className='font-bold text-3xl mb-5'>Contact</h2>
        <p><a href="mailto:anandanand142000@gmail.com" className='text-xl' target='_blank'>Email</a></p>
        <p><a href="https://github.com/anandanand142000-a11y" className='text-xl' target='_blank'>GitHub</a></p>
        <p><a href="https://www.linkedin.com/in/ananda333/" className='text-xl' target='_blank'>LinkedIn</a></p>
        <p className='text-xl font-bold'>Phone : 6369275059</p>
      </section>

      {/* Footer */}
      <footer>
        <h1 className='bg-black text-2xl font-bold text-white text-center'>@2025 Anand</h1>
      </footer>

    </div>
  )
}

export default App
