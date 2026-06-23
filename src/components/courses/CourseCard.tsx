import { Course } from '@/data/courses';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-lg transition-all border-muted">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <Badge variant={
            course.level === 'Beginner' ? 'secondary' : 
            course.level === 'Intermediate' ? 'default' : 'destructive'
          }>
            {course.level}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="p-6">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
          <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course.instructor}</span>
        </div>
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{course.title}</h3>
      </CardHeader>
      
      <CardContent className="px-6 pb-6 pt-0 flex-grow">
        <p className="text-muted-foreground text-sm line-clamp-2">
          {course.description}
        </p>
      </CardContent>
      
      <CardFooter className="p-6 pt-0 mt-auto border-t flex items-center justify-between">
        <span className="text-lg font-bold text-primary">{course.price}</span>
        <Button variant="ghost" className="gap-2 group/btn" asChild>
          <Link to={`/courses/${course.id}`}>
            Details <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
