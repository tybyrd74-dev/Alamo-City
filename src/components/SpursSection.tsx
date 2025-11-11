import React from 'react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { Trophy, Users, Calendar, Star } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

export function SpursSection() {
  const achievements = [
    { icon: Trophy, title: '5 NBA Championships', description: '1999, 2003, 2005, 2007, 2014', color: 'text-yellow-500' },
    { icon: Users, title: 'Legendary Players', description: 'Tim Duncan, Tony Parker, Manu Ginóbili, David Robinson', color: 'text-blue-500' },
    { icon: Calendar, title: 'Founded', description: 'Established in 1967 as the Dallas Chaparrals', color: 'text-green-500' },
    { icon: Star, title: 'Coach Gregg Popovich', description: 'Most wins in NBA history', color: 'text-purple-500' }
  ]

  return (
    <section id="spurs" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">San Antonio Spurs</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">A dynasty built on teamwork, excellence, and the pursuit of greatness</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback src="https://images.unsplash.com/photo-1613611338713-fa84975d40cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTYW4lMjBBbnRvbmlvJTIwU3B1cnMlMjBiYXNrZXRiYWxsfGVufDF8fHx8MTc2MjYyNTYyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="San Antonio Spurs Basketball" className="w-full h-[400px] object-cover" />
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl">A Legacy of Excellence</h3>
            <p className="text-gray-700 leading-relaxed">The San Antonio Spurs represent one of the most successful franchises in NBA history. Known for their fundamental approach to basketball and team-first mentality, the Spurs have built a culture of sustained excellence under Coach Gregg Popovich.</p>
            <p className="text-gray-700 leading-relaxed">From the "Twin Towers" era to the "Big Three," the Spurs have consistently demonstrated that great teams are built on trust, sacrifice, and unwavering commitment to each other.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <achievement.icon className={`w-10 h-10 mb-2 ${achievement.color}`} />
                <CardTitle>{achievement.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{achievement.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
