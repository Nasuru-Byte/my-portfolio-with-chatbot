const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate full-stack web developer with a strong focus on building 
              modern, responsive, and user-friendly web applications.
            </p>
            <p>
              I enjoy turning ideas into real-world digital solutions using clean code 
              and scalable technologies. My approach combines technical expertise with 
              a keen eye for design and user experience.
            </p>
            <p>
              Always eager to learn, experiment, and improve my development skills. 
              I believe in writing maintainable code that stands the test of time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
