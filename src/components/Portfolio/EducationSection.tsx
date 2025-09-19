import { GraduationCap, Calendar, Award } from 'lucide-react';

const EducationSection = () => {
  const education = [
    {
      degree: "B.E. in Computer Science & Engineering",
      institution: "Cambridge Institute",
      duration: "2021 - 2025",
      score: "86%",
      icon: GraduationCap,
      level: "Undergraduate"
    },
    {
      degree: "Intermediate (PCM)",
      institution: "Srichaitanya",
      duration: "2019 - 2021",
      score: "96.6%",
      icon: Award,
      level: "Higher Secondary"
    },
    {
      degree: "SSC",
      institution: "Adarsha",
      duration: "2018 - 2019",
      score: "98%",
      icon: Award,
      level: "Secondary"
    }
  ];

  return (
    <section id="education" className="py-20 px-8 bg-gradient-to-b from-background to-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>
        
        <div className="space-y-8">
          {education.map((edu, index) => {
            const IconComponent = edu.icon;
            return (
              <div 
                key={index} 
                className="card-futuristic animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{edu.degree}</h3>
                        <p className="text-primary font-medium mb-1">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground">{edu.level}</p>
                      </div>
                      
                      <div className="mt-4 md:mt-0 text-right">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="text-2xl font-bold text-gradient">{edu.score}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;