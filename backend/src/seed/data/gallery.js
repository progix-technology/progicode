export const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop',
    alt: 'Modern classroom with students working on computers',
    category: 'Classroom',
    title: 'Interactive Classroom Session',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
    alt: 'Students coding in computer lab',
    category: 'Computer Lab',
    title: 'Hands-on Coding Practice',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
    alt: 'Group discussion and collaborative learning',
    category: 'Group Activity',
    title: 'Collaborative Problem Solving',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop',
    alt: 'Trainer explaining concepts to students',
    category: 'Trainer Session',
    title: 'Expert Mentor Guidance',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop',
    alt: 'Students working on project together',
    category: 'Project Work',
    title: 'Live Project Development',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=600&fit=crop',
    alt: 'Workshop session with industry expert',
    category: 'Workshop',
    title: 'Industry Workshop Session',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
    alt: 'Computer lab with modern equipment',
    category: 'Infrastructure',
    title: 'State-of-the-art Lab Facility',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
    alt: 'Students presenting their project',
    category: 'Presentation',
    title: 'Project Presentation Day',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    alt: 'One-on-one mentoring session',
    category: 'Mentoring',
    title: 'Personalized Mentoring',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    alt: 'Professional training environment',
    category: 'Environment',
    title: 'Professional Learning Environment',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop',
    alt: 'Students discussing code',
    category: 'Peer Learning',
    title: 'Peer Code Review Session',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
    alt: 'Training center reception area',
    category: 'Facility',
    title: 'Training Center Reception',
  },
];

export const galleryCategories = [
  'All',
  'Classroom',
  'Computer Lab',
  'Group Activity',
  'Trainer Session',
  'Project Work',
  'Workshop',
  'Infrastructure',
  'Presentation',
  'Mentoring',
  'Environment',
  'Peer Learning',
  'Facility',
];

export function getImagesByCategory(category) {
  if (category === 'All') return galleryImages;
  return galleryImages.filter(img => img.category === category);
}