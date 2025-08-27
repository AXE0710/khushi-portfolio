import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Code2, Zap, Palette } from "lucide-react"

export function CodingSection() {
  const skills = [
    { name: "JavaScript", level: "Advanced" },
    { name: "React", level: "Advanced" },
    { name: "Node.js", level: "Intermediate" },
    { name: "Python", level: "Intermediate" },
    { name: "TypeScript", level: "Intermediate" },
    { name: "CSS/Tailwind", level: "Advanced" },
  ]

  const projects = [
    {
      title: "Dance Studio Management",
      description:
        "A full-stack web application for managing dance classes, student enrollment, and performance scheduling.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      icon: Code2,
      color: "text-primary",
    },
    {
      title: "Choreography Planner",
      description: "Interactive tool for planning dance routines with music synchronization and movement notation.",
      tech: ["Vue.js", "Web Audio API", "Canvas"],
      icon: Zap,
      color: "text-secondary",
    },
    {
      title: "Portfolio Website",
      description: "Responsive personal portfolio showcasing both coding projects and dance performances.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      icon: Palette,
      color: "text-accent",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Code: My Digital <span className="text-secondary">Canvas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I build applications that solve real problems, combining technical expertise with creative thinking to
            create meaningful digital experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Technical Skills</h3>
            <div className="space-y-4 mb-8">
              {skills.map((skill) => (
                <div key={skill.name} className="flex justify-between items-center p-4 bg-card rounded-lg">
                  <span className="font-medium">{skill.name}</span>
                  <Badge variant={skill.level === "Advanced" ? "default" : "secondary"}>{skill.level}</Badge>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground mb-6 text-pretty">
              My coding journey started with curiosity and has evolved into a passion for creating clean, efficient, and
              user-friendly applications. I enjoy the problem-solving aspect and the satisfaction of bringing ideas to
              life through code.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" className="group bg-transparent">
                <Github className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                GitHub Profile
              </Button>
              <Button variant="outline" className="group bg-transparent">
                <ExternalLink className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Live Projects
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl flex items-center justify-center">
              <img
                src="/modern-workspace-with-multiple-monitors-showing-co.png"
                alt="Khushi's coding workspace"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Featured Projects</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4`}>
                    <project.icon className={`h-6 w-6 ${project.color}`} />
                  </div>
                  <CardTitle className="text-lg text-balance">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm text-pretty">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button size="sm" variant="ghost" className="w-full group">
                    View Project
                    <ExternalLink className="ml-2 h-3 w-3 group-hover:scale-110 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
