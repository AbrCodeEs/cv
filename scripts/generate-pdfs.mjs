#!/usr/bin/env node
/**
 * Generates PDF for each CV version by launching a headless browser,
 * printing the built Astro page, and saving to cv-pdfs/.
 *
 * Prerequisites:
 *   pnpm build          (builds the site to dist/)
 *   pnpm preview        (serves dist/ on localhost:4321) — run in another terminal
 *
 * Usage:
 *   node scripts/generate-pdfs.mjs
 */

import puppeteer from "puppeteer"
import { mkdir } from "fs/promises"
import { resolve } from "path"

const BASE_URL = "http://localhost:4321"
const OUTPUT_DIR = resolve("cv-pdfs")

const CV_VERSIONS = [
  { slug: "",            label: "Abraham_Escalona_EN_Master",       lang: "en" },
  { slug: "es",          label: "Abraham_Escalona_ES_Master",       lang: "es" },
  { slug: "fullstack",   label: "Abraham_Escalona_EN_FullStack",    lang: "en" },
  { slug: "fullstack-es",label: "Abraham_Escalona_ES_FullStack",    lang: "es" },
  { slug: "backend",     label: "Abraham_Escalona_EN_Backend",      lang: "en" },
  { slug: "backend-es",  label: "Abraham_Escalona_ES_Backend",      lang: "es" },
  { slug: "frontend",    label: "Abraham_Escalona_EN_Frontend",     lang: "en" },
  { slug: "frontend-es", label: "Abraham_Escalona_ES_Frontend",     lang: "es" },
  { slug: "fintech",     label: "Abraham_Escalona_EN_Fintech",      lang: "en" },
  { slug: "fintech-es",  label: "Abraham_Escalona_ES_Fintech",      lang: "es" },
  { slug: "mobile",      label: "Abraham_Escalona_EN_Mobile",       lang: "en" },
  { slug: "mobile-es",   label: "Abraham_Escalona_ES_Mobile",       lang: "es" },
]

async function generatePDFs() {
  await mkdir(OUTPUT_DIR, { recursive: true })

  const browser = await puppeteer.launch({
    headless: true,
    executablePath: "/usr/bin/google-chrome-stable",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  })

  console.log(`Saving PDFs to: ${OUTPUT_DIR}\n`)

  for (const { slug, label } of CV_VERSIONS) {
    const url = slug ? `${BASE_URL}/${slug}` : BASE_URL
    const outPath = resolve(OUTPUT_DIR, `${label}.pdf`)

    const page = await browser.newPage()
    await page.goto(url, { waitUntil: "networkidle0" })

    await page.pdf({
      path: outPath,
      format: "A4",
      printBackground: true,
      margin: { top: "12mm", bottom: "12mm", left: "14mm", right: "14mm" },
    })

    await page.close()
    console.log(`✓  ${label}.pdf`)
  }

  await browser.close()
  console.log(`\nDone. ${CV_VERSIONS.length} PDFs generated.`)
}

generatePDFs().catch((err) => {
  console.error(err)
  process.exit(1)
})
