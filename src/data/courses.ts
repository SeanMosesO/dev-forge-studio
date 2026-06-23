export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  instructor: string;
  price: string;
  image: string;
  curriculum: string[];
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Modern Web Development Fundamentals',
    description: 'Master the basics of HTML, CSS, and JavaScript. Build your first responsive website from scratch.',
    level: 'Beginner',
    duration: '8 Weeks',
    instructor: 'Sean Morgan',
    price: '$199',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1d2d7a95-059c-413a-9266-67c111238b77/beginner-course-0a022f58-1782242731779.webp',
    curriculum: [
      'Introduction to HTML5 & Semantic Elements',
      'Modern CSS: Flexbox & Grid',
      'JavaScript ES6+ Basics',
      'DOM Manipulation & Event Handling',
      'Final Project: Personal Portfolio'
    ]
  },
  {
    id: '2',
    title: 'React & Mobile App Mastery',
    description: 'Deep dive into React 19, Hooks, and State Management. Learn to build cross-platform mobile apps.',
    level: 'Intermediate',
    duration: '12 Weeks',
    instructor: 'Alex Chen',
    price: '$349',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1d2d7a95-059c-413a-9266-67c111238b77/intermediate-course-e0154070-1782242731713.webp',
    curriculum: [
      'Advanced React Hooks (useMemo, useCallback)',
      'Context API vs Redux Toolkit',
      'React Native Foundation',
      'Authentication & API Integration',
      'Publishing to App Stores'
    ]
  },
  {
    id: '3',
    title: 'Cloud Architecture & Scalable Systems',
    description: 'Learn to design and deploy enterprise-level systems on AWS and Azure using microservices.',
    level: 'Advanced',
    duration: '16 Weeks',
    instructor: 'Sarah Jenkins',
    price: '$499',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1d2d7a95-059c-413a-9266-67c111238b77/advanced-course-5e3ee8d9-1782242731710.webp',
    curriculum: [
      'Microservices Architecture Patterns',
      'Kubernetes & Docker Orchestration',
      'Serverless Computing with AWS Lambda',
      'Database Scaling & Optimization',
      'CI/CD Pipeline Automation'
    ]
  },
  {
    id: '4',
    title: 'Python for Data Science & AI',
    description: 'Harness the power of Python to analyze data and build machine learning models.',
    level: 'Intermediate',
    duration: '10 Weeks',
    instructor: 'Michael Scott',
    price: '$299',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1d2d7a95-059c-413a-9266-67c111238b77/beginner-course-0a022f58-1782242731779.webp',
    curriculum: [
      'NumPy & Pandas for Data Manipulation',
      'Data Visualization with Matplotlib & Seaborn',
      'Machine Learning with Scikit-Learn',
      'Neural Networks with TensorFlow',
      'AI Project Deployment'
    ]
  }
];
