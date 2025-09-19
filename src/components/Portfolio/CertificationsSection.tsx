import { Award, Calendar, Building } from 'lucide-react';

const CertificationsSection = () => {
  const certifications = [
    {
      title: "IEEE Recognition for Cloud Data Privacy Project",
      organization: "IEEE",
      year: "2025",
      description: "Recognized by IEEE for innovative approach to three-layer data privacy protection in cloud storage systems.",
      type: "Recognition"
    },
    {
      title: "Internship Certificate",
      organization: "Cambrian Incubator Pvt. Ltd.",
      year: "2025",
      description: "Successfully completed trainee engineer internship program with focus on software development workflows and version control.",
      type: "Internship"
    },
    {
      title: "Web Development Internship",
      organization: "Encryptix",
      year: "2024",
      description: "Completed comprehensive web development internship covering modern frontend and backend technologies.",
      type: "Internship"
    }
  ];

  return (
    <section id="certifications" className="py-20 px-8 bg-gradient-to-b from-background to-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="card-futuristic group animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <span className="text-xs bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30 px-2 py-1 rounded-full font-medium">
                    {cert.type}
                  </span>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold mb-4 leading-tight">{cert.title}</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building className="w-4 h-4" />
                  <span className="text-sm">{cert.organization}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{cert.year}</span>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;