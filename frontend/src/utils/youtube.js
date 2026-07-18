export function isYouTubeUrl(url) {
  if (!url) return false
  return url.includes("youtube.com") || url.includes("youtu.be")
}

export function getYouTubeVideoId(url) {
  if (!url) return null
  if (url.includes("youtu.be/")) {
    return url.split("youtu.be/")[1].split("?")[0]
  }
  try {
    return new URL(url).searchParams.get("v")
  } catch {
    return null
  }
}

export function getYouTubeEmbedUrl(url) {
  const videoId = getYouTubeVideoId(url)
  return videoId ? `https://www.youtube.com/embed/${videoId}` : null
}
