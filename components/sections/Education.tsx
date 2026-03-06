'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export default function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Engineering',
      field: 'Computer Science Engineering (Honors: AIML)',
      school: 'Shri Ramdeo Baba College of Engineering and Management, Nagpur',
      year: '2021 - 2025',
      gpa: '9.77/10.0',
      details: [
        'Specialized in Artificial Intelligence and Machine Learning',
        'Strong foundation in Data Structures, Algorithms, Web Development',
      ],
    },
    {
      degree: 'Senior Secondary Education',
      field: '12th Standard',
      school: 'School of Scholars, Nagpur',
      year: '2021',
      gpa: '93.8%',
      details: [
        'Strong academic performance',
        'Foundation for engineering and tech pursuits',
      ],
    },
  ];

  return (
    <section id="education" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-4xl font-bold">Education</h2>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-xl border-l-4 border-indigo-600 dark:border-indigo-400"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-slate-700 dark:text-slate-300 font-semibold">
                    {edu.field}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{edu.school}</p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
                    {edu.year}
                  </p>
                  <p className="text-indigo-600 dark:text-indigo-400 font-bold">
                    GPA: {edu.gpa}
                  </p>
                </div>
              </div>

              <ul className="space-y-2">
                {edu.details.map((detail, idx) => (
                  <li key={idx} className="text-slate-600 dark:text-slate-400 flex gap-3">
                    <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
