import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-soft-brown text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Clever Bake's</h3>
            <p className="text-white/80">
              Bringing you freshly baked happiness every day with love and the
              finest ingredients.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/80">
              <li>
                <a
                  href="#home"
                  className="hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <motion.a
                href="https://www.facebook.com/profile.php?id=61554594188313"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="text-3xl hover:text-baby-pink transition-colors"
              >
                📘
              </motion.a>
              <motion.a
                href="https://www.instagram.com/clever.bakes/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="text-3xl hover:text-baby-pink transition-colors"
              >
                📷
              </motion.a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-white/80"
          >
            💕 © 2025 Clever Bake's. Made with 💕 and butter.
          </motion.p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

