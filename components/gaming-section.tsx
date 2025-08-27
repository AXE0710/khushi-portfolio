import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Sparkles, Zap } from "lucide-react"

export function GamingSection() {
  const projects = [
    {
      title: "Simple Chatbot",
      description: "A rule-based chatbot using C++ that responds to basic user queries through keyword recognition.",
      tech: ["C++", "Conditional Statements", "Keyword Recognition"],
      features: [
        "Recognizes and responds to common greetings and simple questions",
        "Keyword-based response system using conditional statements",
        "Customizable question-response pairs for expanded interaction",
        "Console-based interface with clear structured dialogue flow",
      ],
      status: "Completed",
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      title: "Library Management System",
      description: "Developed a console-based Library Management system in C++ to manage books efficiently.",
      tech: ["C++", "File Handling", "User Authentication"],
      features: [
        "Add, search, and delete book records",
        "Issue and return book functionality with due-date tracking",
        "User Authentication for admin and student roles",
        "Console-based interface for easy navigation",
      ],
      status: "Completed",
      icon: <Zap className="h-5 w-5" />,
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-foreground via-muted-foreground/20 to-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-full animate-glow">
              <Code className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">My Projects</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Console-based applications built with C++ showcasing programming fundamentals and problem-solving skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card/90 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 group hover:shadow-2xl hover:-translate-y-2 animate-glow"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      {project.icon}
                    </div>
                    <CardTitle className="text-card-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </div>
                  <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30">
                    {project.status}
                  </Badge>
                </div>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="text-xs border-accent/50 text-accent hover:bg-accent/10 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-card-foreground flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Key Features:
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 group/item hover:text-card-foreground transition-colors"
                      >
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 group-hover/item:bg-primary transition-colors"></div>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
