import React from 'react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { Landmark, BookOpen, Shield, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

export function AlamoSection() {
  const facts = [
    { icon: Landmark, title: 'Historic Mission', description: 'Originally founded in 1718 as a Spanish mission', color: 'text-amber-600' },
    { icon: Shield, title: 'Battle of the Alamo', description: 'Pivotal 1836 battle during Texas Revolution', color: 'text-red-600' },
    { icon: BookOpen, title: 'UNESCO Heritage', description: 'Part of San Antonio Missions World Heritage Site', color: 'text-blue-600' },
    { icon: Clock, title: 'Remember the Alamo', description: 'Symbol of courage and sacrifice for independence', color: 'text-slate-700' }
  ]

  return (
    <section id="alamo" className="py-20 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">The Alamo</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">A symbol of Texas liberty and the brave men who fought for freedom</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1 space-y-6">
            <h3 className="text-3xl">Shrine of Texas Liberty</h3>
            <p className="text-gray-700 leading-relaxed">The Alamo stands as one of the most iconic landmarks in American history. This 18th-century mission became the site of a pivotal battle in 1836 where Texian defenders stood against overwhelming odds in the fight for independence.</p>
            <p className="text-gray-700 leading-relaxed">Today, the Alamo serves as a museum and memorial, welcoming millions of visitors each year who come to learn about this crucial moment in history and pay tribute to those who gave their lives for the cause of liberty.</p>
            <blockquote className="border-l-4 border-amber-600 pl-4 italic text-gray-600">"Remember the Alamo!" - A rallying cry that echoes through Texas history</blockquote>
          </div>

          <div className="order-1 md:order-2 relative rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback src="https://images.unsplash.com/photo-1749954162560-2d82a028db3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBbGFtbyUyMG1pc3Npb24lMjBUZXhhc3xlbnwxfHx8fDE3NjI2MjU2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="The Alamo Mission" className="w-full h-[400px] object-cover" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <fact.icon className={`w-10 h-10 mb-2 ${fact.color}`} />
                <CardTitle>{fact.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{fact.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
