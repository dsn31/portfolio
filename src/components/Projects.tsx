import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="03"
            label="Projects"
            title="Selected Work"
            subtitle="Engineering practical solutions through full-stack development and AI."
          />
        </div>

        <div className="lg:col-span-9 space-y-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
