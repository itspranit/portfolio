'use client';

import { motion } from 'framer-motion';
import { User } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <User className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-4xl font-bold">About Me</h2>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I'm a Computer Science student at Shri Ramdeo Baba College of Engineering and Management with a strong passion for building scalable applications and exploring artificial intelligence. With a CGPA of 9.77/10.0, I combine academic rigor with hands-on experience in full-stack development and machine learning.
            </p>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              My journey has been driven by curiosity and a passion for solving complex problems through technology. Whether it's building responsive web applications or training machine learning models, I'm committed to writing clean, maintainable code and continuously learning new technologies.
            </p>

            <div className="space-y-3 pt-6">
              <p className="text-slate-700 dark:text-slate-200 font-semibold">
                💡 What I'm interested in:
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li>✓ Full-stack web development</li>
                <li>✓ UI/UX design principles</li>
                <li>✓ Scalable architecture</li>
                <li>✓ Cloud technologies</li>
              </ul>
            </div>
          </motion.div>

          {/* Right: Highlight Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl space-y-6"
          >
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">CGPA</p>
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">9.77/10</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Projects</p>
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">8+</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Certifications</p>
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">6+</p>
              </div>
            </div>
            
            <a
              href="#contact"
              className="inline-block mt-6 px-6 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
            >
              Let's Work Together
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
