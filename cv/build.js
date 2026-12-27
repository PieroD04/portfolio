// Prints cv/cv.<lang>.html to public/cv/ with headless Chrome. Set CHROME if it lives elsewhere.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
for (const lang of ['en', 'es']) {
  const out = fileURLToPath(new URL(`../public/cv/piero-delgado-cv-${lang}.pdf`, import.meta.url))
  execFileSync(chrome, ['--headless', '--no-pdf-header-footer', `--print-to-pdf=${out}`,
    new URL(`./cv.${lang}.html`, import.meta.url).href], { stdio: 'inherit' })
}
