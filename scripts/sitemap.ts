import { execFileSync } from 'node:child_process'

import type { Locale } from '../src/i18n'
import type { Route } from '../src/routes'

interface SitemapSource {
  locales: Locale[]
  routes: Route[]
  url: (route: Route) => string
}

export function sitemapXml({ locales, routes, url }: SitemapSource): string {
  const lastmod = contentLastModified()

  const entries = routes.map((route) =>
    [
      '  <url>',
      `    <loc>${url(route)}</loc>`,
      ...locales.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt}" href="${url({ ...route, locale: alt })}" />`
      ),
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '  </url>'
    ].join('\n')
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
}

function contentLastModified(): string | undefined {
  try {
    const git = (...args: string[]) =>
      execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

    if (git('rev-parse', '--is-shallow-repository') !== 'false') {
      return undefined
    }

    return (
      git('log', '-1', '--format=%cs', '--', 'src/locales', 'src/data', 'src/assets') || undefined
    )
  } catch {
    return undefined
  }
}
