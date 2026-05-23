import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const brandPath = path.resolve(__dirname, 'src/config/app.json');
const brand = JSON.parse(fs.readFileSync(brandPath, 'utf8'));
const description = `${brand.title} — full-stack starter with Google auth and Polar billing.`;

function writeWebManifest() {
  const manifest = {
    name: brand.title,
    short_name: brand.title,
    description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fafafa',
    theme_color: '#1a36b1',
    icons: [
      {
        src: '/flyer-inside-p-and-no-bg.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };
  fs.writeFileSync(
    path.resolve(__dirname, 'public/site.webmanifest'),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
}

function appBrandingPlugin() {
  return {
    name: 'app-branding',
    configResolved() {
      writeWebManifest();
    },
    transformIndexHtml(html) {
      return html
        .replace(/<title>[^<]*<\/title>/, `<title>${brand.title}</title>`)
        .replace(
          /content="Boilerplate — full-stack starter[^"]*"/g,
          `content="${description}"`,
        )
        .replace(/content="Boilerplate logo"/g, `content="${brand.title} logo"`)
        .replace(/content="Boilerplate"/g, `content="${brand.title}"`)
        .replace(/"name": "Boilerplate"/g, `"name": "${brand.title}"`)
        .replace(
          /"description": "Boilerplate — full-stack starter[^"]*"/g,
          `"description": "${description}"`,
        );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), appBrandingPlugin()],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
});
