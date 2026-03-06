'use client';

import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    {
      label: 'GitHub',
      icon: Github,
      href: 'https://github.com/itspranit',
    },
    {
      label: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/pranit-rathkanthiwar/',
    },
    {
      label: 'Email',
      icon: Mail,
      href: 'mailto:pranitrathkanthiwar123@gmail.com',
    },
  ];

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Branding */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-2">Pranit Rathkanthiwar</h3>
            <p className="text-slate-600 dark:text-slate-400">Full Stack Developer</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transform hover:scale-110 transition-all duration-200"
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-right">
            © 2025 Pranit Rathkanthiwar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
