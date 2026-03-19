import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './App.css'
import NavigationProvider from './Navigation.Provider'
import Preloader from './Components/Preloader'

function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [startIntro, setStartIntro] = useState(false);

  useEffect(() => {
    const handleTrigger = () => setStartIntro(true);
    window.addEventListener('aisa-intro-trigger', handleTrigger);
    return () => window.removeEventListener('aisa-intro-trigger', handleTrigger);
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: startIntro ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        style={{ width: '100%', height: '100%' }}
      >
        <NavigationProvider />
      </motion.div>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
    </>
  )
}

export default App;
