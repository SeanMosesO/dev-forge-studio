import { BookOpen, Users, Zap, Award } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-10 h-10 text-primary" />,
    title: "Fast-Track Learning",
    description: "Curriculum designed to get you job-ready in months, not years, focusing on high-demand skills."
  },
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: "Expert Mentorship",
    description: "Learn directly from senior engineers who have worked at top tech companies worldwide."
  },
  {
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    title: "Modern Curriculum",
    description: "Our courses are updated weekly to keep pace with the rapidly evolving tech landscape."
  },
  {
    icon: <Award className="w-10 h-10 text-primary" />,
    title: "Project-Based",
    description: "Build a professional portfolio while you learn, with real-world projects and code reviews."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why SeanMOTech?</h2>
          <p className="text-muted-foreground text-lg">
            We don't just teach code. We build careers through innovative training methods 
            and a community-driven environment.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-muted/50 border hover:border-primary transition-all group">
              <div className="mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
