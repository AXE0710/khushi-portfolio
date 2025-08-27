import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Palette, Eye, Heart } from "lucide-react"

export function DrawingSection() {
  const artworks = [
    {
      title: "Bharatnatyam Grace",
      description: "Traditional dance poses captured in digital art, celebrating classical Indian dance forms.",
      medium: "Digital Art",
      category: "Dance Art",
      image: "/bharatnatyam-dancer-in-traditional-pose-digital-ar.png",
    },
    {
      title: "Pixel Portraits",
      description: "Character designs for my game projects, bringing personalities to life through pixel art.",
      medium: "Pixel Art",
      category: "Game Art",
      image: "/pixel-art-character-portraits-for-games.png",
    },
    {
      title: "Code Visualizations",
      description: "Abstract representations of algorithms and data structures through artistic interpretation.",
      medium: "Mixed Media",
      category: "Tech Art",
      image: "/abstract-visualization-of-code-and-algorithms.png",
    },
    {
      title: "Dance in Motion",
      description: "Capturing the fluidity and emotion of dance through dynamic illustrations.",
      medium: "Digital Painting",
      category: "Dance Art",
      image: "/dynamic-dance-movement-illustration.png",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="h-8 w-8 text-amber-600" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Digital Art & Drawing</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expressing creativity through visual storytelling, from traditional dance art to game character designs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {artworks.map((artwork, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group bg-white/80 backdrop-blur-sm"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={artwork.image || "/placeholder.svg"}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-gray-900 group-hover:text-amber-600 transition-colors">
                    {artwork.title}
                  </CardTitle>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                    {artwork.category}
                  </Badge>
                </div>
                <CardDescription className="text-gray-600">{artwork.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-pink-300 text-pink-700">
                    {artwork.medium}
                  </Badge>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-amber-400 text-amber-600 hover:bg-amber-400 hover:text-white bg-transparent"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button size="sm" variant="ghost" className="text-pink-600 hover:text-pink-700 hover:bg-pink-50">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
