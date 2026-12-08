/**
 * One-time sync of the committed public/media files into the Vercel Blob store,
 * so existing images keep working the moment BLOB_READ_WRITE_TOKEN is deployed
 * (Payload then serves every media doc from Blob, seeded ones included).
 *
 * Usage: BLOB_READ_WRITE_TOKEN=vercel_blob_rw_... node scripts/sync-media-to-blob.mjs
 */
import fs from 'fs'
import path from 'path'
import { put } from '@vercel/blob'

const token = process.env.BLOB_READ_WRITE_TOKEN
if (!token) {
  console.error('Set BLOB_READ_WRITE_TOKEN first.')
  process.exit(1)
}

const dir = path.resolve(import.meta.dirname, '../public/media')
const files = fs.readdirSync(dir).filter((f) => !f.startsWith('.'))
console.log(`Uploading ${files.length} files from public/media ...`)

let done = 0
for (const name of files) {
  const buffer = fs.readFileSync(path.join(dir, name))
  await put(name, buffer, {
    access: 'public',
    token,
    addRandomSuffix: false,
    allowOverwrite: true,
  })
  done += 1
  if (done % 20 === 0 || done === files.length) console.log(`  ${done}/${files.length}`)
}
console.log('Sync complete.')
