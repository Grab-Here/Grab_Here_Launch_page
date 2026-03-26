import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Zap, MapPin, CheckCircle } from 'lucide-react'

function App() {
  const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
        duration: 0.8
      }
    }
  }

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <div className="app-container">
      <div className="gradient-bg"></div>
      
      {/* Decorative Blur Orbs */}
      <div className="glow-container">
        <motion.div 
          className="glow glow-1"
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="glow glow-2"
          animate={{ scale: [1, 1.25, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>
      
      <main className="main-content">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="content-wrapper"
        >
          {/* Logo Badge */}
          <motion.div variants={itemVariants} className="logo-badge">
            <div className="logo-icon">
              <ShoppingBag size={20} color="#fff" />
            </div>
            <span className="logo-text">Grab<span className="gradient-text">Here</span></span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants} 
            className="hero-headline"
          >
            Something <br /> 
            <span className="gradient-text">Big</span> is Brewing.
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={itemVariants} className="hero-subtext">
            GrabHere is coming to redefine convenience. Fast, reliable, and just around the corner. We're putting the finishing touches on your new favorite way to shop.
          </motion.p>

          {/* Value Pillars */}
          <motion.div variants={itemVariants} className="feature-grid">
            {[
              { icon: Zap, text: "Ultra Fast" },
              { icon: MapPin, text: "Local First" },
              { icon: CheckCircle, text: "Quality Choice" }
            ].map((feature, idx) => (
              <div key={idx} className="feature-card">
                <feature.icon size={16} className="primary-color" />
                <span>{feature.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Main Visual */}
          <motion.div variants={itemVariants} className="hero-visual">
            <div className="animate-float">
              <img src="/hero.png" alt="Grab Here Hero" className="hero-img" />
            </div>
            <div className="visual-ring"></div>
          </motion.div>
          
          <motion.footer variants={itemVariants} className="footer-credits">
            &copy; 2026 GrabHere. Crafted with pride.
          </motion.footer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
