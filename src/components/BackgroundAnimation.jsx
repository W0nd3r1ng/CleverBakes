import { motion } from 'framer-motion'

const BackgroundAnimation = () => {
  // Array of emoji elements to float
  const floatingElements = ['🍪', '🧁', '🍰', '🎀', '🍫', '🥐', '🍩', '🎂']

  // Generate random positions and animations for each element
  const getRandomAnimation = (index) => {
    const duration = 8 + Math.random() * 4 // 8-12 seconds
    const delay = Math.random() * 2
    const xOffset = (Math.random() - 0.5) * 200 // Random horizontal movement
    const yOffset = 50 + Math.random() * 100 // Vertical floating range

    return {
      y: [0, -yOffset, 0],
      x: [0, xOffset, 0],
      rotate: [0, 15, -15, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      },
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {floatingElements.map((emoji, index) => {
        const left = `${10 + (index * 12) % 80}%`
        const top = `${10 + (index * 15) % 80}%`
        const size = 2 + Math.random() * 1.5 // Random size between 2rem and 3.5rem

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0.15 }}
            animate={{
              ...getRandomAnimation(index),
              opacity: [0.1, 0.2, 0.1],
            }}
            className="absolute text-4xl md:text-5xl"
            style={{
              left,
              top,
              fontSize: `${size}rem`,
            }}
          >
            {emoji}
          </motion.div>
        )
      })}
    </div>
  )
}

export default BackgroundAnimation

