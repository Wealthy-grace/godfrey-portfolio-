import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code,
  GraduationCap,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

import graceWealth from '../img/grace-wealth.png.png';

const Portfolio: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const skills = {
    languages: ['Java', 'TypeScript', 'JavaScript', 'C#'],
    frontend: ['React', 'Redux', 'Vue', 'Angular', 'Tailwind CSS'],
    backend: ['Spring Boot', 'Node.js', 'Express', 'Microservices'],
    devops: ['Docker', 'Kubernetes', 'Azure cloud', 'CI/CD', 'ArgoCD', 'Terraform'],
    databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
    tools: ['Git', 'Jenkins', 'RabbitMQ', 'Keycloak', 'K6'],
  };

  const projects = [
    {
      title: 'Student Housing Application',
      tech: 'Java Spring Boot Microservices, React, TypeScript, Docker, Kubernetes, Azure',
      description:
        'Currently developing a comprehensive student housing platform using microservices architecture with MySQL, MongoDB, PostgreSQL, RabbitMQ, ArgoCD, Terraform, K6 performance testing, and Keycloak security.',
      status: 'In Progress',
      github: 'https://github.com/Wealthy-grace',
    },
    {
      title: 'AI-Powered Custom Chatbot',
      tech: 'Node.js, Langchain, Pinecone, Express, React, TypeScript',
      description:
        'Full-stack chatbot capable of reading and responding based on uploaded documents with semantic search integration.',
      github: 'https://github.com/godfrey-wealth/Fullstack-AI-Chatbot',
      link: 'https://github.com/godfrey-wealth/Fullstack-AI-Chatbot',
    },
    {
      title: 'E-Commerce Shopping Cart',
      tech: 'Java Spring Boot, React, TypeScript',
      description:
        'Complete shopping cart system with product browsing, cart management, and checkout functionality.',
      github: 'https://github.com/godfrey-wealth/E-Commerce-Project',
      link: 'https://github.com/godfrey-wealth/E-Commerce-Project',
    },
    {
      title: 'Modern Shopping Cart UI',
      tech: 'React, TypeScript',
      description:
        'Responsive, modern shopping cart interface with enhanced user experience.',
      github: 'https://github.com/godfrey-wealth/New-ShoppingCart',
      link: 'https://github.com/godfrey-wealth/New-ShoppingCart',
    },
  ];

  const experience = [
    {
      role: 'Frontend Developer Intern',
      company: 'Cape – Creative and Campaign Automation',
      location: 'Tilburg, Netherlands',
      period: 'Feb 2025 – July 2025',
      highlights: [
        'Developed dynamic, responsive social media ad previews for LinkedIn, Google Ads, and Reddit using React and TypeScript',
        'Implemented random content generator for Google Ads Performance-Max campaigns',
        'Built UI components for Google Demand Gen Campaigns with animated carousel ads',
        'Mentored junior developers through code reviews and pair programming',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-gray-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Godfrey<span className="text-orange-400">.</span>
              </h1>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all hover:text-purple-400 ${
                      activeSection === item ? 'text-purple-400' : 'text-gray-300'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/98 backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-purple-400 hover:bg-gray-800"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl shadow-purple-500/50">
              <img
                src={graceWealth}
                // src="https://media.licdn.com/dms/image/v2/D4E03AQFMNLo9mcfHqQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1719565698017?e=1739404800&v=beta&t=xQmGfcqyy7D0BqZ7x0K3lH8Z0dxQ6gXXn5LCxh4jcIM"
                alt="Godfrey Ogbeide"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            I'm{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Godfrey Ogbeide
            </span>
            ,<br />
            <span className="text-white">Fullstack Developer</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            ICT & Software Engineering student at Fontys University, specializing in fullstack development
            with React, TypeScript, and Java Spring Boot microservices.
          </p>

          <p className="text-lg text-purple-300 mb-8">
            Currently seeking a <span className="font-semibold text-orange-400">Graduation Internship</span> as a Software Engineer
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://www.linkedin.com/in/godfreyogbeide/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Connect with me
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/10 transition-all"
            >
              View Resume
            </button>
          </div>

          <div className="mt-12 flex gap-6 justify-center">
            <a
              href="https://github.com/Wealthy-grace"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              <Github size={28} />
            </a>
            <a
              href="https://github.com/godfrey-wealth"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/godfreyogbeide/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              <Linkedin size={28} />
            </a>
            <a href="mailto:godfreyogbeide10@gmail.com" className="hover:text-purple-400 transition-colors">
              <Mail size={28} />
            </a>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-purple-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 rounded-2xl backdrop-blur-lg border border-purple-500/20">
                <GraduationCap size={48} className="text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-lg">B.S.C in ICT & Software Engineering</p>
                    <p className="text-purple-300">Fontys University of Applied Sciences</p>
                    <p className="text-sm text-gray-400">Eindhoven, Netherlands • 2021 - Present</p>
                    <p className="text-orange-400 mt-2">4th Year - Advanced Semester (Complex Software)</p>
                  </div>
                  <div className="pt-4 border-t border-purple-500/20">
                    <p className="font-semibold">OND in Computer Studies</p>
                    <p className="text-purple-300">Obafemi Awolowo University</p>
                    <p className="text-sm text-gray-400">Nigeria • 2016 - 2018</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 rounded-2xl backdrop-blur-lg border border-purple-500/20">
                <Code size={48} className="text-pink-400 mb-4" />
                <h3 className="text-2xl font-bold mb-4">What I Do</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  I'm a motivated fullstack developer with hands-on experience in designing, developing, and deploying scalable web applications. I specialize in building modern applications using React,
                  TypeScript, and Java Spring Boot microservices.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Currently working on a complex Student Housing Application using cutting-edge technologies including Docker, Kubernetes, microservices architecture, and cloud deployment on Azure.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-purple-900/30 p-4 rounded-lg border border-purple-500/20">
                  <MapPin className="text-purple-400 mb-2" size={24} />
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="font-semibold">Vlijmen, NL</p>
                </div>
                <div className="bg-purple-900/30 p-4 rounded-lg border border-purple-500/20">
                  <Phone className="text-pink-400 mb-2" size={24} />
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="font-semibold">+31 651720295</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-6 rounded-xl backdrop-blur-lg border border-purple-500/20 hover:border-purple-500/50 transition-all"
              >
                <h3 className="text-xl font-bold mb-4 capitalize text-purple-300">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-purple-500/20 rounded-full text-sm border border-purple-500/30 hover:bg-purple-500/30 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-6 rounded-xl backdrop-blur-lg border border-purple-500/20 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold border border-orange-500/30">
                      {project.status}
                    </span>
                  )}
                </div>

                <p className="text-sm text-purple-300 mb-3 font-semibold">{project.tech}</p>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <Github size={20} />
                    <span className="text-sm">View Code</span>
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors"
                    >
                      <ExternalLink size={20} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Work Experience
          </h2>

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-8 rounded-xl backdrop-blur-lg border border-purple-500/20"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                    <p className="text-lg text-purple-300 font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <p className="text-orange-400 font-semibold">{exp.period}</p>
                    <p className="text-gray-400 text-sm">{exp.location}</p>
                  </div>
                </div>

                <ul className="space-y-3 mt-6">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex gap-3 text-gray-300">
                      <span className="text-purple-400 mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            I'm actively seeking a graduation internship as a Software Engineer. Feel free to reach out for opportunities, collaborations, or just to connect!
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href="mailto:godfreyogbeide10@gmail.com"
              className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 rounded-xl backdrop-blur-lg border border-purple-500/20 hover:border-purple-500/50 transition-all group"
            >
              <Mail size={40} className="mx-auto mb-4 text-purple-400 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-300">godfreyogbeide10@gmail.com</p>
            </a>

            <a
              href="tel:+31651720295"
              className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 rounded-xl backdrop-blur-lg border border-purple-500/20 hover:border-purple-500/50 transition-all group"
            >
              <Phone size={40} className="mx-auto mb-4 text-pink-400 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-300">+31 651720295</p>
            </a>
          </div>

          <div className="flex gap-6 justify-center mb-12">
            <a
              href="https://www.linkedin.com/in/godfreyogbeide/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-purple-500/20 rounded-full hover:bg-purple-500/30 transition-all hover:scale-110 border border-purple-500/30"
            >
              <Linkedin size={32} />
            </a>

            <a
              href="https://github.com/Wealthy-grace"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-purple-500/20 rounded-full hover:bg-purple-500/30 transition-all hover:scale-110 border border-purple-500/30"
            >
              <Github size={32} />
            </a>

            <a
              href="https://github.com/godfrey-wealth"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-purple-500/20 rounded-full hover:bg-purple-500/30 transition-all hover:scale-110 border border-purple-500/30"
            >
              <Github size={32} />
            </a>
          </div>

          <a
            href="https://www.linkedin.com/in/godfreyogbeide/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Godfrey Ogbeide. Built with React, TypeScript & Tailwind CSS</p>
          <p className="text-purple-400 mt-2">Available for Graduation Internship Opportunities</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
