import { motion } from 'framer-motion'
import {
  FaReact,
  FaPython,
  FaNode,
  FaDatabase,
  FaBrain,
  FaTools,
} from 'react-icons/fa'
import { SiTensorflow, SiJavascript, SiSelenium } from 'react-icons/si'
import './Skills.css'

const Skills = ({ skills }) => {
  const skillCategories = [
    {
      name: 'Frontend',
      icon: FaReact,
      color: '#61dafb',
      items: skills.frontend || [],
    },
    {
      name: 'Backend',
      icon: FaNode,
      color: '#68a063',
      items: skills.backend || [],
    },
    {
      name: 'Databases',
      icon: FaDatabase,
      color: '#336791',
      items: skills.databases || [],
    },
    {
      name: 'Machine Learning',
      icon: FaBrain,
      color: '#ff6f00',
      items: skills.machineLearning || [],
    },
    {
      name: 'Tools',
      icon: FaTools,
      color: '#f7df1e',
      items: skills.tools || [],
    },
    {
      name: 'Other',
      icon: SiTensorflow,
      color: '#8b5cf6',
      items: skills.other || [],
    },
  ]

  return (
    <section id="skills" className="skills">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="skills-container"
      >
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Skills & Expertise
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Technologies I Work With
          </motion.h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.name}
                className="skill-category"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div
                  className="skill-icon-wrapper"
                  style={{ '--icon-color': category.color }}
                >
                  <IconComponent className="skill-icon" />
                </div>
                <h3 className="skill-category-name">{category.name}</h3>
                <div className="skill-items">
                  {category.items.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="skill-tag"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills

