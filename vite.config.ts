import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/*
 * Odatda sayt domen ildizida ochiladi ('/').
 * GitHub Pages'da u ichki manzilda turadi: https://uzb-ramos.github.io/Portifoliy/ —
 * shuning uchun workflow (.github/workflows/deploy.yml) BASE_PATH=/Portifoliy/ va SITE_URL beradi.
 */
const base = process.env.BASE_PATH || '/'
const siteUrl = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/?$/, '/') : ''

/** Ulashish rasmi (og:image) to'liq manzil bilan bo'lishi kerak — sayt manzili ma'lum bo'lsa, qo'yib beradi. */
function siteUrlMeta(): Plugin {
  return {
    name: 'site-url-meta',
    transformIndexHtml: {
      // Vite og:image manzilini o'zi qayta ishlaydi — biz undan oldin to'liq manzil qo'yamiz
      order: 'pre',
      handler(html) {
        if (!siteUrl) return html
        return html
          .replaceAll('content="/og-image.jpg"', `content="${siteUrl}og-image.jpg"`)
          .replace('<meta property="og:type"', `<meta property="og:url" content="${siteUrl}" />\n    <meta property="og:type"`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  // Eskiroq telefonlar ham ochsin: media so'rovlar `(width >= 40rem)` emas, `(min-width: 40rem)` bo'lib chiqadi
  build: { target: ['chrome100', 'edge100', 'firefox100', 'safari15.4', 'ios15.4'] },
  plugins: [react(), tailwindcss(), siteUrlMeta()],
  server: {
    port: 5180,
  },
  preview: {
    port: 4180,
  },
})
