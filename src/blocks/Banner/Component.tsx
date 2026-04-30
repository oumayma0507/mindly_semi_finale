import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

type Props = {
  className?: string
  content?: any
  style?: string
}

export const BannerBlock: React.FC<Props> = ({ className, content, style }) => {
  return (
    <div className={cn('mx-auto my-8 w-full', className)}>
      <div
        className={cn('border py-3 px-6 flex items-center rounded', {
          'border-border bg-card': style === 'info',
          'border-red-500 bg-red-100': style === 'error',
          'border-green-500 bg-green-100': style === 'success',
          'border-yellow-500 bg-yellow-100': style === 'warning',
        })}
      >
        {content && <RichText data={content} enableGutter={false} enableProse={false} />}
      </div>
    </div>
  )
}
