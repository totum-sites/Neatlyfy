import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { PORTRAIT_MEDIA, LANDSCAPE_MEDIA, PORTRAIT_SIZES, HOME_HERO_SIZES } from './src/lib/heroPhoto.js'

// Starts the home hero download before the JS bundle runs, only on "/".
// Temporary: prerendered pages will replace it.
function preloadHomeHero() {
  return {
    name: 'preload-home-hero',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return html // dev server
        const assets = Object.values(bundle)
        // Same string as the <picture> srcSet built in src/lib/photos.js.
        const srcset = (name, widths) =>
          widths
            .map((w) => {
              const file = assets.find((a) => a.names?.includes(`${name}-${w}.avif`))
              if (!file) throw new Error(`Hero photo not in the build: ${name}-${w}.avif`)
              return `/${file.fileName} ${w}w`
            })
            .join(', ')
        const links = [
          [PORTRAIT_MEDIA, PORTRAIT_SIZES, srcset('window-portrait', [480, 640, 800, 1080])],
          [LANDSCAPE_MEDIA, HOME_HERO_SIZES, srcset('window', [640, 960, 1280, 1600])],
        ]
        const script = `<script>if(location.pathname==="/")for(const[m,z,s]of ${JSON.stringify(links)}){const l=document.createElement("link");Object.assign(l,{rel:"preload",as:"image",type:"image/avif",media:m,imageSizes:z,imageSrcset:s,fetchPriority:"high"});document.head.appendChild(l)}</script>`
        // Before the stylesheet: an inline script after it would wait for the CSS.
        return html.replace(/<meta name="viewport"[^>]*>/, (tag) => `${tag}\n    ${script}`)
      },
    },
  }
}

// The `@` alias mirrors the shadcn convention (`@/components/ui/...`) that
// shared/marketplace components are written against, so they can be dropped in
// without rewriting every import to a relative path. jsconfig.json carries the
// same mapping so editors resolve it too.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadHomeHero()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
