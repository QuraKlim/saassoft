export function parseTags(tags: string): { text: string }[] {
    return tags
        .split(';')
        .map((tag) => tag.trim())
        .filter(Boolean)
        .map((tag) => ({ text: tag }))
}
