import { ArrowDown, Code, Gamepad2, Palette, Trophy } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted to-card overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 rounded-lg bg-primary animate-float rotate-45" />
        <div className="absolute bottom-32 right-16 w-24 h-24 rounded-full bg-secondary animate-bounce" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent opacity-60 animate-spin rounded-lg" />
        <div className="absolute top-1/3 right-1/3 w-20 h-20 border-4 border-primary rounded-full animate-ping" />
        <div className="absolute bottom-1/4 left-1/3 w-12 h-12 bg-chart-5 rounded-full animate-pulse" />
      </div>

      <div className="container mx-auto px-4 text-center z-10">
        <div className="max-w-4xl mx-auto animate-slide-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance text-foreground">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-glow">
              Khushi Dwiwedi
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            <span className="text-primary font-semibold">Frontend Developer</span> with 1+ years of experience in
            software design, development and integration. Passionate about learning new technologies and creating
            efficient, high-quality code.
          </p>

          <div className="flex flex-wrap gap-6 justify-center items-center mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-primary transition-colors">
              <Code className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-card-foreground">C/C++</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-secondary transition-colors">
              <Code className="h-5 w-5 text-secondary" />
              <span className="text-sm font-medium text-card-foreground">JavaScript</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-accent transition-colors">
              <Gamepad2 className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium text-card-foreground">Game Dev</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-chart-5 transition-colors">
              <Palette className="h-5 w-5 text-chart-5" />
              <span className="text-sm font-medium text-card-foreground">Drawing</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border hover:border-primary transition-colors">
              <Trophy className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-card-foreground">Dancing</span>
            </div>
          </div>

          <div className="animate-bounce mt-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary/30 hover:border-primary transition-colors">
              <ArrowDown className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
