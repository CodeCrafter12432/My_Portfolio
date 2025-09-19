const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="card-futuristic">
              <h3 className="text-2xl font-semibold mb-6 text-gradient">Professional Summary</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm a dedicated Full-Stack Web Developer with a strong educational background in Computer Science & Engineering. 
                Currently pursuing my B.E. degree (2021-2025) with an impressive 86% aggregate, I've gained valuable industry 
                experience through internships at leading tech companies.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                My journey includes comprehensive training in modern web technologies at HCL Tech, where I mastered 
                Java Spring Boot for backend development and React.js for creating dynamic user interfaces. I've also 
                contributed to real-world projects at Cambrian Incubator Pvt. Ltd., working with software development 
                workflows and version control systems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm passionate about building scalable web solutions and always eager to learn and implement cutting-edge 
                technologies. My goal is to create innovative applications that solve real-world problems and deliver 
                exceptional user experiences.
              </p>
            </div>
          </div>
          
          <div className="animate-slide-in-right">
            <div className="card-futuristic">
              <h3 className="text-2xl font-semibold mb-6 text-gradient">Technical Focus</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <p className="text-muted-foreground">Full-Stack Web Development</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <p className="text-muted-foreground">Modern JavaScript Frameworks</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <p className="text-muted-foreground">Backend API Development</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <p className="text-muted-foreground">Database Design & Management</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <p className="text-muted-foreground">Cloud Security Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;