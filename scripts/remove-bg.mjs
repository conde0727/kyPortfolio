import { removeBackground } from '@imgly/background-removal-node'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const inputPath = join(__dirname, '../src/assets/photos/profile.jfif')
const outputPath = join(__dirname, '../src/assets/photos/profile-nobg.png')
const publicPath = join(__dirname, '../node_modules/@imgly/background-removal-node/dist/')

console.log('Removing background from profile photo...')

const imageData = readFileSync(inputPath)
const blob = new Blob([imageData], { type: 'image/jpeg' })

const result = await removeBackground(blob, {
  publicPath: `file://${publicPath.replace(/\\/g, '/')}/`,
})

const buffer = Buffer.from(await result.arrayBuffer())
writeFileSync(outputPath, buffer)

console.log('Done! Saved to:', outputPath)
