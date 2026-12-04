const GITHUB_USERNAME = 'quentinmcq'
const LINKEDIN_USERNAME = 'quentin-macq'

export const CONTACTS = {
  email: { user: 'portfolio', domain: 'quentin-macq.dev' },
  github: `https://github.com/${GITHUB_USERNAME}`,
  githubHandle: `@${GITHUB_USERNAME}`,
  linkedin: `https://fr.linkedin.com/in/${LINKEDIN_USERNAME}`,
  linkedinHandle: `@${LINKEDIN_USERNAME}`
} as const

export function repoUrl(slug: string) {
  return `${CONTACTS.github}/${slug}`
}
