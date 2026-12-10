/**
 * Configurable business information.
 * Anything left empty is hidden or replaced with a clearly marked fallback.
 * Do not add destinations here unless they are official.
 */
export const siteConfig = {
  name: 'Apnazo',
  /** Official website (from the brand reference). */
  officialSite: 'https://www.apnazo.com/',
  /** Official partner / seller page published on the Apnazo website. */
  partnerUrl: 'https://www.apnazo.com/seller',
  /** Login destination. Left on the official site until an app login URL is published. */
  loginUrl: 'https://www.apnazo.com/',
  /** Add the real contact email here to enable the contact form mailto. */
  contactEmail: '',
  /** Home city shown on the official site. Update when more cities launch. */
  launchCity: 'Rourkela',
  /** Add official store URLs only when the app is live. */
  stores: { googlePlay: '', appStore: '' },
  /** Add only official, verified social profile URLs. Empty entries are not rendered. */
  social: { instagram: '', facebook: '', linkedin: '', youtube: '' },
} as const

export type SocialKey = keyof typeof siteConfig.social
