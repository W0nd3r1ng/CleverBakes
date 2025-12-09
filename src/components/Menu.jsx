import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import OrderModal from './OrderModal'
import Toast from './Toast'

// Helper function to get image URL from public folder
const getImageUrl = (filename) => {
  return `/images/${filename}`
}

const Menu = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [orderProduct, setOrderProduct] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [products, setProducts] = useState([])

  // Load products from admin-managed localStorage if present
  useEffect(() => {
    const load = () => {
      const remote =
        typeof window !== 'undefined' && window.__CLEVER_DATA__?.getLatest
          ? window.__CLEVER_DATA__.getLatest().products
          : null
      if (remote && remote.length) {
        setProducts(
          remote.map((p) => ({
            ...p,
            price: p.price ?? 0,
            variations: p.variations || [],
            sizes: p.sizes || [],
          }))
        )
      } else {
    setProducts(fallbackProducts)
      }
    }
    load()
    const onStorage = (e) => {
      if (['products'].includes(e.key)) load()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null)
        setOrderProduct(null)
      }
    }
    if (selectedProduct || orderProduct) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedProduct, orderProduct])

  // Handle order success
  const handleOrderSuccess = () => {
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 4000)
  }

  // Handle order button click
  const handleOrderClick = (product) => {
    setSelectedProduct(null) // Close image modal if open
    setOrderProduct(product)
  }

  const fallbackProducts = [
    {
      name: 'Banana Muffins',
      image: getImageUrl('banana muffins.jpg'),
      description: 'Moist and fluffy muffins with fresh bananas',
      price: 250,
    },
    {
      name: 'Banana Bread',
      image: getImageUrl('banna bread.jpg'),
      description: 'Classic homemade banana bread, perfectly sweet',
      price: 350,
    },
    {
      name: 'Cinnamon Rolls',
      image: getImageUrl('Cinnamon Rolls.jpg'),
      description: 'Warm, gooey cinnamon rolls with cream cheese frosting',
      price: 300,
    },
    {
      name: 'Custom Bento Cake',
      image: getImageUrl('custom bento cake.jpg'),
      description: 'Adorable personalized bento cakes for any occasion',
      price: 650,
    },
    {
      name: 'Custom Letter Cake',
      image: getImageUrl('custom letter cake.jpg'),
      description: 'Beautiful letter-shaped cakes with fresh decorations',
      price: 800,
    },
    {
      name: 'Customize Cake',
      image: getImageUrl('Customize Cake.jpg'),
      description: 'Fully customizable cakes made to your specifications',
      price: 1300,
    },
    {
      name: 'Double Chocolate Brownies',
      image: getImageUrl('double chocolate brownies.jpg'),
      description: 'Rich, fudgy brownies with double chocolate chips',
      price: 300,
    },
    {
      name: 'Flower Cake',
      image: getImageUrl('flower cake.jpg'),
      description: 'Elegant cake decorated with beautiful edible flowers',
      price: 1450,
    },
    {
      name: 'Money Cake',
      image: getImageUrl('money cake.jpg'),
      description: 'Surprise cake with hidden money inside',
      price: 1800,
    },
    {
      name: 'Number Cake',
      image: getImageUrl('number cake.jpg'),
      description: 'Celebration number cakes for birthdays and anniversaries',
      price: 950,
    },
    {
      name: 'Oreo Cookies',
      image: getImageUrl('orea cookies.jpg'),
      description: 'Homemade Oreo-style cookies with creamy filling',
      price: 250,
    },
    {
      name: 'Sansrival Cake',
      image: getImageUrl('sansrival cake.jpg'),
      description: 'Traditional Filipino layered cake with buttercream',
      price: 1150,
    },
    {
      name: 'S\'mores Cookies',
      image: getImageUrl('smores cookies.jpg'),
      description: 'Gooey cookies with marshmallows, chocolate, and graham',
      price: 300,
    },
    {
      name: 'Ube Cake',
      image: getImageUrl('ube cake.jpg'),
      description: 'Delicious purple yam cake with creamy frosting',
      price: 1000,
    },
    {
      name: 'Ube Cheesecake',
      image: getImageUrl('ube cheese cake.jpg'),
      description: 'Creamy ube-flavored cheesecake with a graham crust',
      price: 1250,
    },
  ]

  return (
    <>
      <section
        id="menu"
        ref={ref}
        className="py-20 px-4 bg-gradient-to-b from-cream to-warm-cream"
      >
        <div className="container mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-soft-brown text-center mb-12"
          >
            Our Menu
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden cursor-pointer">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProduct(product)}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-soft-brown mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {product.description}
                  </p>
                  {(product.variations?.length || product.sizes?.length) && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {product.variations?.map((v) => (
                        <span
                          key={v}
                          className="text-xs bg-pastel-pink/60 text-soft-brown px-3 py-1 rounded-full"
                        >
                          {v}
                        </span>
                      ))}
                      {product.sizes?.map((s) => (
                        <span
                          key={s}
                          className="text-xs bg-cream text-soft-brown px-3 py-1 rounded-full"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-soft-brown">
                      ₱{product.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleOrderClick(product)}
                      className="bg-baby-pink text-soft-brown px-4 py-2 rounded-full text-sm font-semibold hover:bg-pastel-pink transition-colors"
                    >
                      Order Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal/Lightbox */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, type: 'spring', damping: 25 }}
              className="relative max-w-4xl w-full mx-4 bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-2xl font-bold text-gray-700 shadow-lg transition-colors"
                aria-label="Close modal"
              >
                ×
              </motion.button>

              {/* Image */}
              <div className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gray-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-8 bg-gradient-to-br from-baby-pink/20 to-pastel-pink/20">
                <h3 className="text-2xl md:text-3xl font-bold text-soft-brown mb-2">
                  {selectedProduct.name}
                </h3>
                <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-soft-brown">
                    ₱{selectedProduct.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOrderClick(selectedProduct)}
                    className="bg-soft-brown text-white px-6 py-3 rounded-full font-semibold hover:bg-[#C89664] transition-colors shadow-lg"
                  >
                    Order Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <OrderModal
        product={orderProduct}
        isOpen={!!orderProduct}
        onClose={() => setOrderProduct(null)}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Toast Notification */}
      <Toast
        isVisible={showToast}
        message="Order sent to CleverBakes Messenger! 💕"
      />
    </>
  )
}

export default Menu
