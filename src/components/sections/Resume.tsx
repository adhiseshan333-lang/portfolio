import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Download, Book } from 'lucide-react'

const Resume: React.FC = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'KPR College of Arts and Science and Research',
      location: 'Coimbatore, Tamil Nadu, India',
      period: '2025 - Present',
      gpa: '6.9',
      relevant: [
        'C',
        'Java',
        'Internet Basics',
        'Digital Fundamentals and Computer Architecture'
        ]
    }
  ]

  // Projects and certifications data commented out since sections are not displayed
  // const projects = [
  //   {
  //     name: 'Portfolio Website',
  //     description: 'A responsive portfolio website built with React, TypeScript, and Tailwind CSS featuring dark mode, animations, and modern design.',
  //     technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  //     period: '2024',
  //     github: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME}/portfolio`,
  //     demo: 'https://yourportfolio.com'
  //   },
  //   {
  //     name: 'Task Management App',
  //     description: 'A full-stack web application for task management with user authentication, CRUD operations, and real-time updates.',
  //     technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
  //     period: '2024',
  //     github: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME}/task-app`
  //   },
  //   {
  //     name: 'Weather Dashboard',
  //     description: 'A weather application that displays current weather and forecasts using external APIs with a clean, intuitive interface.',
  //     technologies: ['JavaScript', 'HTML/CSS', 'Weather API'],
  //     period: '2023',
  //     github: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME}/weather-app`
  //   }
  // ]

  // const certifications = [
  //   {
  //     name: 'Responsive Web Design',
  //     issuer: 'freeCodeCamp',
  //     date: '2023',
  //     link: 'https://freecodecamp.org'
  //   },
  //   {
  //     name: 'JavaScript Algorithms and Data Structures',
  //     issuer: 'freeCodeCamp',
  //     date: '2023',
  //     link: 'https://freecodecamp.org'
  //   }
  // ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="resume" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Resume & Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            My academic background, projects, and certifications that showcase my journey in computer science.
          </p>
          
          <a
            href="/resume.pdf" // You'll need to add your resume file to the public folder
            download
            className="btn-primary px-6 py-3 inline-flex items-center gap-2"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        {/* Education */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 flex items-center gap-2"
          >
            <Book size={24} className="text-primary-600 dark:text-primary-400" />
            Education
          </motion.h3>
          
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card mb-6"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {edu.degree}
                  </h4>
                  <div className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {edu.school}
                  </div>
                  <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      {edu.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      {edu.location}
                    </div>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                    GPA: {edu.gpa}
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                  Relevant Coursework:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {edu.relevant.map((course, courseIndex) => (
                    <span
                      key={courseIndex}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Projects
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 flex items-center gap-2"
          >
            <ExternalLink size={24} className="text-primary-600 dark:text-primary-400" />
            Projects
          </motion.h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card group hover:scale-105 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.name}
                  </h4>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {project.period}
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}

        {/* Certifications
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 flex items-center gap-2"
          >
            <Award size={24} className="text-primary-600 dark:text-primary-400" />
            Certifications
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card group hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
                      {cert.name}
                    </h4>
                    <div className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {cert.issuer}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {cert.date}
                    </div>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}

export default Resume