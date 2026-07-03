export const CONTENT_TYPES = {

  // ======================================================
  // APPLICATION
  // ======================================================

  JSON:
    "application/json",

  XML:
    "application/xml",

  FORM_DATA:
    "multipart/form-data",

  URL_ENCODED:
    "application/x-www-form-urlencoded",

  PDF:
    "application/pdf",

  ZIP:
    "application/zip",

  OCTET_STREAM:
    "application/octet-stream",

  // ======================================================
  // TEXT
  // ======================================================

  TEXT:
    "text/plain",

  HTML:
    "text/html",

  CSS:
    "text/css",

  CSV:
    "text/csv",

  // ======================================================
  // IMAGE
  // ======================================================

  PNG:
    "image/png",

  JPG:
    "image/jpeg",

  JPEG:
    "image/jpeg",

  WEBP:
    "image/webp",

  SVG:
    "image/svg+xml",

  GIF:
    "image/gif",

  // ======================================================
  // AUDIO
  // ======================================================

  MP3:
    "audio/mpeg",

  WAV:
    "audio/wav",

  // ======================================================
  // VIDEO
  // ======================================================

  MP4:
    "video/mp4",

  WEBM:
    "video/webm",

} as const;