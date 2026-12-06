export type PreviewKind = "image" | "pdf" | "markdown" | "text" | "video" | "audio" | "model" | "office";

const byExtension: Record<string, PreviewKind> = {
  ...Object.fromEntries(
    ["png", "jpg", "jpeg", "gif", "webp", "avif", "bmp", "ico", "svg"].map((ext) => [ext, "image" as const]),
  ),
  pdf: "pdf",
  md: "markdown",
  markdown: "markdown",
  ...Object.fromEntries(
    [
      "txt",
      "log",
      "json",
      "jsonl",
      "xml",
      "yaml",
      "yml",
      "toml",
      "ini",
      "cfg",
      "conf",
      "env",
      "html",
      "htm",
      "css",
      "scss",
      "js",
      "mjs",
      "cjs",
      "jsx",
      "ts",
      "tsx",
      "py",
      "rb",
      "php",
      "java",
      "kt",
      "go",
      "rs",
      "c",
      "h",
      "cpp",
      "hpp",
      "cs",
      "swift",
      "sh",
      "bash",
      "ps1",
      "bat",
      "sql",
      "lua",
      "diff",
      "patch",
      "srt",
      "vtt",
      "rtf",
    ].map((ext) => [ext, "text" as const]),
  ),
  ...Object.fromEntries(["mp4", "webm", "ogv", "mov"].map((ext) => [ext, "video" as const])),
  ...Object.fromEntries(
    ["docx", "xlsx", "pptx", "odt", "ods", "odp", "csv", "tsv"].map((ext) => [ext, "office" as const]),
  ),
  ...Object.fromEntries(
    ["fbx", "obj", "stl", "gcode", "gco", "gltf", "glb", "ply", "3mf"].map((ext) => [ext, "model" as const]),
  ),
  ...Object.fromEntries(
    ["mp3", "wav", "ogg", "oga", "m4a", "flac", "aac", "opus"].map((ext) => [ext, "audio" as const]),
  ),
};

const textTypes = /^(text\/|application\/(json|xml|x-yaml|yaml|toml|javascript|x-sh|sql|x-ndjson)\b)/;

/**
 * How an attachment can be shown in the preview dialog, judged by its type and, since Trello and some browsers store
 * files as application/octet-stream, by its file extension. Undefined when the browser cannot show it.
 */
export function previewKind(name: string, mimeType: string): PreviewKind | undefined {
  const type = mimeType.toLowerCase();
  const extension = name.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? "";
  if (type === "text/markdown" || type === "text/x-markdown" || byExtension[extension] === "markdown")
    return "markdown";
  if (type === "application/pdf") return "pdf";
  if (/^image\/(png|jpe?g|gif|webp|avif|bmp|svg\+xml|x-icon|vnd\.microsoft\.icon)$/.test(type)) return "image";
  if (/^video\/(mp4|webm|ogg|quicktime)$/.test(type)) return "video";
  if (/^audio\//.test(type)) return "audio";
  if (byExtension[extension] === "model" || byExtension[extension] === "office") return byExtension[extension];
  if (textTypes.test(type)) return "text";
  return byExtension[extension];
}

const imageTypes: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  bmp: "image/bmp",
  ico: "image/x-icon",
  svg: "image/svg+xml",
};

/** The MIME type the browser needs to render a preview, for blobs stored without one or as application/octet-stream. */
export function previewMimeType(kind: PreviewKind, name: string, mimeType: string): string {
  if (kind === "pdf") return "application/pdf";
  if (kind === "image" && !/^image\//i.test(mimeType))
    return imageTypes[name.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? ""] ?? "image/png";
  if (kind === "image" && /\.svg$/i.test(name)) return "image/svg+xml";
  return mimeType || "application/octet-stream";
}

/** An image kept on this device, known by its type or, for files imported without one, by its extension. */
export function isImageAttachment(attachment: { status: string; name: string; mimeType: string }): boolean {
  return attachment.status === "local" && previewKind(attachment.name, attachment.mimeType) === "image";
}
