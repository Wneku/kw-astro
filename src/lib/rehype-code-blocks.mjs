/**
 * Bloki kodu w treści (```json … ```) → ramka z belką: nazwa języka + przycisk „Kopiuj”.
 *
 *   <div class="code-block" data-lang="json">
 *     <div class="code-block__bar"><span>JSON</span><button class="code-block__copy" hidden>Kopiuj</button></div>
 *     <pre …>…</pre>
 *   </div>
 *
 * Przycisk jest ukryty, dopóki nie włączy go skrypt (BaseLayout.astro) – bez JS nie ma martwego przycisku.
 * Kolorowanie składni robi Shiki (astro.config.mjs → shikiConfig).
 */
export const CODE_LANGS = {
  plaintext: 'Kod',
  text: 'Kod',
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  json: 'JSON',
  php: 'PHP',
  python: 'Python',
  py: 'Python',
  bash: 'Terminal',
  sh: 'Terminal',
  shell: 'Terminal',
  apache: '.htaccess',
  xml: 'XML',
  yaml: 'YAML',
  yml: 'YAML',
  sql: 'SQL',
  md: 'Markdown',
  markdown: 'Markdown',
};

const langOf = (pre) => {
  if (pre.properties?.dataLanguage) return String(pre.properties.dataLanguage);
  const code = pre.children?.find((c) => c.type === 'element' && c.tagName === 'code');
  const cls = [].concat(code?.properties?.className ?? []).find((c) => String(c).startsWith('language-'));
  return cls ? String(cls).slice('language-'.length) : 'plaintext';
};

export default function rehypeCodeBlocks() {
  return (tree) => {
    const visit = (node) => {
      if (!Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'pre') {
          const lang = langOf(child);
          const label = CODE_LANGS[lang] ?? lang.toUpperCase();
          return {
            type: 'element',
            tagName: 'div',
            properties: { className: ['code-block'], dataLang: lang },
            children: [
              {
                type: 'element',
                tagName: 'div',
                properties: { className: ['code-block__bar'] },
                children: [
                  { type: 'element', tagName: 'span', properties: { className: ['code-block__lang'] }, children: [{ type: 'text', value: label }] },
                  {
                    type: 'element',
                    tagName: 'button',
                    properties: { type: 'button', className: ['code-block__copy'], hidden: true, ariaLabel: `Kopiuj kod (${label})` },
                    children: [{ type: 'text', value: 'Kopiuj' }],
                  },
                ],
              },
              child,
            ],
          };
        }
        visit(child);
        return child;
      });
    };
    visit(tree);
  };
}
