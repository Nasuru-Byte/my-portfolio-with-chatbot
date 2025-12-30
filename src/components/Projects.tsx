import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Sparkles, Briefcase, CheckSquare } from "lucide-react";

const projects = [
  {
    title: "Truth Weaver",
    description: "A web application designed to present information clearly and interactively, focusing on clean UI and smooth user experience.",
    icon: Sparkles,
    tags: ["React", "UI/UX", "Interactive"],
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio showcasing my skills, projects, and contact information with a modern design.",
    icon: Briefcase,
    tags: ["React", "TypeScript", "Responsive"],
  },
  {
    title: "Task Management App",
    description: "A productivity-focused application that helps users organize and track daily tasks efficiently.",
    icon: CheckSquare,
    tags: ["React", "State Management", "Productivity"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Some of the projects I've worked on
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="group hover-lift border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl flex items-center gap-2">
                  {project.title}
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
