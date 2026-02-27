import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setLoading(true)
    try {
      // Simulate newsletter subscription
      // In production, you can send this to your backend
      console.log('Newsletter subscription:', email)
      
      toast.success('✓ Successfully subscribed to our newsletter!')
      setEmail('')
      
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      
      <div className='flex flex-col items-center justify-center text-center space-y-2 my-32'>
        <h1 className='md:text-4xl text-2xl font-semibold'>
          Never Miss a Blog!
        </h1>

        <p className='md:text-lg text-gray-500/70 pb-8'>
          Subscribe to get the latest blog, new tech, and exclusive news.
        </p>

        <form onSubmit={handleSubmit} className='flex items-center justify-between max-w-2xl w-full md:h-13 h-12'>
          <input
            className='border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500'
            type="email"
            placeholder='Enter your email id'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button
            type='submit'
            disabled={loading}
            className='md:px-12 px-8 h-full text-white bg-primary/80 hover:bg-primary transition-all cursor-pointer rounded-md rounded-l-none disabled:opacity-50'
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      </div>
    </>
  )
}

export default Newsletter
