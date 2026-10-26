/* Off-site links open in a new tab; in-page anchors and mailto: stay as-is. */
export function externalProps(href: string) {
  return /^https?:\/\//.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}
