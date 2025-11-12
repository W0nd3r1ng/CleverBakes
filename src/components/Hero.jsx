import { motion } from 'framer-motion'
const logo = '/images/logo.jpg'

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-baby-pink via-cream to-warm-cream pt-20"
    >
      {/* Floating Cookie/Cupcake Decorations */}
      <motion.div
        className="absolute top-20 left-10 text-6xl opacity-20"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🍪
      </motion.div>
      <motion.div
        className="absolute top-40 right-20 text-6xl opacity-20"
        animate={{
          y: [0, -25, 0],
          rotate: [0, -15, 15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        🧁
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-1/4 text-5xl opacity-20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 12, -12, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        🍰
      </motion.div>

      <div className="container mx-auto px-4 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <img
            src={logo}
            alt="Clever Bake's Logo"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl mx-auto border-4 border-white"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-soft-brown mb-6"
        >
          Freshly Baked Happiness
          <br />
          Every Day 🍪
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
        >
          Indulge in our handcrafted cakes and cookies, made with love and the
          finest ingredients
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          whileHover={{
            scale: 1.1,
            rotate: [0, -5, 5, -5, 0],
          }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToMenu}
          className="bg-soft-brown text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          See Our Menu
        </motion.button>
      </div>
    </section>
  )
}

export default Hero

