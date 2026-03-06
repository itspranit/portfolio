'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming',
      skills: ['Python', 'JavaScript', 'Java', 'C', 'TypeScript'],
    },
    {
      category: 'Frontend',
      skills: ['React', 'React Native', 'Tailwind CSS', 'Next.js'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL'],
    },
    {
      category: 'Machine Learning',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Computer Vision', 'OpenCV'],
    },
    {
      category: 'Tools & Platform',
      skills: ['Git', 'GitHub', 'Azure', 'n8n', 'Android Development'],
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
    <section id="skills" className="section-container bg-slate-50 dark:bg-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-4xl font-bold">Skills & Languages</h2>
        </div>

        {/* Skills Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.category}
              variants={itemVariants}
              className="glass-effect p-6 rounded-xl"
            >
              <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
