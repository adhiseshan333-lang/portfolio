import React from 'react'
import { motion } from 'framer-motion'

const TechStack: React.FC = () => {
  const techCategories = [
    {
      category: 'Frontend',
      color: 'from-blue-500 to-cyan-500',
      technologies: [
        { name: 'HTML', level: 80, icon: '🌐' },
        { name: 'C', level: 65, icon: '©️' }
      ]
    },
    {
      category: 'Backend',
      color: 'from-green-500 to-emerald-500',
      technologies: [
        { name: 'Java', level: 65, icon: '☕' },
        { name: 'Python', level: 70, icon: '🐍' }
      ]
    },
    {
      category: 'Database & Tools',
      color: 'from-purple-500 to-pink-500',
      technologies: [
        { name: 'Oracle', level: 65, icon: '🗄️' },
        { name: 'Git', level: 65, icon: '📝' },
        { name: 'VS Code', level: 70, icon: '💻' }      
      ]
    }
  ]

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
    <section id="tech-stack" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tech Stack & Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Technologies and tools that I'm learning along journey and by doing projects.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              variants={itemVariants}
              className="card group"
            >
              <div className="mb-6">
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} text-white font-medium text-sm mb-4`}>
                  {category.category}
                </div>
              </div>

              <div className="space-y-4">
                {category.technologies.map((tech, techIndex) => (
                  <div key={tech.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{tech.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {tech.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {tech.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1.2, 
                          delay: categoryIndex * 0.2 + techIndex * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white text-center mb-8">
            Additional Skills & Interests
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Amazon Web services (AWS)',
              'Object-Oriented Programming', 
              'Web development',
              'Version Control (Git)',
              'Problem Solving',
              'Code Optimization',
              'Continuous Learning',
              'Editing'
            ].map((skill, index) => (
              <motion.span
                key={skill}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700 hover:bg-primary-50 dark:hover:bg-primary-900 hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-200 cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Learning Goals */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="card max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Currently Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I'm continuously expanding my skillset by exploring cloud technologies (AWS, Docker), 
              more on web/mobile app development (React Native), and     backend concepts. Always excited to 
              learn new technologies and apply them to real-world projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechStack