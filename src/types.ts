export type ProjectStatus = 'live' | 'coming-soon'

export interface Project {
  slug: string
  name: string
  blurb: string
  repo: string | null
  liveUrl: string | null
  status: ProjectStatus
  thumbnail: string
  featured: boolean
  cta: string
  /** Game is a clone of a trademarked title; rename before public deploy. */
  renamePending?: boolean
  /** CSS object-position for the cover-cropped thumbnail (default centered) */
  thumbPosition?: string
  /** CSS object-fit for the thumbnail (default cover) */
  thumbFit?: 'cover' | 'contain'
  /** Optional small extra link shown under the card (e.g. a personalized demo). */
  secondaryLink?: { url: string; label: string }
  /** Optional promo pill overlaid on the thumbnail (e.g. "Daily Challenges!"). */
  badge?: string
  /** A page on this site (e.g. '/ga2ramos'). When set, the card links here instead of to liveUrl. */
  internalPath?: string
  /** Draw an accent outline around the whole card to make it stand out. */
  highlight?: boolean
}
