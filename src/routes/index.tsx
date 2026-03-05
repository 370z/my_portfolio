import { createFileRoute } from '@tanstack/react-router'
import Hero from '#/features/home/components/Hero'
import ProjectList from '#/features/home/components/ProjectList'
import ExperienceList from '#/features/home/components/ExperienceList'
import { prefetchHomeData } from '#/features/home/hooks/useHomeQueries'

export const Route = createFileRoute('/')({
  component: App,
  loader: async ({ context }) => {
    await prefetchHomeData(context.queryClient)
  },
})

function App() {
  return (
    <div className="space-y-32">
      <Hero />
      <ProjectList />
      <ExperienceList />
    </div>
  )
}
