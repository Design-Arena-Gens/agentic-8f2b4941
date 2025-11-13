'use client'

import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaCode, FaServer, FaMobile, FaReact, FaNode, FaPython } from 'react-icons/fa'
import { SiTypescript, SiTailwindcss, SiNextdotjs, SiMongodb, SiPostgresql, SiDocker } from 'react-icons/si'

export default function Home() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
      link: '#',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, team workspaces, and analytics.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      link: '#',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media metrics across multiple platforms with data visualization.',
      tech: ['Vue.js', 'Python', 'FastAPI', 'Chart.js'],
      link: '#',
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Mobile Fitness Tracker',
      description: 'Cross-platform mobile app for tracking workouts, nutrition, and fitness goals with AI recommendations.',
      tech: ['React Native', 'Firebase', 'TensorFlow', 'Redux'],
      link: '#',
      color: 'from-orange-500 to-red-500'
    },
  ]

  const skills = [
    { name: 'React', icon: FaReact, level: 95 },
    { name: 'TypeScript', icon: SiTypescript, level: 90 },
    { name: 'Next.js', icon: SiNextdotjs, level: 88 },
    { name: 'Node.js', icon: FaNode, level: 85 },
    { name: 'Tailwind CSS', icon: SiTailwindcss, level: 92 },
    { name: 'Python', icon: FaPython, level: 80 },
    { name: 'MongoDB', icon: SiMongodb, level: 82 },
    { name: 'PostgreSQL', icon: SiPostgresql, level: 85 },
    { name: 'Docker', icon: SiDocker, level: 78 },
  ]

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gradient">Dev Portfolio</h1>
            <div className="hidden md:flex gap-8">
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="animate-float mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-5xl">
              <FaCode />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-gradient">Alex Johnson</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Full-Stack Web Developer specializing in building exceptional digital experiences with modern technologies
          </p>
          <div className="flex gap-4 justify-center mb-8">
            <a href="#contact" className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all">
              Get In Touch
            </a>
            <a href="#projects" className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all">
              View Work
            </a>
          </div>
          <div className="flex gap-6 justify-center text-2xl">
            <a href="https://github.com" className="hover:text-primary transition-colors"><FaGithub /></a>
            <a href="https://linkedin.com" className="hover:text-primary transition-colors"><FaLinkedin /></a>
            <a href="https://twitter.com" className="hover:text-primary transition-colors"><FaTwitter /></a>
            <a href="mailto:alex@example.com" className="hover:text-primary transition-colors"><FaEnvelope /></a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">About Me</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4 text-primary flex justify-center">
                <FaCode />
              </div>
              <h3 className="text-xl font-bold mb-3">Frontend Development</h3>
              <p className="text-gray-600">
                Creating responsive, accessible, and performant user interfaces with modern frameworks and best practices.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4 text-secondary flex justify-center">
                <FaServer />
              </div>
              <h3 className="text-xl font-bold mb-3">Backend Development</h3>
              <p className="text-gray-600">
                Building scalable APIs, databases, and server-side applications with security and performance in mind.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4 text-green-600 flex justify-center">
                <FaMobile />
              </div>
              <h3 className="text-xl font-bold mb-3">Mobile Development</h3>
              <p className="text-gray-600">
                Developing cross-platform mobile applications with native-like performance and user experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-6xl`}>
                  <FaCode />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="text-primary font-semibold hover:underline">
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Skills & Technologies</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4 mb-3">
                    <Icon className="text-3xl text-primary" />
                    <span className="font-semibold text-lg">{skill.name}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-600 mb-8">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:alex@example.com" className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2">
              <FaEnvelope /> Send Email
            </a>
            <a href="https://linkedin.com" className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-white transition-all inline-flex items-center justify-center gap-2">
              <FaLinkedin /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="mb-4">© 2024 Alex Johnson. All rights reserved.</p>
          <div className="flex gap-6 justify-center text-xl">
            <a href="https://github.com" className="hover:text-primary transition-colors"><FaGithub /></a>
            <a href="https://linkedin.com" className="hover:text-primary transition-colors"><FaLinkedin /></a>
            <a href="https://twitter.com" className="hover:text-primary transition-colors"><FaTwitter /></a>
            <a href="mailto:alex@example.com" className="hover:text-primary transition-colors"><FaEnvelope /></a>
          </div>
        </div>
      </footer>
    </main>
  )
}
