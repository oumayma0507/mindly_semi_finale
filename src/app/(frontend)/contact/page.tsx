import ContactHeroBlock from '@/components/blocks/contact/ContactHeroBlock'
import ContactInfosBlock from '@/components/blocks/contact/ContactInfosBlock'
import ContactFormBlock from '@/components/blocks/contact/ContactFormBlock'

export const dynamic = 'force-static'

export default function PageContact() {
  return (
    <div style={{ padding: '8px 0 26px', fontFamily: 'var(--font-zain), sans-serif', background: 'var(--mindly-bg)' }}>
      <section
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          background: 'var(--mindly-bg)',
          borderRadius: 28,
          border: '1px solid var(--mindly-contact-border)',
          padding: '26px clamp(14px,3vw,34px) 34px',
          position: 'relative',
        }}
      >
        <ContactHeroBlock />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 18,
            alignItems: 'start',
          }}
        >
          <ContactInfosBlock />
          <ContactFormBlock />
        </div>
      </section>
    </div>
  )
}
