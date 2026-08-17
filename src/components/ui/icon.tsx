import * as Phosphor from '@phosphor-icons/react/dist/ssr'
import type { IconProps as PhosphorProps } from '@phosphor-icons/react'

import type { IconName } from '@/lib/page-keys'

interface IconProps extends Omit<PhosphorProps, 'ref' | 'name'> {
  name?: IconName | string | null
}

/**
 * Maps a CMS icon-name string to a Phosphor icon.
 * Falls back to a neutral glyph so an unknown name never breaks layout.
 */
export function Icon({ name, weight = 'light', size = 24, ...rest }: IconProps) {
  const Component = (name && (Phosphor as Record<string, unknown>)[name]) as
    | React.ComponentType<PhosphorProps>
    | undefined
  const Resolved = Component ?? Phosphor.Sparkle
  return <Resolved weight={weight} size={size} aria-hidden {...rest} />
}
