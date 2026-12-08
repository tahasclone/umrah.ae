export function GET() {
  // Temporary diagnostic: reports only presence, never values.
  return Response.json({
    blobToken: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    s3: Boolean(process.env.S3_BUCKET),
  })
}
