import {
  Terminal, Code2, Globe, Palette, Braces, Atom, Server, Database, GitBranch, Brain,
  LayoutDashboard, CalendarCheck, MapPinned, GraduationCap, BookOpenCheck, Bot,
  Briefcase, Award, Presentation, Trophy, Sparkles,
} from 'lucide-react'

// Register any icon name used in src/data.js here (keeps the bundle small).
const icons = { Terminal, Code2, Globe, Palette, Braces, Atom, Server, Database, GitBranch, Brain, LayoutDashboard, CalendarCheck, MapPinned, GraduationCap, BookOpenCheck, Bot, Briefcase, Award, Presentation, Trophy }

export default function Icon({ name, ...props }) {
  const C = icons[name] || Sparkles
  return <C aria-hidden="true" {...props} />
}
