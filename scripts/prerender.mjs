import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { render } from '../dist-ssr/entry-server.js'

const outputDirectory = resolve('dist')
const htmlPath = resolve(outputDirectory, 'index.html')
const template = await readFile(htmlPath, 'utf8')
const appHtml = render()

if (!template.includes('<div id="root"></div>')) {
  throw new Error('O ponto de montagem #root não foi encontrado para o prerender.')
}

await writeFile(
  htmlPath,
  template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`),
  'utf8',
)
await rm(resolve('dist-ssr'), { recursive: true, force: true })
