import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data'

export default function Projects() {
  return (
    <Section id="projects" title="My Projects" intro="Things I’ve built and am building. Links appear here as each project goes public.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
    </Section>
  )
}
