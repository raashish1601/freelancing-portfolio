import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiExternalLink, HiCode, HiChevronLeft, HiChevronRight, HiX } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import './Projects.css'

const Projects = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedProject, setSelectedProject] = useState(null)
  const projectsPerPage = 6

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  const categories = ['All', ...new Set(projects.map(p => p.category))]

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter(p => p.category === selectedCategory)

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage)
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  )

  const getCategoryColor = (category) => {
    const colors = {
      'Machine Learning': '#f59e0b',
      'Deep Learning': '#8b5cf6',
      'Web Development': '#3b82f6',
      'AI/ML': '#ec4899',
      'Full-Stack': '#10b981',
      'Computer Vision': '#06b6d4',
      'NLP': '#f97316',
      'Test Automation': '#6366f1',
    }
    return colors[category] || '#6366f1'
  }

  return (
    <section id="projects" className="projects">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="projects-container"
      >
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Portfolio
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="section-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A collection of projects showcasing my expertise across various
            technologies and domains
          </motion.p>
        </div>

        <motion.div
          className="category-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory(category)
                setCurrentPage(1)
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${currentPage}`}
            className="projects-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {paginatedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-header">
                  <div
                    className="project-category-badge"
                    style={{ '--category-color': getCategoryColor(project.category) }}
                  >
                    {project.category}
                  </div>
                  <div className="project-icon">
                    <HiCode size={24} />
                  </div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <span key={idx} className="project-feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="project-technologies">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span key={idx} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="tech-tag">+{project.technologies.length - 4}</span>
                    )}
                  </div>
                </div>

                <div className="project-footer">
                  <motion.button
                    className="project-btn"
                    onClick={() => setSelectedProject(project)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <HiExternalLink size={18} />
                    View Details
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {totalPages > 1 && (
          <motion.div
            className="pagination"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <button
              className="pagination-btn"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <HiChevronLeft size={20} />
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="pagination-btn"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              <HiChevronRight size={20} />
            </button>
          </motion.div>
        )}

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <>
              <motion.div
                className="modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              />
              <div className="modal-wrapper">
                <motion.div
                  className="project-modal"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  onClick={(e) => e.stopPropagation()}
                >
                <button
                  className="modal-close"
                  onClick={() => setSelectedProject(null)}
                >
                  <HiX size={24} />
                </button>

                <div className="modal-header">
                  <div
                    className="modal-category-badge"
                    style={{ '--category-color': getCategoryColor(selectedProject.category) }}
                  >
                    {selectedProject.category}
                  </div>
                  <h2 className="modal-title">{selectedProject.title}</h2>
                </div>

                <div className="modal-content">
                  <p className="modal-description">{selectedProject.description}</p>

                  <div className="modal-section">
                    <h3 className="modal-section-title">Features</h3>
                    <ul className="modal-features-list">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="modal-feature-item">
                          <HiCode className="feature-bullet" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-section">
                    <h3 className="modal-section-title">Technologies Used</h3>
                    <div className="modal-technologies">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span key={idx} className="modal-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <motion.button
                    className="modal-btn modal-btn-primary"
                    onClick={() => setSelectedProject(null)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Close
                  </motion.button>
                </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

export default Projects

