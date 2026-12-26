import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rizkadn.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  fonts: [
    {
      // Paket variable dipakai karena judul butuh sumbu lebar (wdth 125).
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-judul',
      fallbacks: ['Arial Black', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'],
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Solway',
      cssVariable: '--font-teks',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Rockwell', 'serif'],
    },
  ],
});
