import type { CONTACTS } from '../src/data/contacts'
import type { Experience } from '../src/types/Experience'
import type { Project } from '../src/types/Project'
import type { Skill } from '../src/types/Skill'

import type { Messages } from './structured-data'

interface LlmsSource {
  contacts: typeof CONTACTS
  french: string
  home: string
  messages: Messages
  projectUrl: (slug: string) => string
  sites: Record<string, string | undefined>
}

export function llmsTxt(source: LlmsSource): string {
  const { contacts, french, home, messages, sites } = source
  const featured = messages.experience.featured
  const background = messages.experience.list as Experience[]
  const projects = messages.project.list as Project[]
  const cases = messages.project.cases as Record<string, { lede: string }>
  const skills = messages.skill.list as Skill[]

  const projectLines = projects.map((project) => {
    const site = project.slug ? sites[project.slug] : undefined
    const lede = project.slug ? cases[project.slug]?.lede : undefined
    const kind = messages.project[`kind-${project.kind}` as 'kind-personal'].toLowerCase()
    const status =
      project.status === 'wip' ? `, ${messages.project['status-wip'].toLowerCase()}` : ''
    const name = project.slug
      ? `[${project.title}](${source.projectUrl(project.slug)})`
      : project.title
    const links = [site && `site: ${site}`, project.link && `code: ${project.link}`].filter(Boolean)

    return [
      `- **${name}** (${project.year}, ${kind}${status})`,
      lede && `: ${lede}`,
      project.chips?.length && ` Stack: ${project.chips.join(', ')}.`,
      links.length && ` ${capitalize(links.join(' · '))}`
    ]
      .filter(Boolean)
      .join('')
  })

  return [
    `# ${messages.footer.author}`,
    '',
    `> ${messages.header.lede} Hauts-de-France, France.`,
    '',
    `Personal site in English at ${home} and in French at ${french}.`,
    '',
    `## ${messages.skill['main-title']}`,
    '',
    ...skills.map((skill) => `- ${skill.label}: ${skill.content.join(', ')}`),
    '',
    `## ${messages.experience['main-title']}`,
    '',
    `- **${featured.title}** (${featured.period}): ${featured.description}`,
    ...background.map(
      (entry) =>
        `- **${entry.title}** (${entry.year}), ${entry.location}` +
        (entry.subtitle ? `: ${entry.subtitle}` : '')
    ),
    '',
    `## ${messages.project['main-title']}`,
    '',
    ...projectLines,
    '',
    `## ${messages.contact['main-title']}`,
    '',
    `- Email: ${contacts.email.user} [at] ${contacts.email.domain}`,
    `- GitHub: ${contacts.github}`,
    `- LinkedIn: ${contacts.linkedin}`,
    ''
  ].join('\n')
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
