const TITLE_SEPARATOR = " - "

// Sous-titre : partie de `title` ("Nom - sous-titre") après le premier " - "
export function getSubtitle(title: string): string {
  const index = title.indexOf(TITLE_SEPARATOR)
  return index === -1 ? title : title.slice(index + TITLE_SEPARATOR.length)
}
