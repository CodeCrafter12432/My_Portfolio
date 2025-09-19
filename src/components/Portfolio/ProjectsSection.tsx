import { Server, Shield, Database, ExternalLink, Github } from 'lucide-react';
const ProjectsSection = () => {
  const projects = [{
    title: "Hospital Management System",
    description: "A comprehensive full-stack application for healthcare management featuring patient registration, doctor scheduling, and appointment management. Built with Spring Boot backend providing robust REST APIs and React.js frontend for intuitive user experience.",
    technologies: ["Spring Boot", "React.js", "REST APIs", "MySQL", "Java"],
    icon: Server,
    features: ["Patient Management", "Doctor Scheduling", "Appointment System", "Medical Records"]
  }, {
    title: "Three-Layer Data Privacy Protection",
    description: "Final Year Project focused on secure cloud storage with advanced encryption mechanisms. Implements controlled data access, multi-layer security protocols, and secure sharing capabilities using JSP and Tomcat Server architecture.",
    technologies: ["JSP", "Tomcat Server", "Java", "Security Protocols", "Cloud Storage"],
    icon: Shield,
    features: ["Data Encryption", "Access Control", "Secure Sharing", "Privacy Protection"]
  }, {
    title: "Hotel Database Management System",
    description: "A robust database management application for hotel operations featuring comprehensive CRUD operations, reservation management, and automated billing processes. Developed using Java with MySQL integration for data persistence.",
    technologies: ["Java", "MySQL", "JDBC", "Swing", "Database Design"],
    icon: Database,
    features: ["Room Management", "Reservations", "Billing System", "Customer Database"]
  }];
  return <section id="projects" className="py-20 px-8 bg-gradient-to-b from-card to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
          const IconComponent = project.icon;
          return <div key={index} className="card-futuristic group animate-fade-in" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-primary mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        {feature}
                      </li>)}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-primary mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => <span key={techIndex} className="bg-gradient-to-r from-primary/10 to-accent/10 text-primary border border-primary/20 px-2 py-1 rounded text-xs font-medium">
                        {tech}
                      </span>)}
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300">
                    <Github className="w-4 h-4" />
                    <span className="text-sm">Code</span>
                  </button>
                  
                </div>
              </div>;
        })}
        </div>
      </div>
    </section>;
};
export default ProjectsSection;