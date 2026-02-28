import React, { useState, useEffect, useRef } from 'react'
import Navbar from './components/navbar/navbar'
import './App.css'

const App = () => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img) {
      const handleLoad = () => {
        setImageLoaded(true)
      }
      const handleError = () => {
        setImageLoaded(true) // Still show image even on error
      }

      // Check if image is already loaded
      if (img.complete && img.naturalHeight !== 0) {
        setImageLoaded(true)
      } else if (img.complete && img.naturalHeight === 0) {
        // Image failed to load
        setImageLoaded(true)
      } else {
        // Image is still loading
        img.addEventListener('load', handleLoad)
        img.addEventListener('error', handleError)
      }

      return () => {
        img.removeEventListener('load', handleLoad)
        img.removeEventListener('error', handleError)
      }
    }
  }, [])

  return (
    <div className="app-container">
     <h1 className="welcome-text">Welcome to Our App</h1>
     {!imageLoaded && <div className="shimmer-placeholder"></div>}
     <img
       ref={imgRef}
       src="/images.jpg"
       alt="Example"
       className={`styled-image ${imageLoaded ? '' : 'hidden'}`}
       onLoad={() => setImageLoaded(true)}
       onError={() => setImageLoaded(true)}
     />
     <p className="description">
       Discover amazing features and explore our beautiful interface.
       Get started today and experience the future of web development.
     </p>
    </div>
  )
}

export default App
