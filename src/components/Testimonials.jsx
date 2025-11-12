import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'The best bakery in town! Their chocolate chip cookies are absolutely divine. My family can\'t get enough!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      text: 'Ordered a custom birthday cake for my daughter\'s party. It was not only beautiful but tasted amazing. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      text: 'I\'ve tried almost everything on their menu, and I\'ve never been disappointed. The ube cheesecake is my favorite!',
      rating: 5,
    },
  ]

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-20 px-4 bg-white relative overflow-hidden"
    >
      {/* Floating Hearts Background */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-10"
          style={{
            left: `${(i * 15) % 100}%`,
            top: `${(i * 20) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 20, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        >
          💕
        </motion.div>
      ))}

      {/* Sparkle Icons */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-xl opacity-15"
          style={{
            right: `${(i * 25) % 100}%`,
            top: `${(i * 30) % 100}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          ✨
        </motion.div>
      ))}

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-soft-brown text-center mb-12"
        >
          What Our Customers Say
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-baby-pink to-pastel-pink rounded-2xl p-6 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "{testimonial.text}"
              </p>
              <p className="text-soft-brown font-semibold">
                — {testimonial.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

