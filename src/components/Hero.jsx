import { motion } from 'framer-motion'
import { HiArrowDown, HiCode, HiLightningBolt, HiSparkles } from 'react-icons/hi'
import { FaCode, FaRocket, FaBrain } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="hero-badge"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <HiSparkles className="sparkle-icon" />
            <span>Full-Stack Developer & AI/ML Engineer</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Building Digital
            <br />
            <span className="gradient-text">Solutions</span> That
            <br />
            Make a Difference
          </motion.h1>

          <motion.p className="hero-description" variants={itemVariants}>
            Transforming ideas into powerful applications through innovative
            development, machine learning, and cutting-edge technology.
          </motion.p>

          <motion.div
            className="hero-buttons"
            variants={itemVariants}
          >
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
              <HiArrowDown className="btn-icon" />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-stats"
            variants={itemVariants}
          >
            <div className="stat-item">
              <FaCode className="stat-icon" />
              <div>
                <h3>13+</h3>
                <p>Projects</p>
              </div>
            </div>
            <div className="stat-item">
              <FaBrain className="stat-icon" />
              <div>
                <h3>AI/ML</h3>
                <p>Expertise</p>
              </div>
            </div>
            <div className="stat-item">
              <FaRocket className="stat-icon" />
              <div>
                <h3>Full-Stack</h3>
                <p>Development</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="floating-card card-1">
            <HiCode size={40} />
            <p>Web Development</p>
          </div>
          <div className="floating-card card-2">
            <HiLightningBolt size={40} />
            <p>Machine Learning</p>
          </div>
          <div className="floating-card card-3">
            <HiSparkles size={40} />
            <p>AI Solutions</p>
          </div>
          <div className="hero-gradient"></div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <HiArrowDown size={24} />
      </motion.div>
    </section>
  )
}

export default Hero

