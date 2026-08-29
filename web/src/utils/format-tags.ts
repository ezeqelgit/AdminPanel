export function formatTagsForInput(tags: string[]) {
  return tags
    .map((tag) => (tag.startsWith('#') ? tag : `#${tag}`))
    .join(' ')
}