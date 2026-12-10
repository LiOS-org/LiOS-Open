import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://lios-org.github.io',
  base: '/LiOS-Open',
  integrations: [
    starlight({
      title: 'LiOS-Open',
      favicon: '/favicon.svg',
      social: {
        github: 'https://github.com/LiOS-org/LiOS-Open',
      },
      sidebar: [
        { label: 'Getting Started', slug: 'index' },
        {
          label: 'Modules',
          autogenerate: { directory: 'modules' },
        },
      ],
    }),
  ],
});
