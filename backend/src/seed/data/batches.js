export const batches = [
  {
    id: 1,
    courseId: 1,
    courseSlug: 'launchpad-campus-to-career',
    courseTitle: 'Launchpad: From Campus to Career',
    batchName: 'Launchpad - Morning Career Batch',
    startDate: '2026-12-15',
    endDate: '2027-04-15',
    duration: '3–6 Months',
    timing: 'Mon–Sat: 10:00 AM – 1:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 20,
    seatsAvailable: 7,
    trainer: 'Senior Engineering Team',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Filling Fast',
    isDemoAvailable: true,
    demoDate: '2026-12-12',
  },
  {
    id: 2,
    courseId: 3,
    courseSlug: 'mern-stack-development',
    courseTitle: 'MERN Stack',
    batchName: 'MERN Stack - Weekday Practical Batch',
    startDate: '2026-12-18',
    endDate: '2027-04-18',
    duration: '3–6 Months',
    timing: 'Mon–Sat: 11:00 AM – 1:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 20,
    seatsAvailable: 9,
    trainer: 'Full-Stack Lead',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Upcoming',
    isDemoAvailable: true,
    demoDate: '2026-12-14',
  },
  {
    id: 3,
    courseId: 4,
    courseSlug: 'python-stack',
    courseTitle: 'Python Stack',
    batchName: 'Python Stack & APIs - Afternoon Batch',
    startDate: '2026-12-20',
    endDate: '2027-04-20',
    duration: '3–6 Months',
    timing: 'Mon–Sat: 2:00 PM – 4:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 18,
    seatsAvailable: 10,
    trainer: 'Python & AI Architect',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Upcoming',
    isDemoAvailable: true,
    demoDate: '2026-12-16',
  },
  {
    id: 4,
    courseId: 12,
    courseSlug: 'ai-ml',
    courseTitle: 'AI & ML',
    batchName: 'AI, ML & GenAI Lab Batch',
    startDate: '2026-12-22',
    endDate: '2027-04-22',
    duration: '3–6 Months',
    timing: 'Mon–Sat: 3:00 PM – 5:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 16,
    seatsAvailable: 6,
    trainer: 'AI Engineering Lead',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Filling Fast',
    isDemoAvailable: true,
    demoDate: '2026-12-18',
  },
  {
    id: 5,
    courseId: 8,
    courseSlug: 'flutter-app-development',
    courseTitle: 'Flutter',
    batchName: 'Flutter & Android Mobile Batch',
    startDate: '2027-01-05',
    endDate: '2027-04-30',
    duration: '3–6 Months',
    timing: 'Mon–Sat: 12:00 PM – 2:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 18,
    seatsAvailable: 11,
    trainer: 'Mobile App Lead',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Upcoming',
    isDemoAvailable: true,
    demoDate: '2027-01-02',
  },
  {
    id: 6,
    courseId: 16,
    courseSlug: 'uiux-designing',
    courseTitle: 'UI/UX Designing',
    batchName: 'UI/UX & Product Design (Figma) Batch',
    startDate: '2027-01-08',
    endDate: '2027-04-08',
    duration: '3 Months',
    timing: 'Mon–Sat: 4:00 PM – 6:00 PM',
    mode: 'Offline Classroom',
    seatsTotal: 16,
    seatsAvailable: 8,
    trainer: 'Lead Product Designer',
    location: 'ProgiCode Center, Gomti Nagar, Lucknow',
    fees: 'Contact for Fees',
    status: 'Upcoming',
    isDemoAvailable: true,
    demoDate: '2027-01-04',
  },
];

function readActiveBatches() {
  try {
    const raw = localStorage.getItem('progix_admin_batches_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to static batches
  }
  return batches;
}

export function getUpcomingBatches() {
  return readActiveBatches().filter((b) => b.status !== 'Completed' && b.status !== 'Cancelled');
}

export function getBatchesByCourse(courseSlug) {
  return readActiveBatches().filter(
    (b) => b.courseSlug === courseSlug && b.status !== 'Completed'
  );
}

export function getBatchById(id) {
  return readActiveBatches().find((b) => String(b.id) === String(id));
}

export const batchFilters = {
  courses: [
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
  ],
  months: ['December 2026', 'January 2027', 'February 2027', 'March 2027'],
  modes: ['Offline Classroom'],
};
