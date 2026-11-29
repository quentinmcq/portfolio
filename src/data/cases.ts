import bombermanShot from '@/assets/cases/bomberman.webp'
import pilpoilShot from '@/assets/cases/pilpoil.webp'
import pokebrawlShot from '@/assets/cases/pokebrawl.webp'
import pokedateShot from '@/assets/cases/pokedate.webp'
import portfolioShot from '@/assets/cases/portfolio.webp'
import wizardTombShot from '@/assets/cases/wizard-tomb.webp'

interface CaseFigure {
  frame: 'phone' | 'plain'
  height: number
  src: string
  width: number
}

export interface CaseStudy {
  figure: CaseFigure
  site?: string
  slug: string
}

export const CASES: CaseStudy[] = [
  {
    figure: { frame: 'phone', height: 1800, src: pokebrawlShot, width: 840 },
    site: 'https://pokebrawl.fr',
    slug: 'pokebrawl'
  },
  {
    figure: { frame: 'phone', height: 1800, src: pokedateShot, width: 840 },
    site: 'https://pokedate.fr',
    slug: 'pokedate'
  },
  {
    figure: { frame: 'plain', height: 1125, src: portfolioShot, width: 1800 },
    slug: 'portfolio'
  },
  {
    figure: { frame: 'phone', height: 1826, src: wizardTombShot, width: 840 },
    slug: 'wizard-tomb'
  },
  {
    figure: { frame: 'phone', height: 1637, src: pilpoilShot, width: 840 },
    site: 'https://pilpoil.app',
    slug: 'pilpoil'
  },
  {
    figure: { frame: 'plain', height: 820, src: bombermanShot, width: 1200 },
    slug: 'bomberman'
  }
]

export function findCase(slug?: string): CaseStudy | undefined {
  return CASES.find((entry) => entry.slug === slug)
}
