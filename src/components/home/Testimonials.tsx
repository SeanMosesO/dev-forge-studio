import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: "John Doe",
    role: "Junior Web Developer",
    content: "SeanMOTech changed my life. I went from zero coding knowledge to landing a job at a top startup in 6 months.",
    avatar: "JD"
  },
  {
    name: "Sarah Smith",
    role: "Full Stack Engineer",
    content: "The advanced cloud architecture course was exactly what I needed to level up my career. Highly recommended!",
    avatar: "SS"
  },
  {
    name: "David Lee",
    role: "Software Architect",
    content: "The quality of instructors at SeanMOTech is unparalleled. They actually know what it takes to build real systems.",
    avatar: "DL"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Students Say</h2>
          <p className="text-muted-foreground text-lg">
            Join thousands of successful graduates who have transformed their careers with us.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-background p-8 rounded-2xl border shadow-sm flex flex-col h-full">
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-muted-foreground italic mb-8 flex-grow">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarFallback>{t.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
