const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const itServices = [
  {
    id: 1,
    slug: 'website-development',
    title: 'Website Development',
    shortTag: 'Web & E-Commerce',
    shortDescription:
      'High-performance corporate websites, full-stack web applications, and e-commerce platforms engineered with modern frameworks.',
    heroDescription:
      'We design and develop fast, secure, and SEO-friendly websites and full-stack web applications tailored for startups, SMEs, and enterprises — from custom React & Next.js apps to WordPress and Shopify stores.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'React', icon: `${DEVICON}/react/react-original.svg` },
      { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: 'JavaScript', icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: 'Next.js', icon: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: 'WordPress', icon: `${DEVICON}/wordpress/wordpress-plain.svg` },
      { name: 'Shopify', icon: `${DEVICON}/html5/html5-original.svg` },
      { name: 'Python', icon: `${DEVICON}/python/python-original.svg` },
      { name: 'Django', icon: `${DEVICON}/django/django-plain.svg` },
      { name: 'PHP', icon: `${DEVICON}/php/php-original.svg` },
      { name: '.NET Core', icon: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },
    ],
    solutions: [
      {
        title: 'Corporate & Business Websites',
        desc: 'Clean, mobile-responsive company profiles and lead-generation websites built for credibility and speed.',
      },
      {
        title: 'Full-Stack Web Applications',
        desc: 'Scalable SaaS products, customer portals, and interactive dashboards built with React, Next.js, Node.js, Django, or .NET Core.',
      },
      {
        title: 'E-Commerce Stores (Shopify & WooCommerce)',
        desc: 'Conversion-focused online stores with payment gateways, shipping integration, inventory sync, and custom themes.',
      },
      {
        title: 'WordPress Custom Themes & Plugins',
        desc: 'Lightweight, easy-to-manage WordPress websites with custom post types, SEO architecture, and hardened security.',
      },
      {
        title: 'API Development & Third-Party Integrations',
        desc: 'Secure RESTful APIs connecting payment gateways, CRMs, WhatsApp, SMS, and ERP platforms.',
      },
      {
        title: 'Performance, Migration & Maintenance',
        desc: 'Core Web Vitals optimization, cloud hosting setup, SSL hardening, and ongoing technical support.',
      },
    ],
    deliverables: [
      'Responsive desktop, tablet & mobile layouts',
      'Clean SEO-ready HTML structure & fast page speeds',
      'Admin panel / CMS for effortless content updates',
      'SSL, security headers & automated backup setup',
      'Source code ownership & post-launch support',
    ],
    faqs: [
      {
        q: 'Which technology should I choose for my website?',
        a: 'For fast corporate sites or blogs, WordPress or Next.js works great. For online stores, Shopify or WooCommerce is ideal. For complex portals and SaaS apps, we recommend React/Next.js paired with Node.js, Django, PHP, or .NET Core.',
      },
      {
        q: 'How long does it take to build a business website?',
        a: 'A standard corporate website takes 2–3 weeks, an e-commerce store takes 3–5 weeks, and custom full-stack web portals typically take 6–12 weeks depending on scope.',
      },
      {
        q: 'Do you provide domain, hosting setup, and maintenance?',
        a: 'Yes, we handle end-to-end deployment, server/cloud setup, SSL configuration, and offer ongoing maintenance plans.',
      },
    ],
  },
  {
    id: 2,
    slug: 'android-app-development',
    title: 'Android Application Development',
    shortTag: 'Native Android Apps',
    shortDescription:
      'Reliable, fast native Android applications built with Kotlin, Java, XML, Firebase, and Supabase.',
    heroDescription:
      'We build native Android applications engineered for smooth performance, offline resilience, real-time cloud sync, and seamless Google Play Store deployment.',
    image:
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'Kotlin', icon: `${DEVICON}/kotlin/kotlin-original.svg` },
      { name: 'Java', icon: `${DEVICON}/java/java-original.svg` },
      { name: 'XML', icon: `${DEVICON}/xml/xml-original.svg` },
      { name: 'Firebase', icon: `${DEVICON}/firebase/firebase-original.svg` },
      { name: 'Supabase', icon: `${DEVICON}/supabase/supabase-original.svg` },
      { name: 'Android Studio', icon: `${DEVICON}/android/android-original.svg` },
    ],
    solutions: [
      {
        title: 'Native Kotlin & Java Android Apps',
        desc: 'Modern, crash-free Android apps leveraging Jetpack components, clean MVVM architecture, and responsive XML layouts.',
      },
      {
        title: 'Real-Time Apps with Firebase & Supabase',
        desc: 'Instant database sync, phone/email authentication, cloud storage, and push notifications via Firebase or Supabase.',
      },
      {
        title: 'Business, Field-Force & Delivery Apps',
        desc: 'Attendance tracking, order booking, GPS location tracking, and live status updates for field teams.',
      },
      {
        title: 'E-Commerce & Booking Mobile Apps',
        desc: 'Product catalogs, cart & UPI/Razorpay checkout, order tracking, and customer loyalty features.',
      },
      {
        title: 'REST API & Backend Sync',
        desc: 'Seamless integration with your existing website, ERP, CRM, or billing software.',
      },
      {
        title: 'Play Store Publishing & Updates',
        desc: 'App signing, Play Console compliance, crash monitoring, and regular Android SDK upgrades.',
      },
    ],
    deliverables: [
      'Clean native Kotlin / Java codebase with MVVM architecture',
      'Firebase / Supabase authentication & real-time database',
      'Push notifications (FCM) & crash analytics',
      'Signed AAB/APK build ready for Google Play Store',
      'Admin web panel integration & post-launch support',
    ],
    faqs: [
      {
        q: 'Do you build apps in Kotlin or Java?',
        a: 'We build native Android apps primarily in Kotlin (Google’s recommended language) and also support Java and XML for legacy modernization and enterprise apps.',
      },
      {
        q: 'Can you connect the Android app to our existing website or database?',
        a: 'Yes, we integrate with Firebase, Supabase, or custom REST APIs so your web portal and Android app share real-time data.',
      },
      {
        q: 'Do you help publish the app to the Google Play Store?',
        a: 'Yes, we manage app signing, store listing assets, policy compliance checks, and Play Console submission.',
      },
    ],
  },
  {
    id: 3,
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTag: 'Enterprise & Business Software',
    shortDescription:
      'Tailor-made Billing Software, CRM, HRMS, ERP Portals, Restaurant & Business Automation Software.',
    heroDescription:
      'Every business has unique operations. We engineer custom, scalable business software — from GST Billing and Restaurant POS to full CRM, HRMS, ERP portals, and workflow automation systems.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'PHP', icon: `${DEVICON}/php/php-original.svg` },
      { name: '.NET Core', icon: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },
      { name: 'React', icon: `${DEVICON}/react/react-original.svg` },
      { name: 'Django', icon: `${DEVICON}/django/django-plain.svg` },
      { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: 'PostgreSQL', icon: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg` },
    ],
    solutions: [
      {
        title: 'Billing & GST Software',
        desc: 'Fast GST invoicing, barcode billing, stock & inventory alerts, party ledgers, and tax-ready reports.',
      },
      {
        title: 'CRM Software',
        desc: 'Lead capture, sales pipeline tracking, follow-up reminders, quotation generation, and team performance dashboards.',
      },
      {
        title: 'HRMS & Payroll Software',
        desc: 'Employee directory, biometric/shift attendance, leave management, automated salary slips, and compliance reports.',
      },
      {
        title: 'ERP Portals',
        desc: 'Unified multi-branch ERP connecting procurement, inventory, accounts, dispatch, and executive analytics.',
      },
      {
        title: 'Restaurant & POS Management Software',
        desc: 'Table management, KOT (Kitchen Order Tickets), QR digital menu, billing, recipe inventory, and daily sales reports.',
      },
      {
        title: 'Business Automation Software',
        desc: 'Custom internal portals that eliminate spreadsheets, automate approvals, and generate real-time PDF/Excel reports.',
      },
    ],
    deliverables: [
      'Role-based access control (Admin, Manager, Staff)',
      'Multi-branch cloud or on-premise deployment',
      'Automated PDF invoices, GST reports & Excel exports',
      'Audit logs, encrypted database & scheduled backups',
      'Staff onboarding, training & dedicated AMC support',
    ],
    faqs: [
      {
        q: 'Can you customize Billing, CRM, or ERP software for our exact workflow?',
        a: 'Yes. Unlike rigid off-the-shelf tools, we build modules around your exact billing rules, approval hierarchy, and reporting formats.',
      },
      {
        q: 'Which technologies do you use for custom software?',
        a: 'We build enterprise-grade software using PHP, .NET Core, React, Python Django, and Node.js backed by SQL Server, PostgreSQL, or MySQL.',
      },
      {
        q: 'Will we own the software without recurring per-user fees?',
        a: 'Yes, custom-built software is deployed for your organization with full control and no per-seat SaaS lock-in.',
      },
    ],
  },
  {
    id: 4,
    slug: 'seo-services',
    title: 'SEO Services',
    shortTag: 'Search Engine Optimization',
    shortDescription:
      'Data-driven Technical SEO, On-Page, Off-Page, Local SEO, and E-Commerce SEO to rank higher on Google.',
    heroDescription:
      'Drive consistent, high-intent organic traffic and qualified business leads with white-hat Search Engine Optimization built around technical excellence, search intent, and measurable rankings.',
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'Google Analytics 4', icon: `${DEVICON}/google/google-original.svg` },
      { name: 'Search Console', icon: `${DEVICON}/chrome/chrome-original.svg` },
      { name: 'Schema & Technical SEO', icon: `${DEVICON}/html5/html5-original.svg` },
    ],
    solutions: [
      {
        title: 'Comprehensive Technical SEO Audits',
        desc: 'Crawlability fixes, XML sitemaps, robots.txt, canonical tags, broken link cleanup, and indexation optimization.',
      },
      {
        title: 'On-Page SEO & Content Optimization',
        desc: 'Keyword mapping, high-CTR title tags & meta descriptions, heading hierarchy, internal linking, and image optimization.',
      },
      {
        title: 'Local SEO & Google Business Profile',
        desc: 'Rank in Google Maps & "near me" searches with GBP optimization, local citations, and review growth strategies.',
      },
      {
        title: 'Off-Page SEO & Authority Link Building',
        desc: 'White-hat backlink acquisition, digital PR, guest editorial placements, and competitor backlink gap analysis.',
      },
      {
        title: 'Core Web Vitals & Speed Optimization',
        desc: 'Improving LCP, CLS, and INP scores so your website loads fast and meets Google page experience signals.',
      },
      {
        title: 'E-Commerce & Structured Schema SEO',
        desc: 'Product, FAQ, LocalBusiness, and Review schema markup along with category-page optimization for online stores.',
      },
    ],
    deliverables: [
      'Full initial website & competitor SEO audit report',
      'Target keyword research & content roadmap',
      'Monthly on-page, technical & backlink execution',
      'Google Business Profile & local ranking optimization',
      'Transparent monthly GA4 & Search Console ranking reports',
    ],
    faqs: [
      {
        q: 'How soon can we see results from SEO?',
        a: 'Technical and local SEO improvements often show traction within 4–8 weeks, while competitive organic keyword rankings typically compound strongly over 3–6 months.',
      },
      {
        q: 'Do you use safe white-hat SEO practices?',
        a: 'Strictly yes. We follow Google Search Essentials guidelines — focusing on technical health, genuine content relevance, and quality backlinks.',
      },
      {
        q: 'Will we get monthly ranking and traffic reports?',
        a: 'Yes, you receive a clear monthly report tracking keyword positions, organic traffic, clicks, impressions, and lead conversions.',
      },
    ],
  },
  {
    id: 5,
    slug: 'digital-marketing',
    title: 'Digital Marketing Services',
    shortTag: 'Performance & Brand Growth',
    shortDescription:
      'ROI-focused Google Ads, Meta Ads, Social Media Management, Content & Email Marketing for steady lead generation.',
    heroDescription:
      'Accelerate brand visibility and customer acquisition with targeted paid advertising, social media strategy, conversion funnels, and performance analytics tailored to your business goals.',
    image:
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'Google Ads', icon: `${DEVICON}/google/google-original.svg` },
      { name: 'Meta Ads', icon: `${DEVICON}/facebook/facebook-original.svg` },
      { name: 'LinkedIn Marketing', icon: `${DEVICON}/linkedin/linkedin-original.svg` },
    ],
    solutions: [
      {
        title: 'Google Ads (Search, Display & Shopping PPC)',
        desc: 'High-intent search campaigns, remarketing banners, keyword bidding, and negative keyword pruning to maximize ROAS.',
      },
      {
        title: 'Meta Ads (Facebook & Instagram Lead Gen)',
        desc: 'Audience targeting, lead forms, WhatsApp click-to-chat ads, and retargeting funnels that drive daily enquiries.',
      },
      {
        title: 'Social Media Management',
        desc: 'Consistent brand calendar, static creative posts, carousel graphics, community management, and profile growth across Instagram, Facebook & LinkedIn.',
      },
      {
        title: 'Performance Marketing & Landing Funnels',
        desc: 'Conversion-optimized landing pages, A/B testing, pixel/conversion API tracking, and cost-per-lead optimization.',
      },
      {
        title: 'Email Marketing & Drip Automation',
        desc: 'Targeted newsletters, automated follow-up sequences, and customer retention campaigns.',
      },
      {
        title: 'Content Strategy & Copywriting',
        desc: 'Persuasive ad copy, website messaging, SEO blog calendars, and brand positioning.',
      },
    ],
    deliverables: [
      'Campaign strategy, audience research & funnel plan',
      'Ad account setup, Meta Pixel & Google Tag Manager tracking',
      'Static ad creatives, carousels & high-converting copy',
      'Weekly bid optimization & CPL/ROAS monitoring',
      'Detailed monthly performance & lead attribution reports',
    ],
    faqs: [
      {
        q: 'Which digital marketing services do you provide?',
        a: 'We handle Google Ads (PPC), Meta Ads (Facebook/Instagram), Social Media Management, Content Strategy, Email Marketing, Conversion Funnels, and Analytics. Note: We do not offer video editing services.',
      },
      {
        q: 'How do you track ROI and lead quality?',
        a: 'We set up Google Tag Manager, GA4 conversions, Meta Pixel, and call/form tracking so every rupee of ad spend is tied to real enquiries.',
      },
      {
        q: 'Can you manage campaigns for local Lucknow businesses as well as pan-India brands?',
        a: 'Yes, we run both hyper-local geo-targeted campaigns and nationwide e-commerce or B2B lead generation campaigns.',
      },
    ],
  },
  {
    id: 6,
    slug: 'ui-ux-design',
    title: 'UI/UX Design & Development',
    shortTag: 'Product Design & Interfaces',
    shortDescription:
      'User-centered wireframes, interactive Figma prototypes, design systems, and clean responsive interfaces.',
    heroDescription:
      'Great software starts with effortless usability. Our UI/UX team crafts intuitive, clean, and conversion-focused interfaces for web applications, SaaS dashboards, websites, and mobile apps.',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'Figma', icon: `${DEVICON}/figma/figma-original.svg` },
      { name: 'HTML5', icon: `${DEVICON}/html5/html5-original.svg` },
      { name: 'CSS3 / Tailwind', icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { name: 'React UI', icon: `${DEVICON}/react/react-original.svg` },
    ],
    solutions: [
      {
        title: 'UX Research & Information Architecture',
        desc: 'User journey mapping, competitor UX audits, and clear navigation structures that reduce friction.',
      },
      {
        title: 'Wireframing & Interactive Prototypes',
        desc: 'Clickable Figma prototypes so you can test flows and validate layouts before a single line of code is written.',
      },
      {
        title: 'Web & Mobile App UI Design',
        desc: 'Crisp, modern visual design tailored to your brand identity for websites, Android/iOS apps, and admin panels.',
      },
      {
        title: 'Design Systems & Component Libraries',
        desc: 'Reusable typography, color tokens, buttons, and form components that keep your entire product consistent.',
      },
      {
        title: 'UI Redesign & Conversion Audits',
        desc: 'Modernizing outdated websites or dashboards to improve readability, trust, and sign-up conversions.',
      },
      {
        title: 'Frontend UI Implementation',
        desc: 'Pixel-accurate responsive HTML/Tailwind/React implementation ready for backend integration.',
      },
    ],
    deliverables: [
      'Complete user flows & low/high-fidelity wireframes',
      'Interactive Figma design files & clickable prototypes',
      'Design system with typography, colors & reusable components',
      'Developer-ready assets & spacing specifications',
      'Optional responsive React / Tailwind frontend code',
    ],
    faqs: [
      {
        q: 'Will we receive the editable Figma source files?',
        a: 'Yes, you get full access and ownership of organized Figma files, components, and exported assets.',
      },
      {
        q: 'Can you redesign our existing software or website UI?',
        a: 'Yes, we audit your existing screens, identify usability bottlenecks, and deliver a clean modern redesign.',
      },
    ],
  },
  {
    id: 7,
    slug: 'ai-automations',
    title: 'AI Automations',
    shortTag: 'AI Agents & Workflows',
    shortDescription:
      'Production AI agents, RAG chatbots, document automation, and LLM pipelines built with FastAPI, Python, Streamlit, LangChain, LangGraph & OpenAI API.',
    heroDescription:
      'Automate repetitive operations, unlock insights from your company data, and deploy intelligent AI assistants powered by Python, FastAPI, LangChain, LangGraph, Streamlit, and OpenAI APIs.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&h=600&fit=crop',
    techStack: [
      { name: 'Python', icon: `${DEVICON}/python/python-original.svg` },
      { name: 'FastAPI', icon: `${DEVICON}/fastapi/fastapi-original.svg` },
      { name: 'Streamlit', icon: `${DEVICON}/streamlit/streamlit-original.svg` },
      { name: 'OpenAI API', icon: `${DEVICON}/openapi/openapi-original.svg` },
      { name: 'LangChain', icon: `${DEVICON}/python/python-original.svg` },
      { name: 'LangGraph', icon: `${DEVICON}/python/python-original.svg` },
    ],
    solutions: [
      {
        title: 'Multi-Step AI Agents with LangGraph',
        desc: 'Stateful, tool-using AI agents that orchestrate complex business tasks, route queries, and call external APIs reliably.',
      },
      {
        title: 'RAG Knowledge-Base Chatbots (LangChain + OpenAI API)',
        desc: 'Private AI assistants trained on your PDFs, SOPs, product catalogs, and databases with accurate cited answers.',
      },
      {
        title: 'FastAPI AI Microservices & APIs',
        desc: 'High-speed, production-grade Python FastAPI backends exposing LLM endpoints, webhooks, and automation pipelines.',
      },
      {
        title: 'Interactive AI Internal Tools (Streamlit)',
        desc: 'Rapidly deployed Streamlit dashboards for data analysis, report generation, document Q&A, and team productivity.',
      },
      {
        title: 'Document, Invoice & Lead Extraction',
        desc: 'Automated parsing of invoices, resumes, emails, and forms directly into your CRM, ERP, or Google Sheets.',
      },
      {
        title: 'Customer Support & Workflow Automation',
        desc: 'Automated ticket triage, smart email drafting, WhatsApp/web support bots, and scheduled AI reporting.',
      },
    ],
    deliverables: [
      'Clean Python / FastAPI / LangChain / LangGraph architecture',
      'Prompt engineering, guardrails & hallucination controls',
      'Streamlit admin interface or custom React UI integration',
      'Secure OpenAI API key management & token cost monitoring',
      'Cloud deployment, documentation & team handover',
    ],
    faqs: [
      {
        q: 'What AI stack does PROGIX TECHNOLOGIES LLP specialize in?',
        a: 'We build production AI solutions using Python, FastAPI, Streamlit, LangChain, LangGraph, and OpenAI APIs — integrated cleanly with your existing databases and CRMs.',
      },
      {
        q: 'Is our company data kept private when using AI automations?',
        a: 'Yes. We design secure RAG architectures with role-based access, environment-isolated credentials, and zero unauthorized data sharing.',
      },
      {
        q: 'Can you integrate AI automation into our existing website or CRM?',
        a: 'Absolutely. We expose AI workflows via FastAPI REST endpoints and webhooks so they plug directly into your website, CRM, ERP, or WhatsApp.',
      },
    ],
  },
];

export function getServiceBySlug(slug) {
  return itServices.find((s) => s.slug === slug);
}

export function getRelatedServices(currentSlug) {
  return itServices.filter((s) => s.slug !== currentSlug).slice(0, 3);
}
