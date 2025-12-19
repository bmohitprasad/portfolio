import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Menu, X, Code, Database, Server, Wrench, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: any) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    languages: ['JavaScript', 'Java', 'Python', 'C/C++', 'SQL'],
    backend: ['Node.js', 'Express', 'Prisma ORM', 'REST API', 'GraphQL', 'gRPC', 'WebSockets', 'Serverless'],
    frontend: ['React.js', 'Next.js', 'Context API', 'Tailwind CSS'],
    databases: ['PostgreSQL', 'MongoDB'],
    devops: ['Docker', 'Kubernetes', 'CI/CD', 'Prometheus', 'Grafana', 'NewRelic'],
    tools: ['Jupyter Notebook', 'Git', 'VS Code', 'Postman', 'Figma']
  };

  const projects = [
    {
      title: 'CodeArena',
      period: 'Feb - May 2025',
      github: 'https://github.com/bmohitprasad/CodeArena',
      live: 'https://code-arena-rho.vercel.app/student/home',
      description: 'Production-grade full-stack coding platform supporting teacher-student workflows, class-based assignments, and competitive programming submissions.',
      highlights: [
        'Architected Node.js + Express backend with modular REST APIs for authentication, class management, and submission evaluation',
        'Designed role-based React frontend with separate Teacher and Student dashboards',
        'Implemented secure Docker-based code execution engine supporting C, C++, Java, and Python',
        'Built deterministic judging pipeline with test-case parsing and output normalization',
        'Managed data using PostgreSQL with Prisma ORM'
      ],
      tech: ['Node.js', 'Express', 'React', 'Docker', 'PostgreSQL', 'Prisma']
    },
    {
      title: 'MindScribe',
      period: 'Aug - Nov 2024',
      github: 'https://github.com/bmohitprasad/MindScribe',
      live: 'https://mindscribe-bmohitp.vercel.app/home',
      description: 'Content publishing platform enabling users to write, edit, autosave, and publish articles with rich-text editing.',
      highlights: [
        'Implemented JWT-based authentication and authorization with protected routes',
        'Designed scalable backend using Node.js, Express, and Hono',
        'Modeled structured content storage using PostgreSQL for efficient querying',
        'Built responsive React.js + Tailwind CSS frontend',
        'Deployed on serverless architecture using Cloudflare Workers'
      ],
      tech: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Cloudflare Workers', 'Tailwind CSS']
    },
    {
      title: 'Machine Learning Projects',
      period: '2024',
      github: 'https://github.com/bmohitprasad/Machine-Learning',
      description: 'Comprehensive ML projects implementing Classification, Regression, and Clustering algorithms from scratch using only Pandas, NumPy, and Matplotlib.',
      highlights: [
        'Classification: Bank Marketing prediction using Logistic Regression, Decision Tree, Random Forest, Naive Bayes',
        'Regression: Tesla Stock Price prediction using Linear Regression, KNN, Ridge Regression',
        'Clustering: Mall Customer Segmentation using K-Means and Hierarchical Clustering',
        'All models trained without sklearn, implementing algorithms from scratch',
        'Evaluated using industry-standard metrics (Accuracy, F1-score, MAE, MSE, R²-score)'
      ],
      tech: ['Python', 'Jupyter', 'Pandas', 'NumPy', 'Matplotlib']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-emerald-400">BMP</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`hover:text-emerald-400 transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-emerald-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-emerald-500/20">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-4 py-3 hover:bg-slate-700 text-gray-300"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            B. Mohit Prasad
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full-Stack Developer & Computer Science Student
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Passionate about building scalable web applications, exploring machine learning, and solving complex problems through code.
          </p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="https://github.com/bmohitprasad" target="_blank" rel="noopener noreferrer" 
               className="hover:text-emerald-400 transition-colors">
              <Github size={28} />
            </a>
            <a href="https://linkedin.com/in/bmohitprasad" target="_blank" rel="noopener noreferrer"
               className="hover:text-emerald-400 transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="mailto:bmohitprasad@gmail.com" className="hover:text-emerald-400 transition-colors">
              <Mail size={28} />
            </a>
            <a href="tel:+918112115636" className="hover:text-emerald-400 transition-colors">
              <Phone size={28} />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('projects')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2"
          >
            View My Work <ChevronDown size={20} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center text-emerald-400">About Me</h2>
          <div className="bg-slate-800/50 rounded-lg p-8 border border-emerald-500/20">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I'm a Computer Science Engineering student at Indira Gandhi Institute of Technology, Sarang, with a strong passion for full-stack development and machine learning. Currently maintaining a CGPA of 8.97, I focus on building production-grade applications that solve real-world problems.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My experience spans from developing complex coding platforms with Docker-based execution engines to implementing machine learning algorithms from scratch. I'm particularly interested in scalable backend architectures, containerization, and computer vision applications.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-emerald-400">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-800/50 rounded-lg p-6 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  {category === 'languages' && <Code className="text-emerald-400" size={24} />}
                  {category === 'backend' && <Server className="text-emerald-400" size={24} />}
                  {category === 'databases' && <Database className="text-emerald-400" size={24} />}
                  {(category === 'frontend' || category === 'devops' || category === 'tools') && <Wrench className="text-emerald-400" size={24} />}
                  <h3 className="text-xl font-semibold text-emerald-400 capitalize">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="bg-slate-700 px-3 py-1 rounded-full text-sm text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-emerald-400">Experience</h2>
          <div className="bg-slate-800/50 rounded-lg p-8 border border-emerald-500/20">
            <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Summer Intern</h3>
                <p className="text-emerald-400">National Institute of Technology Rourkela</p>
                <p className="text-gray-400">Computer Science & Engineering</p>
              </div>
              <div className="text-right">
                <p className="text-gray-300 font-semibold">May 2025 - July 2025</p>
                <p className="text-gray-400">Rourkela, Odisha</p>
              </div>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span>Completed Summer Internship focusing on Multi-Object Tracking in Computer Vision</span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span>Developed real-time multi-object tracking system using YOLOv8 for object detection and DeepSORT for tracking on RTSP video streams</span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span>Implemented smoothing of object movement trajectories and visualized tracking trails, achieving efficient tracking of vehicles</span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span>Applied concepts of digital image processing, computer vision, and object detection/tracking algorithms</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a href="https://github.com/bmohitprasad/ObjectTracker-ProjectWork-nitr" target="_blank" rel="noopener noreferrer"
                 className="text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
                <Github size={20} /> View Code
              </a>
              <a href="https://drive.google.com/file/d/1YW66Nk_snTOCdUS_tLbe8sEZqiRJxoG7/view?usp=sharing" target="_blank" rel="noopener noreferrer"
                 className="text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
                <ExternalLink size={20} /> View Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-emerald-400">Projects</h2>
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                  </div>
                  <p className="text-gray-400 font-semibold">{project.period}</p>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2 text-gray-300">
                      <span className="text-emerald-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm border border-emerald-500/30">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                     className="text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
                    <Github size={20} /> View Code
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                       className="text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
                      <ExternalLink size={20} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-emerald-400">Education</h2>
          <div className="space-y-6">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-emerald-500/20">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">B.Tech in Computer Science Engineering</h3>
                  <p className="text-emerald-400">Indira Gandhi Institute of Technology, Sarang</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-300 font-semibold">Expected 2026</p>
                  <p className="text-emerald-400 font-bold">CGPA: 8.97 (6th Sem)</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-6 border border-emerald-500/20">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">12th Grade, CBSE</h3>
                  <p className="text-gray-400">Kendriya Vidyalaya Military Station Gopalpur, Berhampur</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-300 font-semibold">2021</p>
                  <p className="text-emerald-400 font-bold">Percentage: 82%</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-6 border border-emerald-500/20">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">10th Grade, ICSE</h3>
                  <p className="text-gray-400">De Paul School, Berhampur</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-300 font-semibold">2019</p>
                  <p className="text-emerald-400 font-bold">Percentage: 90%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-white">Certificates</h3>
            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-lg p-4 border border-emerald-500/20">
                <p className="text-gray-300">Cohort 2.0 100xdevs by Harkirat Singh</p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-emerald-500/20">
                <p className="text-gray-300">Web Development Bootcamp by Dr. Angela Yu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-emerald-400">Get In Touch</h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:bmohitprasad@gmail.com" 
               className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
              <Mail size={20} /> Email Me
            </a>
            <a href="https://linkedin.com/in/bmohitprasad" target="_blank" rel="noopener noreferrer"
               className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
              <Linkedin size={20} /> Connect on LinkedIn
            </a>
            <a href="https://github.com/bmohitprasad" target="_blank" rel="noopener noreferrer"
               className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
              <Github size={20} /> View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-emerald-500/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="mb-2">© 2025 B. Mohit Prasad. All rights reserved.</p>
          <p className="text-sm">Berhampur, Odisha | +91 81121 15636</p>
        </div>
      </footer>
    </div>
  );
}