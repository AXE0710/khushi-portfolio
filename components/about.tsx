import { Card, CardContent } from "@/components/ui/card"
import { Code, GraduationCap, Gamepad2, Palette } from "lucide-react"

export function About() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-background via-muted to-card">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-foreground">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Skilled Programmer with 1+ years of experience in software design, development and integration. Good
            knowledge of C/C++ programming language and moderate knowledge of JavaScript. I am passionate about learning
            new technologies, adhering to industry best practices, and contributing to high-quality, efficient backend
            code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 animate-glow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300 animate-float">
                <Code className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-primary transition-colors">
                Programming
              </h3>
              <p className="text-muted-foreground text-pretty">
                Proficient in C/C++ programming language with experience in JavaScript (Node.js) and NoSQL databases
                like MongoDB.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 bg-card/80 backdrop-blur-sm border-border hover:border-secondary/50 animate-glow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-all duration-300 animate-float">
                <GraduationCap className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-secondary transition-colors">
                Education
              </h3>
              <p className="text-muted-foreground text-pretty">
                B.Tech in Computer Science and Engineering from Baderia Global Institute of Engineering and Management,
                Jabalpur.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 bg-card/80 backdrop-blur-sm border-border hover:border-accent/50 animate-glow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-all duration-300 animate-float">
                <Gamepad2 className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-accent transition-colors">
                Game Development
              </h3>
              <p className="text-muted-foreground text-pretty">
                Passionate about game development and creating interactive experiences. Also enjoy playing games and
                chess as hobbies.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 bg-card/80 backdrop-blur-sm border-border hover:border-chart-5/50 animate-glow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-chart-5/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-chart-5/20 transition-all duration-300 animate-float">
                <Palette className="h-8 w-8 text-chart-5" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-chart-5 transition-colors">
                Creative Arts
              </h3>
              <p className="text-muted-foreground text-pretty">
                Enjoy dancing and drawing as creative outlets. These artistic pursuits complement my technical skills
                and inspire innovative solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
