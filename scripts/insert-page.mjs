export function insertPage(template, html, head) {
  return template.replace(/<!--(app-html|head-tags)-->/g, (_, slot) =>
    slot === 'app-html' ? html : head || '')
}
