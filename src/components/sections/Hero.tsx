import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Download, ExternalLink, Code, Database, Globe, Cpu, Terminal, Zap } from 'lucide-react'

const Hero: React.FC = () => {

  const scrollToNext = () => {
    const aboutSection = document.querySelector('#about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Floating tech icons
  const techIcons = [
    { Icon: Code, delay: 0, x: 10, y: 20 },
    { Icon: Database, delay: 0.5, x: 80, y: 10 },
    { Icon: Globe, delay: 1, x: 15, y: 70 },
    { Icon: Cpu, delay: 1.5, x: 85, y: 60 },
    { Icon: Terminal, delay: 2, x: 25, y: 45 },
    { Icon: Zap, delay: 0.7, x: 70, y: 35 },
  ]

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800" />
      
      {/* Animated Tech Icons Background */}
      <div className="absolute inset-0 overflow-hidden">
        {techIcons.map((tech, index) => (
          <motion.div
            key={index}
            className="absolute text-primary-800 opacity-30"
            style={{
              left: `${tech.x}%`,
              top: `${tech.y}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.2, 0.5, 0.2],
              scale: [0.8, 1.3, 0.8],
              x: [0, Math.sin(index) * 20, 0],
              y: [0, Math.cos(index) * 15, 0],
              rotate: [0, 360, 0],
            }}
            whileHover={{ 
              scale: 1.5, 
              opacity: 0.8,
              transition: { duration: 0.3 }
            }}
            transition={{
              opacity: { duration: 3, repeat: Infinity, delay: tech.delay },
              scale: { duration: 4, repeat: Infinity, delay: tech.delay },
              x: { duration: 6, repeat: Infinity, delay: tech.delay, ease: "easeInOut" },
              y: { duration: 5, repeat: Infinity, delay: tech.delay, ease: "easeInOut" },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            }}
          >
            <tech.Icon size={40} />
          </motion.div>
        ))}

        {/* Animated Code Lines */}
        <div className="absolute inset-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={`line-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"
              style={{
                left: `${20 + i * 15}%`,
                top: `${15 + i * 12}%`,
                width: `${100 + i * 20}px`,
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: [0, 1, 0],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Floating Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-primary-600 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, -30, -10],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Greeting */}
          <motion.p
            className="text-lg md:text-xl text-primary-400 font-medium mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Adhi⚡
            </span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Computer Science Student & Tech Enthusiast
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-6 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Passionate about learning & innovating solutions through code. Currently pursuing my UG in Computer Science.
          </motion.p>

          {/* Additional tagline */}
          <motion.p
            className="text-sm md:text-base text-gray-500 mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            learning a lot for a bigger future.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-3 text-lg flex items-center gap-2 group"
            >
              Get In Touch
              <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a
              href="/resume.pdf" // You'll need to add your resume file to the public folder
              download
              className="btn-secondary px-8 py-3 text-lg flex items-center gap-2 group"
            >
              <Download size={18} className="group-hover:translate-y-1 transition-transform" />
              Download Resume
            </a>
          </motion.div>

          {/* Skills Preview */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {['HTML', 'Java', 'Python','PHP', 'C', 'Canva', 'Alight motion'].map((skill, index) => (
              <motion.span
                key={skill}
                className="px-4 py-2 bg-gray-800/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-300 border border-gray-600"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 text-gray-400 hover:text-primary-400 transition-colors"
          initial={{ opacity: 0, x: '-50%' }}
          animate={{ opacity: 1, x: '-50%' }}
          transition={{ delay: 1.5, duration: 0.8 }}
          whileHover={{ y: -5, x: '-50%', transition: { duration: 0.2 } }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </div>
        </motion.button>
      </div>
    </section>
  )
}

export default Hero