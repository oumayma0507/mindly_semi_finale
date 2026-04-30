'use client'

import React from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { AppBadge, appBadgeCtaClass } from '@/components/shared/AppBadge'
import Link from 'next/link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []

  // If the Header global isn't configured yet (no navItems), render a small default nav
  // so the navbar doesn't look "empty".
  if (!navItems.length) {
    return (
      <nav className="flex items-center gap-3">
        <div className="flex items-center gap-5">
          <Link
            href="/accompagnement"
            className="text-[15px] font-medium text-violet-900/80 transition hover:text-violet-600"
          >
            Accueil
          </Link>
          <Link
            href="/fonctionnalites"
            className="text-[15px] font-medium text-violet-900/80 transition hover:text-violet-600"
          >
            Fonctionnalites
          </Link>
          <Link
            href="/a-propos"
            className="text-[15px] font-medium text-violet-900/80 transition hover:text-violet-600"
          >
            A propos
          </Link>
        </div>

        <AppBadge asChild size="md" className={`${appBadgeCtaClass} min-h-11 min-w-[162px] px-7 py-3 text-[15px]`}>
          <Link href="/se-connecter">Se connecter</Link>
        </AppBadge>
      </nav>
    )
  }

  const hasActionButtons = navItems.length >= 2

  const mainItems = hasActionButtons ? navItems.slice(0, -2) : navItems
  const loginItem = hasActionButtons ? navItems[navItems.length - 2] : null
  const signupItem = hasActionButtons ? navItems[navItems.length - 1] : null

  return (
    <nav className="flex items-center gap-3">
      <div className="flex items-center gap-5">
        {mainItems.map(({ link }, i) =>
          link ? (
            <CMSLink
              key={i}
              {...link}
              appearance="link"
              className="text-[15px] font-medium text-violet-900/80 transition hover:text-violet-600"
            />
          ) : null,
        )}
      </div>

      {loginItem?.link && (
        <AppBadge asChild size="md" className={`${appBadgeCtaClass} min-h-11 min-w-[162px] px-7 py-3 text-[15px]`}>
          <CMSLink {...loginItem.link} appearance="link" />
        </AppBadge>
      )}

      {signupItem?.link && (
        <AppBadge asChild size="md" className={`${appBadgeCtaClass} min-h-11 min-w-[162px] px-7 py-3 text-[15px]`}>
          <CMSLink {...signupItem.link} appearance="link" />
        </AppBadge>
      )}
    </nav>
  )
}
