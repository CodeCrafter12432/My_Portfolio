import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Software Intern",
      company: "HCL Tech",
      duration: "2025",
      location: "Remote",
      description: "Comprehensive full-stack development training focused on Java and Spring Boot for backend development, React.js for frontend interfaces. Built multiple full-stack applications with REST APIs integration and modern React frontend components.",
      skills: ["Java", "Spring Boot", "React.js", "REST APIs", "Full-Stack Development"]
    },
    {
      title: "Trainee Engineer Intern",
      company: "Cambrian Incubator Pvt. Ltd.",
      duration: "2024 - 2025",
      location: "Bengaluru",
      description: "Gained hands-on experience in software development workflows, version control systems using Git and GitHub. Participated in real-time training sessions and collaborative development projects.",
      skills: ["Git", "GitHub", "Software Development", "Version Control", "Team Collaboration"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="card-futuristic animate-fade-in"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/3">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-2/3">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-primary mb-3">Key Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;