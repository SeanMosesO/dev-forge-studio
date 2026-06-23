import { Hero } from '@/components/home/Hero';
import { Features } from '@/components/home/Features';
import { Testimonials } from '@/components/home/Testimonials';
import { CourseCard } from '@/components/courses/CourseCard';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="pt-16">
      <Hero />
      <Features />
      
      {/* Featured Courses Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Start Your Journey</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Explore our most popular courses and start building your future today.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/courses">View All Courses <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Level Up Your Tech Skills?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join 10,000+ students already learning on SeanMOTech. 
              Get unlimited access to all courses and mentorship.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="rounded-full">
                <Link to="/courses">Explore All Courses</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Contact Admissions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
