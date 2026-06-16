import { removeBackground } from '@imgly/background-removal-node'
import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const inputPath = join(__dirname, '../src/assets/photos/profile.jfif')
const outputPath = join(__dirname, '../src/assets/photos/profile-nobg.png')
const publicPath = join(__dirname, '../node_modules/@imgly/background-removal-node/dist/')

console.log('Removing background from profile.jfif...')

const imageData = readFileSync(inputPath)
const blob = new Blob([imageData], { type: 'image/jpeg' })

const result = await removeBackground(blob, {
  publicPath: `file://${publicPath.replace(/\\/g, '/')}/`,
  model: 'medium',
})

const rawBuffer = Buffer.from(await result.arrayBuffer())

console.log('Restoring original colors...')

const corrected = await sharp(rawBuffer)
  .modulate({ saturation: 1.45, brightness: 1.04 })
  .png({ quality: 100 })
  .toBuffer()

writeFileSync(outputPath, corrected)
console.log('Done! Saved to:', outputPath)
