import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const project = new URL('../', import.meta.url);
const text = value => value.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&#39;', "'").trim();

export function readCatalog() {
  const html = readFileSync(new URL('index.html', project), 'utf8');
  const files = readdirSync(new URL('controls/', project)).filter(name => name.endsWith('.mjs'));
  const cards = [...html.matchAll(/<article>([\s\S]*?)<\/article>/g)];
  const entries = cards.map(([, card], index) => {
    const slug = card.match(/<vesper-([a-z0-9-]+)[\s>]/)?.[1];
    const title = card.match(/<h3>([\s\S]*?)<\/h3>/)?.[1];
    const category = card.match(/<span>([\s\S]*?)<\/span>/)?.[1];
    const description = card.match(/<p>([\s\S]*?)<\/p>/)?.[1];
    if (!slug || !title || !category || !description || !files.includes(slug + '.mjs')) {
      throw new Error('Incomplete catalog card ' + (index + 1));
    }
    const source = readFileSync(new URL('controls/' + slug + '.mjs', project), 'utf8');
    const events = [...new Set([...source.matchAll(/new CustomEvent\(['"]([^'"]+)['"]/g)].map(match => match[1]))];
    return { number: index + 1, slug, title: text(title), category: text(category),
      description: text(description), module: 'controls/' + slug + '.mjs', events };
  });
  if (entries.length !== files.length || new Set(entries.map(e => e.slug)).size !== files.length) {
    throw new Error('Gallery/module inventory mismatch');
  }
  return entries;
}

export function renderCatalog(entries) {
  const esc = value => value.replaceAll('|', '\\|');
  return ['# Control catalog', '',
    'Generated from the gallery and each standalone module. Event names are literal names declared by the module; inspect its source for the exact payload. The gallery count is implementation inventory, not proof of package publication.',
    '', entries.length + ' independent controls.', '',
    '| # | Control | Category | Purpose | Custom events |', '| --- | --- | --- | --- | --- |',
    ...entries.map(e => '| ' + e.number + ' | [' + esc(e.title) + '](../' + e.module + ') | ' +
      esc(e.category) + ' | ' + esc(e.description) + ' | ' +
      (e.events.length ? e.events.map(n => '\`' + esc(n) + '\`').join(', ') : 'No custom event declared') + ' |'),
    ''].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const entries = readCatalog();
  process.stdout.write(process.argv.includes('--json') ? JSON.stringify(entries, null, 2) + '\n' : renderCatalog(entries));
}
