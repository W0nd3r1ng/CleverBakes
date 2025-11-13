import { motion, AnimatePresence } from 'framer-motion'

const Toast = ({ isVisible, message }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          transition={{
            type: 'spring',
            damping: 20,
            stiffness: 300,
          }}
          className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] bg-gradient-to-r from-baby-pink to-pastel-pink text-soft-brown px-6 py-4 rounded-2xl shadow-2xl border-2 border-white/50 backdrop-blur-sm"
        >
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex items-center gap-3"
          >
            <span className="text-2xl">🎉</span>
            <p className="font-semibold text-lg">{message}</p>
            <span className="text-2xl">💕</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast

