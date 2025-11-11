import React from 'react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1615175848199-7d5f45526fc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTYW4lMjBBbnRvbmlvJTIwc2t5bGluZXxlbnwxfHx8fDE3NjI2MjU2MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="San Antonio Skyline"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
        <div className="text-center space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl tracking-tight">San Antonio Icons</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">Celebrating the legacy of the Spurs and the historic Alamo</p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <a href="#spurs" className="px-8 py-3 bg-black/80 hover:bg-black transition-colors rounded-lg border border-white/20">Explore Spurs</a>
            <a href="#alamo" className="px-8 py-3 bg-white/10 hover:bg-white/20 transition-colors rounded-lg border border-white/30">Visit Alamo</a>
          </div>
        </div>

        <button onClick={scrollToContent} className="absolute bottom-8 animate-bounce cursor-pointer hover:text-gray-300 transition-colors" aria-label="Scroll down">
          <ChevronDown className="w-10 h-10" />
        </button>
      </div>
    </div>
  )
}
