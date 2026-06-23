import { useParams, Link } from 'react-router-dom';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  Users, 
  Calendar, 
  BookOpen,
  ArrowLeft
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold mb-4">Course Not Found</h2>
        <Button asChild>
          <Link to="/courses">Back to Catalog</Link>
        </Button>
      </div>
    );
  }

  const handleEnroll = () => {
    toast.success(`Welcome! You have successfully enrolled in ${course.title}.`);
  };

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4">
        <Button variant="ghost" className="mb-8 gap-2" asChild>
          <Link to="/courses"><ArrowLeft className="w-4 h-4" /> Back to Catalog</Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Badge className="mb-4" variant={
              course.level === 'Beginner' ? 'secondary' : 
              course.level === 'Intermediate' ? 'default' : 'destructive'
            }>
              {course.level}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {course.description}
            </p>

            <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-xl border">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <BookOpen className="text-primary w-6 h-6" /> What you'll learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.curriculum.map((item, index) => (
                    <div key={index} className="flex gap-3 p-4 bg-muted/50 rounded-xl border">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.curriculum.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-xl hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </span>
                        <span className="font-semibold">{item}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="p-8 bg-card border rounded-3xl shadow-lg">
                <div className="text-3xl font-bold text-primary mb-6">{course.price}</div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="flex items-center gap-2 text-muted-foreground"><Clock className="w-4 h-4" /> Duration</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="flex items-center gap-2 text-muted-foreground"><Users className="w-4 h-4" /> Instructor</span>
                    <span className="font-semibold">{course.instructor}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4" /> Start Date</span>
                    <span className="font-semibold">Immediate Access</span>
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full h-12 text-lg font-bold rounded-xl" size="lg">Enroll Now</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Enroll in {course.title}</DialogTitle>
                      <DialogDescription>
                        You're one step away from starting your journey. Confirm your enrollment below.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-6 border rounded-xl p-4 bg-muted/30">
                      <div className="flex justify-between mb-2">
                        <span>Course Fee</span>
                        <span className="font-bold">{course.price}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Platform Access</span>
                        <span className="text-green-600 font-medium">Included</span>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" className="sm:flex-1">Cancel</Button>
                      <DialogTrigger asChild>
                        <Button className="sm:flex-1" onClick={handleEnroll}>Confirm Enrollment</Button>
                      </DialogTrigger>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                
                <p className="text-center text-xs text-muted-foreground mt-4">
                  30-Day Money-Back Guarantee
                </p>
              </div>

              <div className="p-8 bg-primary/5 border border-primary/10 rounded-3xl">
                <h3 className="font-bold mb-4">Enterprise Solutions</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Looking to train your team? We offer customized packages for companies and organizations.
                </p>
                <Button variant="link" className="p-0 h-auto text-primary">Learn about Team Plans →</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
