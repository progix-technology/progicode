export const generalFAQs = [
  {
    id: 1,
    question: 'What courses are available at ProgiCode?',
    answer: 'We offer 16 industry-focused offline IT courses in Lucknow: Launchpad (Campus to Career), SkillX Labs, MERN Stack, Python Stack, PHP (Laravel), Java, ASP.NET Core, Advanced JavaScript, Web Designing, Programming & Frameworks, Flutter, Android, Data Science, AI & ML, Digital Marketing, and UI/UX Designing.',
  },
  {
    id: 2,
    question: 'Do you provide offline classroom training?',
    answer: 'Yes, all our training programs are conducted in-person at our state-of-the-art training center in Gomti Nagar, Lucknow. We believe hands-on, classroom-based learning with direct mentor interaction provides the best educational outcomes.',
  },
  {
    id: 3,
    question: 'What is the duration of each course?',
    answer: 'Course durations range from 3 Months (Advanced JavaScript, Web Designing, Programming & Frameworks, UI/UX Designing) to 3–6 Months for comprehensive tracks (Launchpad, SkillX Labs, MERN Stack, Python Stack, PHP Laravel, Java, ASP.NET Core, Flutter, Android, Data Science, AI & ML, and Digital Marketing).',
  },
  {
    id: 4,
    question: 'What are the course fees?',
    answer: 'Course fees vary by program and batch type. We offer competitive pricing with flexible payment options. Please contact us at +91 89532 08952 or fill the enquiry form for detailed fee structure and current offers.',
  },
  {
    id: 5,
    question: 'Do you provide demo classes?',
    answer: 'Yes, we offer free demo classes for all courses before batch commencement, strictly on an offline basis at our Gomti Nagar, Lucknow training center. Offline demo sessions let you experience our classroom teaching methodology, meet trainers in person, and inspect our labs. Book your free offline demo through our website or call us.',
  },
  {
    id: 6,
    question: 'Can beginners join these courses?',
    answer: 'Absolutely! Several courses are designed for beginners: Python & Django, PHP & WordPress, Flutter, Java Programming, SEO & Digital Marketing, and UI/UX Designing start from fundamentals. MERN Stack and ASP.NET Core require basic programming knowledge.',
  },
  {
    id: 7,
    question: 'Do you provide in-office training and a job at PROGIX after completion?',
    answer: 'Yes! We train freshers and learners directly inside our own Gomti Nagar, Lucknow office through our paid 3 Months and 6 Months training & apprenticeship programs. Upon successful completion of training and project evaluation, PROGIX TECHNOLOGIES LLP provides in-house job opportunities directly within our own company.',
  },
  {
    id: 8,
    question: 'Are certificates provided?',
    answer: 'Yes, upon successful completion of course or apprenticeship requirements including attendance, assignments, and final project, students receive a verified ProgiCode (PROGIX TECHNOLOGIES LLP) completion certificate.',
  },
  {
    id: 9,
    question: 'What is the difference between 3 Months and 6 Months Apprenticeship?',
    answer: 'The 3 Months Apprenticeship focuses on core technology hands-on practice and 1 complete live project. The 6 Months Apprenticeship provides deeper architecture training, API & database engineering, and 2–3 production-grade projects.',
  },
  {
    id: 10,
    question: 'What is the batch size?',
    answer: 'We maintain small batch sizes of 15-25 students to ensure personalized attention, effective doubt resolution, and quality practical sessions for each student.',
  },
  {
    id: 11,
    question: 'What are the class timings?',
    answer: 'We offer flexible timings: Weekend batches (Saturday-Sunday, 3-4 hours), Weekday morning batches (10 AM - 12 PM), and Weekday evening batches (6 PM - 9 PM). Exact timings vary by course and batch.',
  },
  {
    id: 12,
    question: 'Where is the training center located?',
    answer: 'Our training center is at D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010, India. Easily accessible by metro and public transport.',
  },
];

export const courseSpecificFAQs = {
  'mern-stack-development': [
    { question: 'Do I need to know React before joining?', answer: 'Basic JavaScript knowledge is required. React is taught from fundamentals in Module 2.' },
    { question: 'Will we learn TypeScript?', answer: 'Yes, TypeScript fundamentals are covered in Module 1 and used throughout the course.' },
    { question: 'Is deployment covered?', answer: 'Yes, Module 7 covers deployment to cloud platforms (AWS/Vercel/Netlify) with CI/CD pipelines.' },
  ],
  'python-django': [
    { question: 'Is this course only for backend?', answer: 'Primarily backend-focused, but we cover Django templates and basic frontend integration. For full-stack, consider MERN Stack course.' },
    { question: 'Which database is taught?', answer: 'PostgreSQL is the primary database for production apps. SQLite used for local development.' },
    { question: 'Is Django REST Framework included?', answer: 'Yes, a complete module (Module 4) is dedicated to building APIs with DRF.' },
  ],
  'flutter-app-development': [
    { question: 'Do I need a Mac for this course?', answer: 'For Android development, any OS works. For iOS build/testing, a Mac is required (can use cloud Mac services).' },
    { question: 'Is Dart taught from scratch?', answer: 'Yes, Module 1 covers Dart programming language completely from basics.' },
    { question: 'Will we publish apps to stores?', answer: 'Yes, the final module covers app signing, store guidelines, and deployment to Play Store/App Store.' },
  ],
  'java-programming': [
    { question: 'Which IDE is used?', answer: 'IntelliJ IDEA Community Edition is used throughout the course.' },
    { question: 'Is Spring Security covered?', answer: 'Yes, authentication, authorization, JWT, and OAuth2 are covered in detail.' },
    { question: 'Are microservices taught?', answer: 'Spring Boot microservices concepts are introduced in the advanced modules.' },
  ],
};

export function getFAQsByCategory(category) {
  switch (category) {
    case 'general':
      return generalFAQs;
    default:
      return courseSpecificFAQs[category] || [];
  }
}