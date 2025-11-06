import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>
            Made with <HiHeart className="heart-icon" /> for creating amazing
            digital experiences
          </p>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

