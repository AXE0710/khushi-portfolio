import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Award, Users, Calendar, Music } from "lucide-react"

export function DanceSection() {
  const danceStyles = ["Bharatnatyam", "Contemporary", "Hip Hop", "Jazz", "Bollywood", "Freestyle", "Classical Fusion"]

  const achievements = [
    {
      title: "Regional Dance Competition",
      description: "First place in contemporary dance category",
      year: "2023",
      icon: Award,
    },
    {
      title: "National Dance Championship Winner",
      description: "Choreographed and led a team of 20 dancers for Bharatnatyam performance",
      year: "2020",
      icon: Users,
    },
    {
      title: "International Dance Festival",
      description: "Solo performance showcasing traditional Bharatnatyam techniques",
      year: "2021",
      icon: Calendar,
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Music className="h-8 w-8 text-pink-600" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Dance: My Language of <span className="text-pink-600">Expression</span>
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
            Through dance, I bridge traditional Indian classical forms with contemporary expression, telling stories
            that connect cultures and generations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-gray-900">Dance Styles I Practice</h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {danceStyles.map((style) => (
                <Badge
                  key={style}
                  variant="secondary"
                  className="text-sm py-2 px-4 bg-pink-100 text-pink-800 hover:bg-pink-200"
                >
                  {style}
                </Badge>
              ))}
            </div>
            <p className="text-gray-600 mb-6 text-pretty">
              My journey began with Bharatnatyam, the classical Indian dance form that taught me discipline,
              storytelling, and spiritual expression. From there, I've explored contemporary and fusion styles, always
              carrying the grace and precision of classical training into new forms of movement.
            </p>
            <Button className="group bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
              <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Watch Performance Videos
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-2xl flex items-center justify-center overflow-hidden">
              <img
                src="/bharatnatyam-dancer-in-traditional-pose-digital-ar.png"
                alt="Khushi performing Bharatnatyam in traditional costume"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center text-gray-900">Recent Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                    <achievement.icon className="h-6 w-6 text-pink-600" />
                  </div>
                  <CardTitle className="text-lg text-gray-900">{achievement.title}</CardTitle>
                  <Badge variant="outline" className="w-fit border-purple-300 text-purple-700">
                    {achievement.year}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm text-pretty">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
