/** A piece of a line: plain, bold, code, or a link to another website or to a page of this one. */
export interface Inline {
  text: string;
  kind: 'text' | 'bold' | 'code' | 'link' | 'page';
  to?: string;
}

export type Block =
  | { kind: 'heading'; id: string; text: string }
  | { kind: 'paragraph'; parts: Inline[] }
  | { kind: 'list'; items: Inline[][] }
  | { kind: 'code'; text: string }
  | { kind: 'table'; head: Inline[][]; rows: Inline[][][] };

/**
 * Reads the small part of Markdown that the articles use: paragraphs, ## headings, lists with "- ",
 * tables, ``` code, **bold**, `code` and [links](/contact). Anything else is shown as it is written.
 */
export function readMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.replace(/\r/g, '').split('\n');
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    /** The lines from here on that belong together. */
    const take = (belongs: (line: string) => boolean): string[] => {
      const start = i;
      while (i < lines.length && belongs(lines[i])) i++;
      return lines.slice(start, i);
    };
    if (!line.trim()) {
      i++;
    } else if (line.startsWith('```')) {
      i++;
      blocks.push({ kind: 'code', text: take((l) => !l.startsWith('```')).join('\n') });
      i++;
    } else if (line.startsWith('## ')) {
      const text = line.slice(3);
      blocks.push({ kind: 'heading', id: text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), text });
      i++;
    } else if (line.startsWith('- ')) {
      blocks.push({ kind: 'list', items: take((l) => l.startsWith('- ')).map((l) => readInline(l.slice(2))) });
    } else if (line.startsWith('|')) {
      const [head, , ...rows] = take((l) => l.startsWith('|')).map((l) => l.slice(1, -1).split('|').map((cell) => readInline(cell.trim())));
      blocks.push({ kind: 'table', head, rows });
    } else {
      blocks.push({ kind: 'paragraph', parts: readInline(take((l) => !!l.trim() && !/^(## |- |\||```)/.test(l)).join(' ')) });
    }
  }
  return blocks;
}

function readInline(text: string): Inline[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part): Inline => {
      if (part.startsWith('**')) return { kind: 'bold', text: part.slice(2, -2) };
      if (part.startsWith('`')) return { kind: 'code', text: part.slice(1, -1) };
      const link = part.match(/^\[(.+)\]\((.+)\)$/);
      if (link) return { kind: link[2].startsWith('/') ? 'page' : 'link', text: link[1], to: link[2] };
      return { kind: 'text', text: part };
    });
}
