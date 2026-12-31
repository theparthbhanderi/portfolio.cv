import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const images = ['og.jpg', 'parth-bhanderi.jpg', 'parth-bhanderi-outdoor.jpg']

mkdirSync(join(root, 'public'), { recursive: true })

for (const name of images) {
  const encoded = readFileSync(join(root, 'public/image-data', `${name}.b64`), 'utf8').trim()
  writeFileSync(join(root, 'public', name), Buffer.from(encoded, 'base64'))
}
