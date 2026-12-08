// ✏️ EDIT THIS FILE to update the whole portfolio. Leave a link as '' to show an "add link" placeholder.
export const profile = {
  name: 'Polsani Arun',
  brand: 'PGR Tech',
  headline: 'Building Ideas Into Digital Solutions.',
  subtitle: 'B.Tech CSE (AI & ML) Student | Developer | Entrepreneur',
  intro: 'I turn curiosity into working software: web apps, student tools and AI experiments that solve everyday problems.',
  email: 'grao34535@gmail.com',
  github: 'https://github.com/pgrtech09',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-id'
  resume: '${import.meta.env.BASE_URL}resume.pdf', // put your file at public/resume.pdf
}

export const nav = ['About', 'Skills', 'Projects', 'PGR Tech', 'Education', 'Experience', 'Vision', 'Contact']
export const slug = (s) => s.toLowerCase().replace(/\s+/g, '-')

// level: 1 = Learning, 2 = Familiar. Adjust honestly as you grow.
export const skills = [
  { name: 'C Programming', level: 2, icon: 'Terminal' },
  { name: 'Python', level: 2, icon: 'Code2' },
  { name: 'HTML', level: 2, icon: 'Globe' },
  { name: 'CSS', level: 2, icon: 'Palette' },
  { name: 'JavaScript', level: 2, icon: 'Braces' },
  { name: 'React.js', level: 1, icon: 'Atom' },
  { name: 'Node.js', level: 1, icon: 'Server' },
  { name: 'Supabase', level: 1, icon: 'Database' },
  { name: 'Git and GitHub', level: 2, icon: 'GitBranch' },
  { name: 'AI & Machine Learning', level: 1, icon: 'Brain' },
]

// tech lists are suggestions: replace with what you actually used.
export const projects = [
  { name: 'PGR WorkSphere', icon: 'LayoutDashboard', from: '#8b5cf6', to: '#38bdf8', tech: ['React', 'Supabase', 'Tailwind CSS'],
    description: 'A workspace and task management platform for individuals, students, and teams.', image: '', github: '', demo: '' },
  { name: 'Attendance Tracker', icon: 'CalendarCheck', from: '#38bdf8', to: '#22d3ee', tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'A web application for managing student attendance.', image: '', github: '', demo: '' },
  { name: 'ROCPL Travel Log', icon: 'MapPinned', from: '#6366f1', to: '#a855f7', tech: ['React', 'Node.js'],
    description: 'A travel management and logging application.', image: '', github: '', demo: '' },
  { name: 'Student Management System', icon: 'GraduationCap', from: '#0ea5e9', to: '#6366f1', tech: ['Python', 'C'],
    description: 'A system for managing student information and academic activities.', image: '', github: '', demo: '' },
  { name: 'StudyZen', icon: 'BookOpenCheck', from: '#a855f7', to: '#ec4899', tech: ['Concept', 'UI/UX'],
    description: 'A student-focused learning and productivity concept.', image: '', github: '', demo: '' },
  { name: 'AI Semester Assistant', icon: 'Bot', from: '#22d3ee', to: '#8b5cf6', tech: ['Python', 'AI / ML'],
    description: 'An AI-powered academic assistance project.', image: '', github: '', demo: '' },
]

export const education = {
  degree: 'B.Tech CSE (AI & ML)',
  college: 'Jyothishmathi Institute of Technology and Science',
  place: 'Karimnagar, Telangana',
  university: 'JNTUH · Regulation R25',
}

// Placeholders: replace with real entries (set placeholder: false once filled).
export const experience = [
  { type: 'Internship', icon: 'Briefcase', title: 'Internship title', org: 'Organisation name', note: 'Add role, dates and what you built.', placeholder: true },
  { type: 'Certification', icon: 'Award', title: 'Certification name', org: 'Issuing body', note: 'Add issue date and credential link.', placeholder: true },
  { type: 'Workshop', icon: 'Presentation', title: 'Workshop or event', org: 'Host', note: 'Add topic and what you learned.', placeholder: true },
  { type: 'Achievement', icon: 'Trophy', title: 'Achievement', org: 'Where / when', note: 'Add hackathons, awards or milestones.', placeholder: true },
]
