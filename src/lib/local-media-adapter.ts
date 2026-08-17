import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_MEDIA_DIR = path.resolve(dirname, '../../public/media')

/**
 * Serves media straight from public/media as plain static files, committed to the repo,
 * instead of Payload's own /api/media/file/:filename route. This is what makes images work
 * on serverless hosts (Vercel) with no writable filesystem and no cloud storage bucket:
 * the seed script commits files into public/media ahead of time, and this adapter's
 * generateURL is the only thing that decides what URL each doc reports.
 *
 * handleUpload/handleDelete still work for real admin-panel uploads in dev or the Docker
 * self-hosted deployment (public/media is writable there); on Vercel a live admin upload
 * would still need real remote storage (S3/R2), same as any serverless host.
 */
export const localMediaAdapter: Adapter = () => ({
  name: 'local-public-folder',
  generateURL: ({ filename }) => `/media/${filename}`,
  handleUpload: async ({ file }) => {
    fs.mkdirSync(PUBLIC_MEDIA_DIR, { recursive: true })
    await fs.promises.writeFile(path.join(PUBLIC_MEDIA_DIR, file.filename), file.buffer)
  },
  // No-op by design: files under public/media are committed to the repo (see
  // src/seed/media.ts) and re-derivable from src/seed/media-manifest.json. The seed script
  // wipes and recreates every media doc on each run, which would otherwise delete these
  // physical files out from under the deployed site.
  handleDelete: async () => {},
  staticHandler: async (_req, { params: { filename } }) => {
    const filePath = path.join(PUBLIC_MEDIA_DIR, filename)
    if (!fs.existsSync(filePath)) {
      return new Response('Not found', { status: 404 })
    }
    const data = await fs.promises.readFile(filePath)
    return new Response(new Uint8Array(data))
  },
})
