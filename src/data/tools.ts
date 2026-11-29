interface Tool {
  label: string
  link: string
}

const tools: Record<string, Tool> = {
  angular: {
    label: 'Angular',
    link: 'https://angular.dev/'
  },
  bun: {
    label: 'Bun',
    link: 'https://bun.sh/'
  },
  claude: {
    label: 'Claude',
    link: 'https://www.anthropic.com/claude'
  },
  cloudflare: {
    label: 'Cloudflare',
    link: 'https://www.cloudflare.com/'
  },
  docker: {
    label: 'Docker',
    link: 'https://www.docker.com/'
  },
  grafana: {
    label: 'Grafana',
    link: 'https://grafana.com/'
  },
  laravel: {
    label: 'Laravel',
    link: 'https://laravel.com/'
  },
  mysql: {
    label: 'MySQL',
    link: 'https://www.mysql.com/'
  },
  nuxt: {
    label: 'Nuxt',
    link: 'https://nuxt.com/'
  },
  oxlint: {
    label: 'Oxlint',
    link: 'https://oxc.rs/docs/guide/usage/linter.html'
  },
  phaser: {
    label: 'Phaser',
    link: 'https://phaser.io/'
  },
  php: {
    label: 'PHP',
    link: 'https://www.php.net/'
  },
  pinia: {
    label: 'Pinia',
    link: 'https://pinia.vuejs.org/'
  },
  pixijs: {
    label: 'PixiJS',
    link: 'https://pixijs.com/'
  },
  playwright: {
    label: 'Playwright',
    link: 'https://playwright.dev/'
  },
  pyqt: {
    label: 'PyQt',
    link: 'https://www.riverbankcomputing.com/static/Docs/PyQt6/'
  },
  python: {
    label: 'Python',
    link: 'https://www.python.org/'
  },
  rabbitmq: {
    label: 'RabbitMQ',
    link: 'https://www.rabbitmq.com/'
  },
  resend: {
    label: 'Resend',
    link: 'https://resend.com/'
  },
  stripe: {
    label: 'Stripe',
    link: 'https://stripe.com/'
  },
  supabase: {
    label: 'Supabase',
    link: 'https://supabase.com/'
  },
  swift: {
    label: 'Swift',
    link: 'https://www.swift.org/'
  },
  symfony: {
    label: 'Symfony',
    link: 'https://symfony.com/'
  },
  tailwind: {
    label: 'Tailwind',
    link: 'https://tailwindcss.com/'
  },
  typescript: {
    label: 'TypeScript',
    link: 'https://www.typescriptlang.org/'
  },
  vercel: {
    label: 'Vercel',
    link: 'https://vercel.com/'
  },
  vitest: {
    label: 'Vitest',
    link: 'https://vitest.dev/'
  },
  vue: {
    label: 'Vue',
    link: 'https://vuejs.org/'
  }
}

export default tools
