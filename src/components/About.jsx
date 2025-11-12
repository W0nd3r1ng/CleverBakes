import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 bg-white"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-soft-brown mb-6"
            >
              About Us
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-gray-700 text-lg leading-relaxed mb-4"
            >
              Welcome to Clever Bake's, where every treat is crafted with
              passion and care. We started as a small family business with a
              simple mission: to bring joy to your day through the art of baking.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-gray-700 text-lg leading-relaxed mb-4"
            >
              Our bakers wake up early every morning to create fresh, delicious
              cakes and cookies using only the finest ingredients. From classic
              chocolate chip cookies to custom celebration cakes, each item is
              made with love and attention to detail.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-gray-700 text-lg leading-relaxed"
            >
              We believe that good food brings people together, and we're honored
              to be part of your special moments. Come visit us and taste the
              difference that homemade quality makes!
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-baby-pink to-pastel-pink rounded-3xl p-8 shadow-xl">
              <div className="text-center space-y-4">
                <div className="text-6xl mb-4">👨‍🍳</div>
                <h3 className="text-2xl font-bold text-soft-brown">
                  Our Passion
                </h3>
                <p className="text-gray-700">
                  Baking isn't just our job—it's our joy. Every recipe is
                  perfected through years of experience and a genuine love for
                  creating sweet memories.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

