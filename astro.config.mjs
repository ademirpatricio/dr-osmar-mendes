// @ts-check
import { defineConfig, fontProviders, svgoOptimizer } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Endereço do site, usado na imagem de compartilhamento. Trocar ao migrar para o domínio final.
  site: 'https://dr-osmar-mendes.malabares.workers.dev',

  // As fontes ficam no projeto e são servidas pelo próprio site, sem chamar o Google
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Coustard',
      cssVariable: '--fonte-coustard',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fontes/coustard-latin-400-normal.woff2'], weight: 400, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Red Hat Display',
      cssVariable: '--fonte-red-hat',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fontes/red-hat-display-latin-wght-normal.woff2'], weight: '300 900', style: 'normal' },
        ],
      },
    },
  ],

  // Performance: o CSS vai junto com a página, e os ícones perdem dados que não aparecem na tela
  build: { inlineStylesheets: 'always' },
  experimental: { svgOptimizer: svgoOptimizer() },

  integrations: [react()],
});