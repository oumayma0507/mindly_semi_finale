import AboutHeroBlock from '@/components/blocks/about/AboutHeroBlock'
import AboutTeamBlock from '@/components/blocks/about/AboutTeamBlock'
import AboutEthicsBlock from '@/components/blocks/about/AboutEthicsBlock'
import AboutVisionBlock from '@/components/blocks/about/AboutVisionBlock'

export const dynamic = 'force-static'

export default function PageAPropos() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--mindly-bg)] px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl relative">
        <AboutHeroBlock />
        <AboutTeamBlock />
        <AboutEthicsBlock />
        <AboutVisionBlock />
      </div>
    </main>
  )
}
