/**
 * Minimal builders for Lexical editor state, used by the seed script.
 */

export type LexicalNode = { [k: string]: unknown; type: string; version: number }

const base = { version: 1, format: '' as const, indent: 0, direction: 'ltr' as const }

function textNode(text: string) {
  return { type: 'text', text, version: 1, format: 0, style: '', mode: 'normal', detail: 0 }
}

export function paragraph(text: string) {
  return { type: 'paragraph', ...base, textFormat: 0, textStyle: '', children: [textNode(text)] }
}

export function heading(text: string, tag: 'h2' | 'h3' | 'h4' = 'h2') {
  return { type: 'heading', tag, ...base, children: [textNode(text)] }
}

export function bulletList(items: string[]) {
  return {
    type: 'list',
    listType: 'bullet',
    tag: 'ul',
    start: 1,
    ...base,
    children: items.map((item, index) => ({
      type: 'listitem',
      value: index + 1,
      ...base,
      children: [textNode(item)],
    })),
  }
}

export function richTextRoot(children: LexicalNode[]) {
  return {
    root: {
      type: 'root',
      ...base,
      children,
    },
  }
}

/**
 * Parse the text extracted from the live WordPress pages
 * (lines marked with @@H2@@ / @@H4@@ / @@LI@@) into a Lexical state.
 */
export function parseMarkedText(raw: string) {
  const children: LexicalNode[] = []
  let pendingList: string[] = []
  let expectingItem = false

  const flushList = () => {
    if (pendingList.length) {
      children.push(bulletList(pendingList))
      pendingList = []
    }
    expectingItem = false
  }

  for (const line of raw.split('\n')) {
    const trimmed = line.replace(/\t+/g, ' ').trim()
    if (!trimmed) continue

    const headingMatch = trimmed.match(/^@@H([1-6])@@\s*(.*)$/)
    const listMatch = trimmed.match(/^@@LI@@\s*(.*)$/)

    if (headingMatch) {
      flushList()
      const text = headingMatch[2].trim()
      if (text) children.push(heading(text, headingMatch[1] === '2' ? 'h2' : 'h3'))
    } else if (listMatch) {
      const text = listMatch[1].trim()
      if (text) pendingList.push(text)
      else expectingItem = true
    } else if (expectingItem) {
      // The @@LI@@ marker was on its own line; this line is the item text
      pendingList.push(trimmed)
      expectingItem = false
    } else {
      flushList()
      children.push(paragraph(trimmed))
    }
  }
  flushList()
  return richTextRoot(children)
}
