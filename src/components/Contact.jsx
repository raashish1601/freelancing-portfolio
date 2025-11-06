import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle, HiX } from 'react-icons/hi'
import { FaLinkedin, FaGithub, FaCode } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [notification, setNotification] = useState({ show: false, type: '', message: '' })

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message })
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' })
    }, 5000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // EmailJS configuration
      const serviceId = 'service_tcel1yr'
      const templateId = 'template_45hppsq'
      const publicKey = 'Rr-7Jvll3MgOb-HGn'

      // Send email using EmailJS
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'raashis1601@gmail.com',
        },
        publicKey
      )

      showNotification('success', 'Thank you for your message! I will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      showNotification('error', 'Failed to send message. Please try again or contact me directly at raashis1601@gmail.com')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="contact-container"
      >
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Get In Touch
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Let's Work Together
          </motion.h2>
          <motion.p
            className="section-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? I'd love to hear about it. Let's create
            something amazing together.
          </motion.p>
        </div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="contact-info-card glass-effect">
              <h3>Contact Information</h3>
              <p>Feel free to reach out through any of these channels</p>

              <div className="contact-items">
                <motion.div
                  className="contact-item"
                  whileHover={{ x: 10 }}
                >
                  <div className="contact-icon">
                    <HiMail size={24} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>raashis1601@gmail.com</p>
                  </div>
                </motion.div>

                <motion.div
                  className="contact-item"
                  whileHover={{ x: 10 }}
                >
                  <div className="contact-icon">
                    <HiPhone size={24} />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 8800555656</p>
                  </div>
                </motion.div>

                <motion.div
                  className="contact-item"
                  whileHover={{ x: 10 }}
                >
                  <div className="contact-icon">
                    <HiLocationMarker size={24} />
                  </div>
                  <div>
                    <h4>Location</h4>
                    <p>Delhi, India</p>
                  </div>
                </motion.div>
              </div>

              <div className="social-links">
                <motion.a
                  href="https://www.linkedin.com/in/raashish-aggarwal-961940195/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  title="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </motion.a>
                <motion.a
                  href="https://github.com/raashish1601"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  title="GitHub"
                >
                  <FaGithub size={20} />
                </motion.a>
                <motion.a
                  href="https://leetcode.com/u/raashish-aggarwal909/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  title="LeetCode"
                >
                  <FaCode size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.05, boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)' } : {}}
              whileTap={!isSubmitting ? { scale: 0.95 } : {}}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>

        <AnimatePresence>
          {notification.show && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className={`notification ${notification.type}`}
            >
              <div className="notification-content">
                {notification.type === 'success' ? (
                  <HiCheckCircle className="notification-icon" />
                ) : (
                  <HiX className="notification-icon" />
                )}
                <span>{notification.message}</span>
              </div>
              <button
                className="notification-close"
                onClick={() => setNotification({ show: false, type: '', message: '' })}
              >
                <HiX size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

export default Contact

