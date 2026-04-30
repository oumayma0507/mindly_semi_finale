import FeaturesHeroBlock from '@/components/blocks/features/FeaturesHeroBlock'
import FeaturesTabsBlock from '@/components/blocks/features/FeaturesTabsBlock'
import FeatureHighlightBlock from '@/components/blocks/features/FeatureHighlightBlock'
import NutritionBlock from '@/components/blocks/features/NutritionBlock'

export const dynamic = 'force-static'

export default function PageFonctionnalites() {
  return (
    <main
      className="fonctionnalites-page bg-[var(--mindly-bg-strong)] font-[family-name:var(--font-zain)] [&_section>.pointer-events-none.absolute.inset-0]:!hidden [&_section]:!bg-transparent"
      style={{
        backgroundImage:
          'radial-gradient(circle at 16% 20%, rgba(137,94,248,0.10), transparent 28%), radial-gradient(circle at 82% 22%, rgba(137,94,248,0.10), transparent 30%), radial-gradient(circle at 50% 80%, rgba(169,135,255,0.08), transparent 30%)',
      }}
    >
      <FeaturesHeroBlock />
      <FeaturesTabsBlock />
      <FeatureHighlightBlock />
      <NutritionBlock />
    </main>
  )
}
