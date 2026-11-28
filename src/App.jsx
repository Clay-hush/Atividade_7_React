import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Explore from './pages/Explore'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { ThemeContext } from './contexts/ThemeContext'
import { useContext } from 'react'

export default function App() {
  const { theme } = useContext(ThemeContext)
  return <div className={theme}><div className="app-shell min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-[#17231d] dark:text-[#edf1e9]"><Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="/explorar" element={<Explore />} /><Route path="/sobre" element={<About />} /><Route path="*" element={<NotFound />} /></Route></Routes></div></div>
}
