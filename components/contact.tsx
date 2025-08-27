import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, Heart, Gamepad2 } from "lucide-react"

export function Contact() {
  const contactInfo = [
    {
      name: "Email",
      icon: Mail,
      value: "khushidwivedi460@gmail.com",
      description: "Let's collaborate on projects",
      color: "bg-blue-100 text-blue-600 hover:bg-blue-200",
    },
    {
      name: "Phone",
      icon: Phone,
      value: "+91 9399751934",
      description: "Call for opportunities",
      color: "bg-green-100 text-green-600 hover:bg-green-200",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-white">Get In Touch</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto text-pretty">
            Interested in collaborating on software development projects, game development, or creative endeavors? I'd
            love to connect and discuss opportunities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
          {contactInfo.map((contact) => (
            <Card
              key={contact.name}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-white/10 backdrop-blur-sm border-white/20"
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${contact.color}`}
                >
                  <contact.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-2 text-white">{contact.name}</h3>
                <p className="text-sm text-gray-300 mb-2 text-pretty">{contact.description}</p>
                <p className="text-lg font-mono text-cyan-300">{contact.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-gray-300 mb-4">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-pink-400 animate-pulse" />
            <span>and</span>
            <Gamepad2 className="h-4 w-4 text-cyan-400 animate-bounce" />
            <span>by Khushi Dwiwedi</span>
          </div>
          <p className="text-sm text-gray-400">
            © 2024 Khushi Dwiwedi. Frontend Developer passionate about technology and creative expression.
          </p>
        </div>
      </div>
    </section>
  )
}
