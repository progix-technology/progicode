export function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
}

export function formatDateShort(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
}

export function getMonthYear(dateString) {
  const options = { year: 'numeric', month: 'long' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
}

export function isUpcoming(dateString) {
  return new Date(dateString) > new Date();
}

export function getSeatsPercentage(available, total) {
  return Math.round((available / total) * 100);
}

export function getStatusColor(status) {
  const colors = {
    'Upcoming': 'bg-blue-100 text-blue-700',
    'Open for Registration': 'bg-green-100 text-green-700',
    'Filling Fast': 'bg-orange-100 text-orange-700',
    'Completed': 'bg-gray-100 text-gray-700',
    'Cancelled': 'bg-red-100 text-red-700',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
}

export function getLevelColor(level) {
  const colors = {
    'Beginner': 'bg-green-100 text-green-700',
    'Beginner to Intermediate': 'bg-blue-100 text-blue-700',
    'Intermediate': 'bg-yellow-100 text-yellow-700',
    'Advanced': 'bg-red-100 text-red-700',
  };
  return colors[level] || 'bg-gray-100 text-gray-700';
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncateText(text, maxLength = 150) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function getInitials(name) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const QUALIFICATIONS = [
  '10th Pass',
  '12th Pass',
  'Diploma',
  'BCA',
  'B.Tech/B.E.',
  'MCA',
  'M.Tech/M.E.',
  'B.Sc (CS/IT)',
  'M.Sc (CS/IT)',
  'Graduate (Any Stream)',
  'Post Graduate',
  'Working Professional',
  'Other',
];

export const COURSE_OPTIONS = [
  'Launchpad: From Campus to Career',
  'SkillX Labs',
  'MERN Stack',
  'Python Stack',
  'PHP (Laravel)',
  'Java',
  'ASP.NET Core',
  'Advanced JavaScript',
  'Web Designing',
  'Programming & Frameworks',
  'Flutter',
  'Android',
  'Data Science',
  'AI & ML',
  'Digital Marketing',
  'UI/UX Designing',
];

export const BATCH_TIMINGS = [
  'Weekday Morning (10 AM - 12 PM)',
  'Weekday Evening (6 PM - 9 PM)',
  'Weekend (Sat-Sun, 10 AM - 1 PM)',
  'Weekend (Sat-Sun, 2 PM - 5 PM)',
  'Flexible / Custom',
];

export const APPRENTICESHIP_DURATIONS = [
  'Apprenticeship (6 Months) — ₹15,999',
  '3 Months Apprenticeship',
  'Summer Training (45–50 Days) — ₹4,000',
  'Summer Internship (3–6 Months) — ₹15,999',
  'Industrial Training (3–4 Months) — ₹8,000',
  'Vocational Training (45–50 Days) — ₹4,000',
  'Project Training (30 Days) — ₹8,000',
  'Winter Training (45–50 Days) — ₹4,000',
  'Winter Internship (3–6 Months) — ₹15,999',
];

export const INTERNSHIP_DURATIONS = APPRENTICESHIP_DURATIONS;

export const CONTACT_SUBJECTS = [
  'Course Enquiry',
  'Admission Query',
  'Batch Schedule',
  'Fee Structure',
  'Free Offline Demo Booking',
  '3 Months Apprenticeship',
  '6 Months Apprenticeship',
  'IT Services / Project Enquiry',
  'General Enquiry',
  'Other',
];

export const DEMO_TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
];