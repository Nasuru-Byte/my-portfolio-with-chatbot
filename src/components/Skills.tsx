import { Code2, FileCode, Server, Layout, GitBranch, Plug } from "lucide-react";

const skills = [
  { name: "React", icon: Code2, description: "Building interactive UIs" },
  { name: "JavaScript / TypeScript", icon: FileCode, description: "Modern web development" },
  { name: "Node.js", icon: Server, description: "Server-side applications" },
  { name: "HTML & CSS", icon: Layout, description: "Responsive layouts" },
  { name: "Git & GitHub", icon: GitBranch, description: "Version control" },
  { name: "REST APIs", icon: Plug, description: "API integration" },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group p-6 rounded-2xl bg-card border border-border hover-lift cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <skill.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{skill.name}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
