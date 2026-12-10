export const testimonials = [
  {
    id: 1,
    name: 'Arjun Verma',
    course: 'MERN Stack Development',
    batch: 'Weekend Batch - Jan 2024',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The MERN stack course at ProgiCode was exactly what I needed to transition into full-stack development. The instructors have real industry experience and the project-based approach helped me build a strong portfolio. Got placed within 2 months of completion.',
    outcome: 'Placed as Full Stack Developer',
    company: 'Tech Solutions Pvt Ltd',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    course: 'Python & Django Development',
    batch: 'Weekday Batch - Feb 2024',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Coming from a non-CS background, I was worried about keeping up. But the Python basics module gave me a solid foundation. The Django projects were challenging but rewarding. The placement team helped me prepare for interviews effectively.',
    outcome: 'Placed as Python Developer',
    company: 'Digital Innovations',
  },
  {
    id: 3,
    name: 'Mohit Singh',
    course: 'ASP.NET Core Development',
    batch: 'Weekend Batch - Dec 2023',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Excellent curriculum covering modern .NET development. The focus on Web API, Entity Framework, and Azure deployment is exactly what companies look for. Small batch size meant personal attention from trainers.',
    outcome: 'Placed as .NET Developer',
    company: 'Enterprise Systems Inc',
  },
  {
    id: 4,
    name: 'Anjali Gupta',
    course: 'Flutter App Development',
    batch: 'Weekday Batch - Mar 2024',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    text: 'Flutter course was well-structured with hands-on coding from day one. The state management module (Riverpod/Bloc) was particularly valuable. Published my first app to Play Store during the course!',
    outcome: 'Freelance Mobile Developer',
    company: 'Self-employed',
  },
  {
    id: 5,
    name: 'Rahul Tiwari',
    course: 'Java Programming (Spring Boot)',
    batch: 'Weekend Batch - Jan 2024',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Best Java training in Lucknow. Spring Boot, Security, and microservices concepts were taught with practical examples. The mock interviews and resume building sessions were extremely helpful for placement.',
    outcome: 'Placed as Java Developer',
    company: 'FinTech Solutions',
  },
  {
    id: 6,
    name: 'Sneha Patel',
    course: 'UI/UX Designing',
    batch: 'Weekday Batch - Feb 2024',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The design course focused heavily on practical work - we built 3 complete case studies for our portfolio. Figma mastery, design systems, and developer handoff skills are exactly what hiring managers want.',
    outcome: 'Placed as UI/UX Designer',
    company: 'Creative Digital Agency',
  },
];

export const demoTestimonials = [
  {
    id: 1,
    name: 'Demo Student 1',
    course: 'MERN Stack Development',
    batch: 'Demo Session Attendee',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The free demo class gave me a clear picture of the teaching methodology. The instructor explained complex concepts simply. Decided to enroll immediately after.',
  },
  {
    id: 2,
    name: 'Demo Student 2',
    course: 'Python & Django',
    batch: 'Demo Session Attendee',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Attended the Python demo session. The trainer covered basics and showed a live Django project. Very practical approach. Highly recommended for beginners.',
  },
];

export function getTestimonialsByCourse(courseSlug) {
  const courseMap = {
    'mern-stack-development': 'MERN Stack Development',
    'python-django': 'Python & Django Development',
    'aspnet-core': 'ASP.NET Core Development',
    'flutter-app-development': 'Flutter App Development',
    'java-programming': 'Java Programming (Spring Boot)',
    'uiux-designing': 'UI/UX Designing',
  };
  const courseTitle = courseMap[courseSlug];
  return testimonials.filter(t => t.course === courseTitle);
}