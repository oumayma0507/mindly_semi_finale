import AccompagnementHeroBlock from '@/components/blocks/accompagnement/AccompagnementHeroBlock'
import AccompagnementStressBlock from '@/components/blocks/accompagnement/AccompagnementStressBlock'
import AccompagnementProcessBlock from '@/components/blocks/accompagnement/AccompagnementProcessBlock'

export const dynamic = 'force-static'

export default function PageAccompagnement() {
  return (
    <main
      className="bg-[var(--mindly-bg)] font-[family-name:var(--font-zain)]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 24% 8%, rgba(137,94,248,0.08), transparent 30%), radial-gradient(circle at 82% 22%, rgba(137,94,248,0.10), transparent 34%), radial-gradient(circle at 48% 74%, rgba(169,135,255,0.08), transparent 36%)',
      }}
    >
      <AccompagnementHeroBlock />
      <AccompagnementStressBlock />
      <AccompagnementProcessBlock />
    </main>
  )
}
