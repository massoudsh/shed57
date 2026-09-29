import { ProjectsView } from '@/components/ProjectsView'
import { SiteShell } from '@/components/SiteShell'
import { getAllProjects } from '@/lib/projects'

export default async function ProjectsPage() {
  const projects = await getAllProjects()
  return (
    <SiteShell lang="fa">
      <ProjectsView projects={projects} />
    </SiteShell>
  )
}
