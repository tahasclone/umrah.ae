import path from 'path'
import { fileURLToPath } from 'url'

import type { CollectionConfig } from 'payload'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    // <project root>/media — mounted as a volume in docker-compose (self-hosted admin uploads)
    staticDir: path.resolve(dirname, '../../media'),
    // The seed script creates docs that point at files already committed under public/media
    // (see src/seed/media.ts) without uploading a file through the create call.
    filesRequiredOnCreate: false,
    imageSizes: [
      { name: 'thumbnail', width: 480 },
      { name: 'card', width: 768 },
      { name: 'hero', width: 1600 },
      // BlogPosting schema needs 16:9, 4:3 and 1:1 variants
      { name: 'og16x9', width: 1200, height: 675, position: 'centre' },
      { name: 'four3', width: 1200, height: 900, position: 'centre' },
      { name: 'square', width: 1200, height: 1200, position: 'centre' },
    ],
    mimeTypes: ['image/*'],
  },
}
