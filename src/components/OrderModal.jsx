import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const OrderModal = ({ product, isOpen, onClose, onOrderSuccess }) => {
  const [formData, setFormData] = useState({
    productName: product?.name || '',
    flavor: '',
    size: '',
    quantity: '',
    clientName: '',
    contactNumber: '',
    address: '',
    deliveryMethod: 'Pick Up',
  })

  const [errors, setErrors] = useState({})

  // Reset form when product changes
  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.name || '',
        flavor: product.variations?.[0] || '',
        size: product.sizes?.[0] || '',
        quantity: '',
        clientName: '',
        contactNumber: '',
        address: '',
        deliveryMethod: 'Pick Up',
      })
      setErrors({})
    }
  }, [product])

  // Generate random 6-digit order number
  const generateOrderNumber = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type } = e.target
    
    // Special handling for quantity - allow empty string
    if (name === 'quantity') {
      const numValue = value === '' ? '' : parseInt(value)
      setFormData((prev) => ({
        ...prev,
        [name]: numValue === '' ? '' : (isNaN(numValue) ? '' : numValue),
      }))
    }
    // Special handling for contact number - numeric only, max 11 digits
    else if (name === 'contactNumber') {
      // Remove any non-numeric characters
      const numericValue = value.replace(/\D/g, '')
      // Limit to 11 digits
      const limitedValue = numericValue.slice(0, 11)
      setFormData((prev) => ({
        ...prev,
        [name]: limitedValue,
      }))
    }
    // Regular handling for other fields
    else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  // Handle key press for contact number - prevent non-numeric input
  const handleContactNumberKeyDown = (e) => {
    // Allow: backspace, delete, tab, escape, enter, and arrow keys
    if (
      [8, 9, 27, 13, 46, 37, 38, 39, 40].indexOf(e.keyCode) !== -1 ||
      // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
      (e.keyCode === 65 && e.ctrlKey === true) ||
      (e.keyCode === 67 && e.ctrlKey === true) ||
      (e.keyCode === 86 && e.ctrlKey === true) ||
      (e.keyCode === 88 && e.ctrlKey === true)
    ) {
      return
    }
    // Ensure that it is a number and stop the keypress if not
    if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
      e.preventDefault()
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Please fill this field 💖'
    }
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Please fill this field 💖'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Please fill this field 💖'
    }
    // Validate quantity - must not be blank and must be at least 1
    if (formData.quantity === '' || formData.quantity === null || formData.quantity < 1) {
      newErrors.quantity = 'Please enter a valid quantity 💖'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Generate order number
    const orderNumber = generateOrderNumber()

    // Calculate total
    const total = product.price * formData.quantity

    // Build order summary message
    const summaryMessage = `🍰 New CleverBakes Order #${orderNumber}

🧁 Product: ${formData.productName}
🍫 Flavor: ${formData.flavor || 'N/A'}
📏 Size: ${formData.size || 'N/A'}
🔢 Quantity: ${formData.quantity}
💰 Total: ₱${total}

👤 Name: ${formData.clientName}
📞 Contact: ${formData.contactNumber}
📍 Address: ${formData.address}
🚚 Method: ${formData.deliveryMethod}`

    // Persist order to localStorage for admin dashboard
    try {
      const ordersRaw = localStorage.getItem('orders')
      const orders = ordersRaw ? JSON.parse(ordersRaw) : []
      orders.push({
        id: Date.now().toString(),
        productName: formData.productName,
        customerName: formData.clientName,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        flavor: formData.flavor || '',
        size: formData.size || '',
        quantity: formData.quantity || 1,
      })
      localStorage.setItem('orders', JSON.stringify(orders))
    } catch (e) {
      console.warn('Could not save order to localStorage', e)
    }

    // Create Messenger URL
    const messengerUrl = `https://m.me/61554594188313?text=${encodeURIComponent(summaryMessage)}`

    // Open Messenger in new tab
    window.open(messengerUrl, '_blank')

    // Close modal
    onClose()

    // Show success toast
    onOrderSuccess()

    // Reset form
    setFormData({
      productName: product?.name || '',
      flavor: product?.variations?.[0] || '',
      size: product?.sizes?.[0] || '',
      quantity: '',
      clientName: '',
      contactNumber: '',
      address: '',
      deliveryMethod: 'Pick Up',
    })
    setErrors({})
  }

  if (!product) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, type: 'spring', damping: 25 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-baby-pink hover:bg-pastel-pink rounded-full flex items-center justify-center text-2xl font-bold text-soft-brown shadow-lg transition-colors"
              aria-label="Close modal"
            >
              ×
            </motion.button>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <h2 className="text-3xl font-bold text-soft-brown mb-6 text-center">
                Order Form 🧁
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Product Name (Auto-filled) */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    disabled
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 text-gray-600 border-2 border-gray-200 cursor-not-allowed"
                  />
                </div>

                {/* Flavor / Variation */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Flavor / Variation
                  </label>
                  {product?.variations?.length ? (
                    <select
                      name="flavor"
                      value={formData.flavor}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors bg-white"
                    >
                      {product.variations.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      name="flavor"
                      value={formData.flavor}
                      onChange={handleChange}
                      placeholder="e.g., Chocolate, Vanilla, Ube..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors"
                    />
                  )}
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Size
                  </label>
                  {product?.sizes?.length ? (
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors bg-white"
                    >
                      {product.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      placeholder="e.g., 6-inch, 8-inch"
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-baby-pink focus:outline-none transition-colors"
                    />
                  )}
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    placeholder="Enter quantity"
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-colors ${
                      errors.quantity
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 focus:border-baby-pink'
                    }`}
                  />
                  {errors.quantity && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.quantity}
                    </p>
                  )}
                </div>

                {/* Client Name (Required) */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Client Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-colors ${
                      errors.clientName
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 focus:border-baby-pink'
                    }`}
                  />
                  {errors.clientName && (
                    <p className="mt-1 text-sm text-red-400">{errors.clientName}</p>
                  )}
                </div>

                {/* Contact Number (Required) */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Contact Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    onKeyDown={handleContactNumberKeyDown}
                    placeholder="e.g., 09123456789"
                    maxLength="11"
                    inputMode="numeric"
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-colors ${
                      errors.contactNumber
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 focus:border-baby-pink'
                    }`}
                  />
                  {errors.contactNumber && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.contactNumber}
                    </p>
                  )}
                  {formData.contactNumber.length === 11 && !errors.contactNumber && (
                    <p className="mt-1 text-sm text-pastel-pink">
                      11 digits only 📱
                    </p>
                  )}
                </div>

                {/* Address (Required) */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Address <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete address"
                    rows="3"
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-colors resize-none ${
                      errors.address
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 focus:border-baby-pink'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-400">{errors.address}</p>
                  )}
                </div>

                {/* Delivery Method */}
                <div>
                  <label className="block text-sm font-semibold text-soft-brown mb-2">
                    Delivery Method
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {['Pick Up', 'Meet Up', 'Delivery'].map((method) => (
                      <label
                        key={method}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value={method}
                          checked={formData.deliveryMethod === method}
                          onChange={handleChange}
                          className="w-4 h-4 text-baby-pink focus:ring-baby-pink focus:ring-2"
                        />
                        <span className="ml-2 text-gray-700">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Total Price Display */}
                <div className="bg-gradient-to-r from-baby-pink/30 to-pastel-pink/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-soft-brown">
                      Total:
                    </span>
                    <span className="text-2xl font-bold text-soft-brown">
                      ₱{formData.quantity && formData.quantity >= 1 ? product.price * formData.quantity : 0}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-soft-brown text-white px-6 py-4 rounded-xl font-semibold text-lg hover:bg-[#C89664] transition-colors shadow-lg"
                >
                  Submit Order 🎉
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default OrderModal

