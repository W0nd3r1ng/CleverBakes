import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [testimonials, setTestimonials] = useState([])
  const [form, setForm] = useState({ name: '', rating: 5, message: '' })
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const load = () => {
      const remote =
        typeof window !== 'undefined' && window.__CLEVER_DATA__?.getLatest
          ? window.__CLEVER_DATA__.getLatest().reviews
          : null
      if (remote && remote.length) {
        setTestimonials(
          remote.map((r) => ({
            name: r.name,
            text: r.message,
            rating: r.rating || 5,
          }))
        )
      } else {
        setTestimonials(fallbackTestimonials)
      }
    }
    load()
    const onStorage = (e) => {
      if (['reviews'].includes(e.key)) load()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setNotice('Please fill all fields.')
      return
    }
    const entry = {
      id: Date.now().toString(),
      name: form.name.trim(),
      message: form.message.trim(),
      rating: Number(form.rating) || 5,
      approved: false,
      avatarColor: pastelColor(),
      initials: initials(form.name),
      createdAt: new Date().toISOString(),
    }
    try {
      const raw = localStorage.getItem('reviews')
      const list = raw ? JSON.parse(raw) : []
      list.push(entry)
      localStorage.setItem('reviews', JSON.stringify(list))
      setForm({ name: '', rating: 5, message: '' })
      setNotice('Thanks! Your review will show after approval.')
    } catch (err) {
      setNotice('Could not save your review. Please try again.')
    }
  }

  const fallbackTestimonials = [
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

function pastelColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`
}

function initials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
}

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

        {/* Review submission form */}
        <div className="mt-12 max-w-3xl mx-auto bg-gradient-to-br from-baby-pink/20 to-pastel-pink/20 rounded-2xl p-6 shadow-md">
          <h3 className="text-2xl font-bold text-soft-brown mb-4 text-center">
            Share your sweet experience
          </h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-soft-brown mb-2">
                  Your Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors"
                  placeholder="Sweet Fan"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-soft-brown mb-2">
                  Rating
                </label>
                <select
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors bg-white"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} - {r === 5 ? 'Perfect' : r === 4 ? 'Great' : 'Good'}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-soft-brown mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors"
                rows="4"
                placeholder="Tell us about your experience..."
                required
              />
            </div>
            {notice && (
              <p className="text-center text-soft-brown font-semibold">{notice}</p>
            )}
            <div className="flex justify-center">
              <button
                type="submit"
                className="px-6 py-3 bg-soft-brown text-white rounded-xl font-semibold hover:bg-[#C89664] transition-colors shadow-md"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

