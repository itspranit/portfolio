'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: '3-Star Coder on CodeChef',
      issuer: 'CodeChef',
      year: '2024',
    },
    {
      title: 'Machine Learning with Python',
      issuer: 'IBM (Coursera)',
      year: '2023',
    },
    {
      title: 'Microsoft Azure Fundamentals',
      issuer: 'Microsoft',
      year: '2023',
    },
    {
      title: 'Programming in Python & C',
      issuer: 'NPTEL',
      year: '2023',
    },
    {
      title: 'Software Conceptual Design',
      issuer: 'NPTEL',
      year: '2023',
    },
    {
      title: 'Agile Project Management',
      issuer: 'Google / Coursera',
      year: '2023',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="certifications" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-4xl font-bold">Certifications & Achievements</h2>
        </div>

        {/* Certifications Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <Award className="w-8 h-8 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-indigo-100 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                  {cert.year}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {cert.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
