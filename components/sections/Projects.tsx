'use client';

import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'CivicCompass - AI Document Analysis',
      description: 'Developed an AI-powered tool to simplify complex legal and banking forms for non-technical users using Large Language Models. Automated text summarization workflows via n8n, increasing accessibility for regional language speakers.',
      tech: ['LLMs', 'n8n', 'Python', 'AI'],
      link: '#',
      github: '#',
    },
    {
      title: 'Digital Book Library App',
      description: 'Built an Android app for real-time book inventory tracking using React Native. Integrated backend services to synchronize user borrowing history and live book availability.',
      tech: ['React Native', 'Full Stack', 'Android', 'Node.js'],
      link: '#',
      github: '#',
    },
    {
      title: 'Drone Vision Simulation',
      description: 'Engineered a 3-engine diagnostic pipeline integrating MediaPipe, custom LSTM, and CNN via TensorFlow Lite with Late Fusion algorithm achieving 92% overall accuracy.',
      tech: ['Python', 'OpenCV', 'TensorFlow', 'Machine Learning'],
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Web App',
      description: 'Built a responsive platform with real-time feeds and secure authentication using Node.js and MongoDB. Managed scalable user data and dynamic content storage.',
      tech: ['MEAN Stack', 'MongoDB', 'Express', 'Node.js'],
      link: '#',
      github: '#',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="section-container bg-slate-50 dark:bg-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-4xl font-bold">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group glass-effect rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Placeholder Image */}
              <div className="w-full h-48 bg-gradient-to-br from-indigo-300 to-indigo-600 dark:from-indigo-900 dark:to-indigo-700 flex items-center justify-center overflow-hidden relative">
                <motion.div
                  className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <Briefcase className="w-8 h-8 text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">View</span>
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex-1"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
