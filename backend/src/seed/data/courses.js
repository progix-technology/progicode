export const courseCategories = [
  { id: 'web-development', name: 'Web Development', count: 5 },
  { id: 'programming', name: 'Programming & Backend', count: 3 },
  { id: 'mobile-development', name: 'Mobile Development', count: 2 },
  { id: 'data-ai', name: 'Data Science & AI', count: 2 },
  { id: 'designing', name: 'UI/UX Designing', count: 1 },
  { id: 'digital-marketing', name: 'Digital Marketing', count: 1 },
  { id: 'career-tracks', name: 'Career & Skill Labs', count: 2 },
];

export const courses = [
  {
    id: 1,
    slug: 'launchpad-campus-to-career',
    title: 'Launchpad: From Campus to Career',
    shortDescription:
      'For B.Tech, BCA, MCA & Diploma CSE students — master MERN, PHP (Laravel), Python, Java, or App Development with capstone deployment.',
    description:
      'A career-first offline training track conducted at ProgiCode (inside PROGIX TECHNOLOGIES LLP), Gomti Nagar, Lucknow. Tailored for engineering and computer application students to transition from college classrooms to production software development, complete with capstone builds, demo day, and direct in-house job evaluation.',
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'career-tracks',
    skills: [
      'Full-Stack Foundations',
      'MERN / Python / Java / PHP',
      'Git & Agile Workflows',
      'REST APIs & Databases',
      'Cloud Deployment',
      'Capstone Demo Day',
    ],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Programming & Engineering Foundations',
        topics: ['Problem Solving & Logic', 'Git & GitHub Workflows', 'HTML5, CSS3 & Modern JS', 'SQL & NoSQL Basics'],
      },
      {
        module: 'Module 2',
        title: 'Primary Tech Stack Specialization',
        topics: ['Choose MERN / Python / Laravel / Java / Flutter', 'Architecture & MVC/REST Design', 'Authentication & Security'],
      },
      {
        module: 'Module 3',
        title: 'Database, APIs & Performance',
        topics: ['Schema Design', 'Query Optimization', 'Third-Party Integrations', 'Testing & Debugging'],
      },
      {
        module: 'Module 4',
        title: 'Capstone Build, Deployment & Career Readiness',
        topics: ['End-to-End Production App', 'Cloud Hosting & CI/CD Basics', 'Code Reviews & In-House Hiring Evaluation'],
      },
    ],
    projects: ['Full-Stack Enterprise Portal', 'SaaS Admin & Analytics System', 'Capstone Production App'],
    careerPaths: ['Full-Stack Software Engineer', 'Backend Developer', 'Frontend / Mobile Developer'],
    faqs: [
      {
        q: 'Who should join Launchpad: From Campus to Career?',
        a: 'B.Tech, BCA, MCA, and Diploma (CS/IT) students or freshers looking for structured end-to-end software development training in Lucknow.',
      },
      {
        q: 'Are there in-house job opportunities after completion?',
        a: 'Yes! Upon successful completion of training and capstone evaluation, top performers are considered directly for in-house roles at PROGIX TECHNOLOGIES LLP.',
      },
    ],
    relatedCourses: ['mern-stack-development', 'python-stack', 'skillx-labs'],
  },
  {
    id: 2,
    slug: 'skillx-labs',
    title: 'SkillX Labs',
    shortDescription:
      'Go beyond textbook coding — solve real startup & business engineering problems through hands-on lab sprints inside our IT office.',
    description:
      'SkillX Labs at ProgiCode immerses B.Tech, BCA, MCA, and Diploma students in real-world product engineering challenges. Work on practical problem statements, system logic, team sprints, and live modules under active software engineers in Lucknow.',
    thumbnail:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Intermediate',
    category: 'career-tracks',
    skills: [
      'Real Startup Problem Solving',
      'System Logic & Architecture',
      'Agile Team Sprints',
      'API & Workflow Automation',
      'Code Reviews',
      'Production Debugging',
    ],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Product Thinking & Problem Breakdown',
        topics: ['Requirement Analysis', 'Database & API Blueprinting', 'Edge-Case Logic'],
      },
      {
        module: 'Module 2',
        title: 'Sprint Execution & Collaborative Coding',
        topics: ['Feature Branching & PR Reviews', 'Modular Backend & UI Components', 'Error Handling'],
      },
      {
        module: 'Module 3',
        title: 'Scale, Security & Live Delivery',
        topics: ['Performance Profiling', 'Security Hardening', 'Live Demo & Technical Assessment'],
      },
    ],
    projects: ['Multi-Tenant Business Workflow Engine', 'Automated Operations Dashboard'],
    careerPaths: ['Product Engineer', 'Associate Software Developer', 'Problem-Solving Specialist'],
    faqs: [
      {
        q: 'How is SkillX Labs different from regular courses?',
        a: 'Instead of passive lectures, you spend 80%+ of your time solving real business and startup problem statements in a real IT office environment.',
      },
    ],
    relatedCourses: ['launchpad-campus-to-career', 'mern-stack-development', 'programming-and-frameworks'],
  },
  {
    id: 3,
    slug: 'mern-stack-development',
    title: 'MERN Stack',
    shortDescription:
      'Develop modern web applications using MongoDB, Express.js, React, and Node.js with focus on scalability, performance, and clean architecture.',
    description:
      'Master full-stack JavaScript engineering in our offline Lucknow labs. Build fast, scalable single-page applications and secure RESTful backends using MongoDB, Express.js, React.js, Redux Toolkit, and Node.js with production deployment.',
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Intermediate',
    category: 'web-development',
    skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux Toolkit', 'REST APIs', 'JWT Auth', 'Cloud Deployment'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Modern JavaScript (ES6+) & Async Architecture',
        topics: ['Closures & Scope', 'Promises & Async/Await', 'Modules', 'Array/Object Patterns'],
      },
      {
        module: 'Module 2',
        title: 'React.js & State Management',
        topics: ['Hooks & Custom Hooks', 'React Router', 'Context API & Redux Toolkit', 'Performance Optimization'],
      },
      {
        module: 'Module 3',
        title: 'Node.js, Express.js & MongoDB (Mongoose)',
        topics: ['REST API Architecture', 'Mongoose Schemas & Aggregation', 'JWT & RBAC Security', 'File Uploads'],
      },
      {
        module: 'Module 4',
        title: 'Production Architecture & Deployment',
        topics: ['Clean Folder Architecture', 'Payment Gateway Integration', 'CI/CD & Cloud Hosting'],
      },
    ],
    projects: ['Full-Stack E-Commerce Platform', 'CRM & Lead Management Portal', 'Real-Time Project Tracker'],
    careerPaths: ['MERN Stack Developer', 'React.js Developer', 'Node.js Backend Engineer', 'Full-Stack Developer'],
    faqs: [
      {
        q: 'Do we build live projects during MERN Stack training?',
        a: 'Yes, you build end-to-end production-style MERN applications with JWT auth, admin dashboards, and live deployment.',
      },
    ],
    relatedCourses: ['advanced-javascript', 'python-stack', 'aspnet-core'],
  },
  {
    id: 4,
    slug: 'python-stack',
    title: 'Python Stack',
    shortDescription:
      'Master Python programming by building real web applications, REST APIs, and scalable backend architectures.',
    description:
      'From core Python and Object-Oriented Programming to full-stack web development with Django, Django REST Framework, FastAPI, and PostgreSQL — build real-world applications guided by working Python developers in Gomti Nagar, Lucknow.',
    thumbnail:
      'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'programming',
    skills: ['Python 3', 'OOP & Data Structures', 'Django', 'Django REST Framework', 'FastAPI', 'PostgreSQL', 'Git', 'Deployment'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Core & Advanced Python',
        topics: ['Data Types & Control Flow', 'Functions, Decorators & Generators', 'OOP Principles', 'File & Exception Handling'],
      },
      {
        module: 'Module 2',
        title: 'Web Development with Django',
        topics: ['MVT Architecture', 'ORM Models & Migrations', 'Authentication & Admin Panel', 'Dynamic Views'],
      },
      {
        module: 'Module 3',
        title: 'REST APIs with DRF & FastAPI',
        topics: ['Serializers & ViewSets', 'JWT Authentication', 'FastAPI Async Endpoints', 'PostgreSQL Optimization'],
      },
      {
        module: 'Module 4',
        title: 'Live Project & Cloud Deployment',
        topics: ['Production Configuration', 'Docker Basics', 'End-to-End Capstone Build'],
      },
    ],
    projects: ['Inventory & Billing Management System', 'REST API Backend + Admin Portal', 'Automated Business Dashboard'],
    careerPaths: ['Python Developer', 'Django Backend Engineer', 'FastAPI Developer', 'Full-Stack Python Engineer'],
    faqs: [
      {
        q: 'Can beginners join Python Stack?',
        a: 'Yes, we start from core Python fundamentals before advancing into Django, REST APIs, databases, and full project builds.',
      },
    ],
    relatedCourses: ['data-science', 'ai-ml', 'mern-stack-development'],
  },
  {
    id: 5,
    slug: 'php-laravel',
    title: 'PHP (Laravel)',
    shortDescription:
      'Learn PHP and the Laravel framework through real-world projects, clean MVC architecture, and modern backend development techniques.',
    description:
      'Build secure, maintainable enterprise web applications and APIs with PHP 8+ and Laravel. Covers Blade/frontend integration, Eloquent ORM, middleware, queues, authentication, MySQL optimization, and live project deployment.',
    thumbnail:
      'https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'web-development',
    skills: ['PHP 8+', 'Laravel Framework', 'MVC Architecture', 'Eloquent ORM', 'MySQL', 'RESTful APIs', 'Blade & Auth', 'cPanel / Cloud Deploy'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Modern PHP & MySQL Foundations',
        topics: ['PHP 8 Syntax & OOP', 'Composer', 'Relational Database Design & SQL Joins'],
      },
      {
        module: 'Module 2',
        title: 'Laravel Core & Eloquent ORM',
        topics: ['Routing, Controllers & Middleware', 'Migrations & Eloquent Relationships', 'Validation & Form Requests'],
      },
      {
        module: 'Module 3',
        title: 'Authentication, APIs & Security',
        topics: ['Laravel Sanctum / Breeze', 'Role-Based Access Control', 'REST API Development', 'CSRF & XSS Protection'],
      },
      {
        module: 'Module 4',
        title: 'Enterprise Project Implementation',
        topics: ['CRM / Billing Portal Build', 'Payment & Email Queues', 'Production Deployment'],
      },
    ],
    projects: ['Custom CRM & Lead Portal', 'Multi-Vendor E-Commerce Backend', 'HRMS & Attendance System'],
    careerPaths: ['Laravel Developer', 'PHP Backend Engineer', 'Full-Stack Web Developer'],
    faqs: [
      {
        q: 'Why learn Laravel instead of plain PHP?',
        a: 'Laravel is the industry-standard PHP framework used by startups and enterprises for clean MVC architecture, security, and rapid API development.',
      },
    ],
    relatedCourses: ['mern-stack-development', 'aspnet-core', 'web-designing'],
  },
  {
    id: 6,
    slug: 'java-development',
    title: 'Java',
    shortDescription:
      'Start your Core to Advanced Java journey and build high-performance enterprise applications with Spring Boot.',
    description:
      'Comprehensive offline Java engineering course in Lucknow covering Core Java, OOP mastery, Collections, Multithreading, JDBC, Servlets, Hibernate/JPA, and modern Spring Boot REST microservices.',
    thumbnail:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'programming',
    skills: ['Core Java', 'OOP Mastery', 'Collections & Streams', 'JDBC & SQL', 'Spring Boot', 'Hibernate / JPA', 'REST Microservices', 'Maven & Git'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Core Java & Object-Oriented Programming',
        topics: ['JVM & Data Types', 'Classes, Inheritance, Polymorphism & Abstraction', 'Exception Handling'],
      },
      {
        module: 'Module 2',
        title: 'Collections, Streams & Multithreading',
        topics: ['List, Set & Map Internals', 'Java 8+ Lambdas & Streams', 'Concurrency & Threads'],
      },
      {
        module: 'Module 3',
        title: 'JDBC, Hibernate/JPA & SQL Databases',
        topics: ['Database Connectivity', 'Entity Mapping & Relationships', 'Transactions'],
      },
      {
        module: 'Module 4',
        title: 'Spring Boot & Enterprise REST APIs',
        topics: ['Spring MVC & Dependency Injection', 'Spring Security & JWT', 'Live Enterprise Capstone'],
      },
    ],
    projects: ['Enterprise Banking / Billing API', 'Hospital / Institute ERP Backend', 'E-Commerce Order Microservice'],
    careerPaths: ['Java Developer', 'Spring Boot Backend Engineer', 'Enterprise Software Engineer'],
    faqs: [
      {
        q: 'Does this cover both Core Java and Advanced Spring Boot?',
        a: 'Yes, the curriculum progresses step-by-step from Core Java & OOP fundamentals to Hibernate/JPA and Spring Boot enterprise development.',
      },
    ],
    relatedCourses: ['aspnet-core', 'android-app-development', 'programming-and-frameworks'],
  },
  {
    id: 7,
    slug: 'aspnet-core',
    title: 'ASP.NET Core',
    shortDescription:
      'Build secure, high-performance enterprise web applications and APIs with C#, ASP.NET Core, Entity Framework Core, and SQL Server.',
    description:
      'Start your ASP.NET Core journey inside an active software company in Lucknow. Master C# OOP, .NET Core MVC & Web API, Entity Framework Core, LINQ, SQL Server, Identity authentication, and modern cloud deployment.',
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Intermediate',
    category: 'web-development',
    skills: ['C# Programming', 'ASP.NET Core MVC', '.NET Web API', 'Entity Framework Core', 'LINQ', 'SQL Server', 'JWT & Identity', 'Cloud Deployment'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'C# Programming & OOP Foundations',
        topics: ['C# Syntax & Collections', 'OOP Principles', 'LINQ & Async Programming'],
      },
      {
        module: 'Module 2',
        title: 'ASP.NET Core MVC & Web API',
        topics: ['Middleware & Dependency Injection', 'RESTful Controllers', 'Routing & Validation'],
      },
      {
        module: 'Module 3',
        title: 'Entity Framework Core & SQL Server',
        topics: ['Code-First Migrations', 'Stored Procedures & Indexing', 'Repository Pattern'],
      },
      {
        module: 'Module 4',
        title: 'Security, Clean Architecture & Live Project',
        topics: ['ASP.NET Identity & JWT', 'Role-Based Authorization', 'Enterprise ERP / Billing Project'],
      },
    ],
    projects: ['GST Billing & Inventory Portal', 'Enterprise HRMS & Payroll System'],
    careerPaths: ['.NET Core Developer', 'C# Software Engineer', 'Enterprise Backend Developer'],
    faqs: [
      {
        q: 'Is ASP.NET Core used in real enterprise software?',
        a: 'Yes — PROGIX TECHNOLOGIES LLP actively uses .NET Core for enterprise CRM, ERP, and billing software projects.',
      },
    ],
    relatedCourses: ['java-development', 'mern-stack-development', 'php-laravel'],
  },
  {
    id: 8,
    slug: 'flutter-app-development',
    title: 'Flutter',
    shortDescription:
      'Build advanced cross-platform Android & iOS mobile applications using Flutter, Dart, Firebase, and clean app architecture.',
    description:
      'Learn cross-platform mobile engineering from foundation to advanced app architecture. Build smooth, responsive Android and iOS apps with Dart, Flutter widgets, Bloc/Provider state management, REST APIs, and Firebase.',
    thumbnail:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'mobile-development',
    skills: ['Dart', 'Flutter SDK', 'Clean App Architecture', 'Provider & Bloc', 'REST APIs', 'Firebase & Auth', 'Push Notifications', 'Play Store Deployment'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Dart Programming & Flutter UI Foundations',
        topics: ['Dart OOP & Async', 'Stateless & Stateful Widgets', 'Responsive Layouts & Navigation'],
      },
      {
        module: 'Module 2',
        title: 'State Management & Clean Architecture',
        topics: ['Provider & Riverpod / Bloc', 'MVVM / Clean Architecture Layers', 'Local Storage'],
      },
      {
        module: 'Module 3',
        title: 'REST APIs, Firebase & Native Integrations',
        topics: ['HTTP / Dio Networking', 'Firebase Auth, Firestore & FCM', 'Maps & Camera'],
      },
      {
        module: 'Module 4',
        title: 'Production App Build & Publishing',
        topics: ['Performance Tuning', 'Release Signing', 'Play Store Deployment'],
      },
    ],
    projects: ['On-Demand Service Booking App', 'E-Commerce Mobile App', 'Real-Time Chat & Task App'],
    careerPaths: ['Flutter App Developer', 'Cross-Platform Mobile Engineer'],
    faqs: [
      {
        q: 'Do I need prior mobile development experience for Flutter?',
        a: 'No, we teach Dart programming and mobile UI concepts from scratch before moving into advanced Flutter architecture.',
      },
    ],
    relatedCourses: ['android-app-development', 'uiux-designing', 'mern-stack-development'],
  },
  {
    id: 9,
    slug: 'android-app-development',
    title: 'Android',
    shortDescription:
      'Build advanced native Android applications using Kotlin, Java, XML/Jetpack, Firebase, Supabase, and MVVM architecture.',
    description:
      'Master native Android application engineering directly from active mobile developers at ProgiCode in Lucknow. Covers Kotlin, Java, Material UI, MVVM architecture, Room DB, Retrofit REST APIs, Firebase, and Play Store publishing.',
    thumbnail:
      'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'mobile-development',
    skills: ['Kotlin', 'Java for Android', 'XML & Material UI', 'MVVM Architecture', 'Retrofit & REST APIs', 'Room Database', 'Firebase & Supabase', 'Play Store Publishing'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Kotlin & Android Studio Fundamentals',
        topics: ['Kotlin OOP & Coroutines', 'Activities, Fragments & Intents', 'Material Design Layouts'],
      },
      {
        module: 'Module 2',
        title: 'MVVM Architecture, Room & Jetpack',
        topics: ['ViewModel & LiveData / StateFlow', 'Room SQLite Persistence', 'RecyclerView & Navigation'],
      },
      {
        module: 'Module 3',
        title: 'Networking, Firebase & Cloud Backends',
        topics: ['Retrofit & JSON Parsing', 'Firebase Auth, Firestore & Notifications', 'Supabase Integration'],
      },
      {
        module: 'Module 4',
        title: 'Capstone Android App & Release',
        topics: ['Debugging & Memory Profiling', 'APK / AAB Signing', 'Google Play Console Workflow'],
      },
    ],
    projects: ['Delivery & Order Tracking Android App', 'Business POS & Billing Companion App'],
    careerPaths: ['Native Android Developer', 'Kotlin Mobile Engineer'],
    faqs: [
      {
        q: 'Which language is used in Android training?',
        a: 'We focus primarily on modern Kotlin along with essential Java interoperability used in production Android apps.',
      },
    ],
    relatedCourses: ['flutter-app-development', 'java-development', 'uiux-designing'],
  },
  {
    id: 10,
    slug: 'advanced-javascript',
    title: 'Advanced JavaScript',
    shortDescription:
      'Master modern JavaScript (ES6+) and build fast, dynamic, and interactive web applications with clean frontend engineering.',
    description:
      'Deep-dive into core and advanced JavaScript concepts required for modern web engineering — closures, prototypes, event loop, async/await, Fetch/REST APIs, modular architecture, TypeScript essentials, and interactive UI development.',
    thumbnail:
      'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600&h=350&fit=crop',
    duration: '3 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'web-development',
    skills: ['JavaScript ES6+', 'Closures & Event Loop', 'Async / Await & Fetch', 'DOM & Web APIs', 'Modular Architecture', 'TypeScript Basics', 'Performance'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'JavaScript Core & Execution Internals',
        topics: ['Scope, Hoisting & Closures', 'Prototypes & `this` Binding', 'Call Stack & Event Loop'],
      },
      {
        module: 'Module 2',
        title: 'ES6+ Modern Syntax & Functional Patterns',
        topics: ['Destructuring, Spread & Modules', 'Higher-Order Array Methods', 'Immutability'],
      },
      {
        module: 'Module 3',
        title: 'Asynchronous JS, APIs & Dynamic UIs',
        topics: ['Promises & Async/Await', 'REST API Integration', 'State-Driven DOM & Storage APIs'],
      },
      {
        module: 'Module 4',
        title: 'TypeScript Essentials & Interactive Capstone',
        topics: ['Types & Interfaces', 'Bundling with Vite', 'Interactive Web Application Build'],
      },
    ],
    projects: ['Interactive Finance & Analytics Dashboard', 'API-Powered Productivity Suite'],
    careerPaths: ['JavaScript Developer', 'Frontend Web Engineer', 'UI Developer'],
    faqs: [
      {
        q: 'Is Advanced JavaScript helpful before learning React or MERN?',
        a: 'Absolutely — strong command of ES6+, closures, and async JavaScript makes mastering React.js and Node.js effortless.',
      },
    ],
    relatedCourses: ['mern-stack-development', 'web-designing', 'uiux-designing'],
  },
  {
    id: 11,
    slug: 'data-science',
    title: 'Data Science',
    shortDescription:
      'Learn Data Science through real-world datasets, statistical analysis, data visualization, SQL, and predictive modeling.',
    description:
      'Build practical data analytics and data science expertise using Python, NumPy, Pandas, SQL, Matplotlib, Seaborn, exploratory data analysis (EDA), business intelligence dashboards, and foundational predictive models.',
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'data-ai',
    skills: ['Python for Data', 'NumPy & Pandas', 'SQL Analytics', 'Data Visualization', 'Exploratory Data Analysis', 'Statistics', 'Predictive Modeling', 'Streamlit Dashboards'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Python & SQL for Data Analysis',
        topics: ['Python Data Structures', 'SQL Joins, Window Functions & Aggregations'],
      },
      {
        module: 'Module 2',
        title: 'Data Wrangling with NumPy & Pandas',
        topics: ['Cleaning Dirty Datasets', 'Feature Engineering', 'Time-Series & Grouping'],
      },
      {
        module: 'Module 3',
        title: 'Visualization, Statistics & Storytelling',
        topics: ['Matplotlib & Seaborn', 'Hypothesis Testing & Correlations', 'Interactive Streamlit Apps'],
      },
      {
        module: 'Module 4',
        title: 'Predictive Analytics & Business Projects',
        topics: ['Regression & Classification Basics', 'End-to-End Business Case Study'],
      },
    ],
    projects: ['Retail Sales Forecasting & BI Dashboard', 'Customer Churn & Cohort Analytics'],
    careerPaths: ['Data Analyst', 'Junior Data Scientist', 'Business Intelligence Engineer'],
    faqs: [
      {
        q: 'Do I need advanced math before starting Data Science?',
        a: 'No, we cover practical applied statistics and Python data analysis step-by-step using real business datasets.',
      },
    ],
    relatedCourses: ['ai-ml', 'python-stack', 'programming-and-frameworks'],
  },
  {
    id: 12,
    slug: 'ai-ml',
    title: 'AI & ML',
    shortDescription:
      'Learn Artificial Intelligence, Machine Learning, and Python GenAI automations using real datasets and practical projects.',
    description:
      'Engineer intelligent applications in our offline Lucknow labs. Covers supervised & unsupervised Machine Learning (Scikit-Learn), NLP fundamentals, FastAPI model serving, Streamlit UIs, and Generative AI workflows with LangChain, LangGraph, and OpenAI APIs.',
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Intermediate',
    category: 'data-ai',
    skills: ['Python', 'Machine Learning', 'Scikit-Learn', 'NLP & Embeddings', 'LangChain & LangGraph', 'OpenAI API', 'FastAPI Serving', 'Streamlit'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Data Preprocessing & ML Foundations',
        topics: ['NumPy, Pandas & Feature Scaling', 'Train/Test Splits & Cross-Validation'],
      },
      {
        module: 'Module 2',
        title: 'Supervised & Unsupervised Machine Learning',
        topics: ['Regression, Decision Trees & XGBoost', 'Clustering & Model Evaluation Metrics'],
      },
      {
        module: 'Module 3',
        title: 'Generative AI, RAG & AI Agents',
        topics: ['Prompt Engineering & OpenAI APIs', 'RAG Pipelines with LangChain', 'Multi-Step Workflows with LangGraph'],
      },
      {
        module: 'Module 4',
        title: 'Deploying AI Apps with FastAPI & Streamlit',
        topics: ['REST Endpoints for ML/AI Models', 'Interactive Streamlit Frontends', 'Production Capstone'],
      },
    ],
    projects: ['Custom Knowledge-Base RAG AI Assistant', 'Predictive ML Scoring API with FastAPI'],
    careerPaths: ['AI / ML Engineer', 'Python AI Automation Developer', 'GenAI Application Engineer'],
    faqs: [
      {
        q: 'Does AI & ML also cover modern LLM / LangChain automations?',
        a: 'Yes! Alongside core Machine Learning models, you build practical FastAPI, LangChain, and LangGraph AI automations that PROGIX builds for real clients.',
      },
    ],
    relatedCourses: ['data-science', 'python-stack', 'launchpad-campus-to-career'],
  },
  {
    id: 13,
    slug: 'web-designing',
    title: 'Web Designing',
    shortDescription:
      'Create responsive, fast, and visually appealing websites from scratch using HTML5, CSS3, Bootstrap, Tailwind CSS, and JavaScript.',
    description:
      'A practical, project-driven Web Designing course for beginners and students in Lucknow. Learn semantic HTML5, modern CSS3 Flexbox & Grid, Bootstrap 5, Tailwind CSS, basic JavaScript interactivity, and live website hosting.',
    thumbnail:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&h=350&fit=crop',
    duration: '3 Months',
    mode: 'Offline Classroom',
    level: 'Beginner',
    category: 'web-development',
    skills: ['HTML5', 'CSS3 Flexbox & Grid', 'Bootstrap 5', 'Tailwind CSS', 'Responsive Layouts', 'JavaScript Basics', 'Landing Page SEO', 'Web Hosting'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Semantic HTML5 & Modern CSS3',
        topics: ['Page Structure & Forms', 'Box Model, Flexbox & CSS Grid', 'Animations & Transitions'],
      },
      {
        module: 'Module 2',
        title: 'Responsive Design with Bootstrap & Tailwind',
        topics: ['Mobile-First Breakpoints', 'Component Systems', 'Clean Corporate Landing Pages'],
      },
      {
        module: 'Module 3',
        title: 'Interactive UI & Live Website Deployment',
        topics: ['DOM Manipulation & Form Validation', 'Page Speed & On-Page SEO Basics', 'Domain & Live Hosting'],
      },
    ],
    projects: ['Corporate IT Company Website', 'Responsive E-Commerce Storefront UI', 'Personal Portfolio Website'],
    careerPaths: ['Web Designer', 'Frontend UI Developer', 'HTML/CSS Specialist'],
    faqs: [
      {
        q: 'Can 12th pass or complete beginners join Web Designing?',
        a: 'Yes! No prior coding background is needed — you start from basic HTML tags and build complete responsive websites.',
      },
    ],
    relatedCourses: ['uiux-designing', 'advanced-javascript', 'mern-stack-development'],
  },
  {
    id: 14,
    slug: 'programming-and-frameworks',
    title: 'Programming & Frameworks',
    shortDescription:
      'Build strong programming logic, data structures, OOP fundamentals, and practical expertise across popular modern frameworks.',
    description:
      'Ideal for college students and freshers who want rock-solid coding fundamentals, problem-solving logic, OOP concepts, Git version control, and hands-on exposure to modern web and backend frameworks.',
    thumbnail:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=350&fit=crop',
    duration: '3 Months',
    mode: 'Offline Classroom',
    level: 'Beginner',
    category: 'programming',
    skills: ['Programming Logic', 'OOP Concepts', 'Data Structures Basics', 'SQL Fundamentals', 'Git & GitHub', 'Web & API Frameworks'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Core Programming & Algorithmic Thinking',
        topics: ['Variables, Loops & Functions', 'Arrays, Strings & Recursion', 'Debugging Techniques'],
      },
      {
        module: 'Module 2',
        title: 'Object-Oriented Programming & Databases',
        topics: ['Classes, Objects & Inheritance', 'SQL Queries & Schema Basics', 'Git Version Control'],
      },
      {
        module: 'Module 3',
        title: 'Introduction to Modern Frameworks & Project Build',
        topics: ['How Frontend & Backend Frameworks Work', 'REST API Basics', 'Guided Mini-Application'],
      },
    ],
    projects: ['Student & Library Management System', 'REST API Mini Application'],
    careerPaths: ['Junior Software Programmer', 'Graduate Engineer Trainee'],
    faqs: [
      {
        q: 'Who is Programming & Frameworks best suited for?',
        a: 'First- and second-year B.Tech, BCA, B.Sc, and Diploma students building a strong coding base before specializing in full-stack tracks.',
      },
    ],
    relatedCourses: ['python-stack', 'java-development', 'launchpad-campus-to-career'],
  },
  {
    id: 15,
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription:
      'Go beyond theory — gain hands-on mastery in Technical SEO, Local SEO, Google Ads (PPC), Meta Ads, Social Media & Analytics.',
    description:
      'Practical, campaign-driven Digital Marketing training inside an active IT & marketing company in Lucknow. Master On-Page/Off-Page/Technical SEO, Google Business Profile, Google Search & Display Ads, Meta Ads funnels, content copywriting, email automation, and GA4 analytics.',
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=350&fit=crop',
    duration: '3–6 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'digital-marketing',
    skills: ['Technical & Local SEO', 'Google Search Console', 'Google Ads (PPC)', 'Meta Ads Manager', 'Lead Generation Funnels', 'GA4 Analytics', 'Ad Copywriting'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'Complete Search Engine Optimization (SEO)',
        topics: ['Keyword Research', 'On-Page, Technical & Core Web Vitals SEO', 'Local SEO (Google Business Profile) & Link Building'],
      },
      {
        module: 'Module 2',
        title: 'Performance Marketing — Google Ads (PPC)',
        topics: ['Search & Display Campaigns', 'Bidding Strategies & Quality Score', 'Conversion Tracking'],
      },
      {
        module: 'Module 3',
        title: 'Meta Ads, Social Media Strategy & Funnels',
        topics: ['Facebook & Instagram Ad Funnels', 'Audience Retargeting', 'High-Converting Landing Page Copywriting'],
      },
      {
        module: 'Module 4',
        title: 'GA4 Analytics, Reporting & Live Campaigns',
        topics: ['Google Analytics 4 & Tag Manager', 'ROI & CPL Optimization', 'Live Client-Style Audit Project'],
      },
    ],
    projects: ['Complete Website SEO & Local Ranking Campaign', 'Lead-Gen Google & Meta Ads Funnel'],
    careerPaths: ['Digital Marketing Executive', 'SEO Specialist', 'Performance Marketing Analyst'],
    faqs: [
      {
        q: 'Do I need coding skills for Digital Marketing?',
        a: 'No coding background is required — everything from SEO audits to Google & Meta Ads setup is taught practically in our Lucknow labs.',
      },
    ],
    relatedCourses: ['web-designing', 'uiux-designing'],
  },
  {
    id: 16,
    slug: 'uiux-designing',
    title: 'UI/UX Designing',
    shortDescription:
      'Design intuitive web & mobile product interfaces using Figma, User Research, Wireframing, Interactive Prototyping, and Design Systems.',
    description:
      'Master modern product UI/UX design at ProgiCode, Lucknow. Learn user research, information architecture, low- & high-fidelity wireframing, auto-layout design systems in Figma, interactive mobile/web prototypes, and developer handoff.',
    thumbnail:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=350&fit=crop',
    duration: '3 Months',
    mode: 'Offline Classroom',
    level: 'Beginner to Intermediate',
    category: 'designing',
    skills: ['Figma Mastery', 'User Research & Flows', 'Wireframing', 'Design Systems', 'Interactive Prototyping', 'Mobile & Web UI', 'Developer Handoff'],
    syllabus: [
      {
        module: 'Module 1',
        title: 'UX Research & Information Architecture',
        topics: ['User Personas & Journey Mapping', 'Sitemaps & User Flows', 'Usability Heuristics'],
      },
      {
        module: 'Module 2',
        title: 'Figma Mastery, Grids & Design Systems',
        topics: ['Auto-Layout & Constraints', 'Typography, Color Tokens & Component Variants', 'Responsive Web & App Grids'],
      },
      {
        module: 'Module 3',
        title: 'Interactive Prototyping & Portfolio Case Studies',
        topics: ['Micro-Interactions & Smart Animate', 'Usability Testing', '2 Complete Behance / Dribbble Case Studies'],
      },
    ],
    projects: ['FinTech / E-Commerce Mobile App UI/UX Case Study', 'SaaS Enterprise Dashboard Design System'],
    careerPaths: ['UI/UX Designer', 'Product Designer', 'Interaction Designer'],
    faqs: [
      {
        q: 'Will I build a design portfolio during UI/UX Designing?',
        a: 'Yes, you graduate with complete web and mobile Figma prototypes and structured UX case studies ready for job interviews.',
      },
    ],
    relatedCourses: ['web-designing', 'flutter-app-development', 'advanced-javascript'],
  },
];

export function getCourseBySlug(slug) {
  return courses.find((course) => course.slug === slug);
}

export function getRelatedCourses(currentSlug, relatedSlugs = []) {
  if (relatedSlugs.length > 0) {
    const matched = courses.filter((c) => relatedSlugs.includes(c.slug) && c.slug !== currentSlug);
    if (matched.length > 0) return matched.slice(0, 3);
  }
  return courses.filter((c) => c.slug !== currentSlug).slice(0, 3);
}

export function searchCourses(query = '') {
  const q = query.trim().toLowerCase();
  if (!q) return courses;
  return courses.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.shortDescription.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q))
  );
}
