import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Globe, Users } from 'lucide-react'

const About: React.FC = () => {
  const interests = [
    {
      icon: <BookOpen size={24} />,
      title: 'Learning Programming',
      description: 'Exploring programming fundamentals and building my coding skills step by step.'
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Problem Solving',
      description: 'Developing logical thinking and finding creative solutions to challenges.'
    },
    {
      icon: <Globe size={24} />,
      title: 'Web Technologies',
      description: 'Creating responsive and interactive user experiences for the web.'
    },
    {
      icon: <Users size={24} />,
      title: 'Team Collaboration',
      description: 'Working effectively in teams using modern development workflows.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            I'm a passionate Computer Science student with a love for creating innovative solutions 
            through technology. Currently exploring various domains of software development.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                My Journey
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                I’m a UG student in Computer Science who has recently started learning programming and the fundamentals of software development. I’m building my foundation in areas like data structures, algorithms, and basic web development.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                I’m curious about technology and enjoy exploring how software works, especially in both frontend and backend development.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                As I continue my learning journey, I spend time practicing coding, trying out small projects, learning new tools and technologies, and collaborating with friends and fellow learners whenever possible.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">3</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">8.2</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Current CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">2</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Learning</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">3+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
              </div>
            </div>
          </motion.div>

          {/* Interests Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {interests.map((interest, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card group hover:scale-105 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="text-primary-600 dark:text-primary-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {interest.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {interest.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {interest.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Wanna catchup and get to know more about me?
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-3"
          >
            Let's Connect
          </button>
        </motion.div> */}
      </div>
    </section>
  )
}

export default About