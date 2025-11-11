import React from 'react'
import { Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="mb-4">San Antonio Spurs</h4>
            <p className="text-gray-400 text-sm">Official NBA franchise representing San Antonio since 1973</p>
          </div>
          <div>
            <h4 className="mb-4">The Alamo</h4>
            <p className="text-gray-400 text-sm">300 Alamo Plaza, San Antonio, TX 78205</p>
          </div>
          <div>
            <h4 className="mb-4">Visit San Antonio</h4>
            <p className="text-gray-400 text-sm">Experience the rich history and culture of this iconic Texas city</p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> for San Antonio</p>
        </div>
      </div>
    </footer>
  )
}
