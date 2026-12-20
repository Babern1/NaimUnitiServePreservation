import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://babern1.github.io',
  base: '/NaimUnitiServePreservation',
  integrations: [starlight({
    title: 'Naim UnitiServe Preservation',
    description: 'Independent research and preservation of the original Naim UnitiServe hardware.',
    social: [{ icon: 'github', label: 'GitHub repository', href: 'https://github.com/Babern1/NaimUnitiServePreservation' }],
    customCss: ['./src/styles/custom.css'],
    sidebar: [
      { label: 'Start here', items: [{ label: 'Overview', link: '/' }, { label: 'Project status', link: '/project-status/' }] },
      { label: 'Hardware', items: [{ autogenerate: { directory: 'hardware' } }] },
      { label: 'Restoration', items: [{ autogenerate: { directory: 'restoration' } }] },
      { label: 'Original software', items: [{ autogenerate: { directory: 'software' } }] },
      { label: 'Research log', items: [{ autogenerate: { directory: 'research-log' } }] },
      { label: 'Contributing', items: [{ autogenerate: { directory: 'contributing' } }] },
    ],
  })],
});
