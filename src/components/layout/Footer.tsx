import { Code2, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary mb-4">
              <Code2 className="w-6 h-6" />
              <span>SeanMOTech</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Empowering the next generation of software developers with innovative digital solutions.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-primary">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/mentors">Mentors</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-background rounded-full hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} SeanMOTech Digital Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
