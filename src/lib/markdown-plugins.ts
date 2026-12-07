import { CAT_FACE, spriteSvg } from './sprites';

// Two small additions to how posts are turned into HTML, registered in astro.config.mjs.

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};
type Context = { replaceNode(node: Node, replacement: Node): void };

const element = (tagName: string, properties: Record<string, unknown>, children: Node[]): Node => ({
  type: 'element',
  tagName,
  properties,
  children,
});
const text = (value: string): Node => ({ type: 'text', value });

const LABELS: Record<string, string> = { note: 'Note', tip: 'Tip', warning: 'Warning', cat: 'Cat tip' };
const MARKER = /^\s*\[!(NOTE|TIP|WARNING|CAT)\][ \t]*(?:\r?\n|$)/i;

// A quote that starts with [!NOTE], [!TIP], [!WARNING] or [!CAT] becomes a callout box,
// using the same syntax as GitHub:
//
//   > [!WARNING]
//   > This wipes the drive.
//
// [!CAT] is the same box with the site's cat next to the label.
export const callouts = {
  name: 'callouts',
  element: {
    filter: ['blockquote'],
    visit(node: Node, ctx: Context) {
      const children = node.children ?? [];
      const index = children.findIndex((c) => c.type === 'element');
      const first = children[index];
      const lead = first?.tagName === 'p' ? first.children?.[0] : undefined;
      const match = lead?.type === 'text' ? lead.value?.match(MARKER) : null;
      if (!first || !lead || !match) return;

      const kind = match[1].toLowerCase();
      const rest = (lead.value ?? '').slice(match[0].length);
      const paragraph = [...(rest ? [text(rest)] : []), ...(first.children ?? []).slice(1)];
      // Drop a line break or blank text left behind by the marker line.
      while (paragraph.length && (paragraph[0].tagName === 'br' || (paragraph[0].type === 'text' && !paragraph[0].value?.trim()))) {
        paragraph.shift();
      }

      const label: Node[] = kind === 'cat' ? [{ type: 'raw', value: spriteSvg(CAT_FACE, 16) }, text(' ')] : [];
      label.push(text(LABELS[kind]));

      ctx.replaceNode(
        node,
        element('div', { className: ['callout', `callout-${kind}`], role: 'note' }, [
          element('p', { className: ['callout-label'] }, label),
          ...children.slice(0, index),
          ...(paragraph.length ? [{ ...first, children: paragraph }] : []),
          ...children.slice(index + 1),
        ]),
      );
    },
  },
};

// Puts a slim bar above each highlighted code block, with the language and a Copy button.
// This one is a Shiki transformer (in shikiConfig), not a Markdown plugin, because the
// highlighter swaps in its own <pre> after the Markdown plugins have looked at the page.
// The button stays hidden until the page's script switches it on.
export const codeBlockBar = {
  name: 'code-block-bar',
  root(root: Node) {
    const pre = root.children?.find((c) => c.tagName === 'pre');
    if (!pre) return;
    const lang = String(pre.properties?.dataLanguage ?? '');
    const shown = lang && !['plaintext', 'plain', 'text', 'txt'].includes(lang) ? [text(lang)] : [];
    root.children = [
      element('div', { className: ['code-block'] }, [
        element('div', { className: ['code-head'] }, [
          element('span', { className: ['code-lang'] }, shown),
          element('button', { type: 'button', className: ['copy-button'], hidden: true }, [text('Copy')]),
        ]),
        pre,
      ]),
    ];
  },
};
