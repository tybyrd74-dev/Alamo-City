import React from 'react'
import { Hero } from './components/Hero'
import { SpursSection } from './components/SpursSection'
import { AlamoSection } from './components/AlamoSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Hero />
      <SpursSection />
      <AlamoSection />
      <Footer />
    </div>
  )
}
