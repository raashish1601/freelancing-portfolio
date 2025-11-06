import { motion } from 'framer-motion'
import { HiCheckCircle } from 'react-icons/hi'
import './About.css'

const About = () => {
  const features = [
    'Custom Web Applications',
    'Machine Learning Solutions',
    'Full-Stack Development',
    'API Development & Integration',
    'Database Design & Optimization',
    'Test Automation',
  ]

  return (
    <section id="about" className="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="about-container"
      >
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Crafting Digital Excellence
          </motion.h2>
        </div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="about-description">
              I'm a passionate developer specializing in creating innovative
              solutions that combine cutting-edge technology with practical
              applications. My expertise spans full-stack web development,
              machine learning, and automation, allowing me to deliver
              comprehensive solutions from concept to deployment.
            </p>
            <p className="about-description">
              I thrive on solving complex problems and turning ideas into
              reality through clean, efficient code and modern development
              practices. Every project is an opportunity to push boundaries
              and create something meaningful.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  className="feature-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <HiCheckCircle className="feature-icon" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="about-card glass-effect">
              <div className="card-header">
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="card-content">
                <div className="code-line">
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-variable">developer</span> = {'{'}
                </div>
                <div className="code-line indent">
                  <span className="code-property">passion</span>:{' '}
                  <span className="code-string">'Innovation'</span>,
                </div>
                <div className="code-line indent">
                  <span className="code-property">focus</span>:{' '}
                  <span className="code-string">'Quality'</span>,
                </div>
                <div className="code-line indent">
                  <span className="code-property">approach</span>:{' '}
                  <span className="code-string">'Problem-Solving'</span>
                </div>
                <div className="code-line">{'}'}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About

