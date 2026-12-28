// Materialize installable package source directories; no registry or network access.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const scope = '@brajesh31-dev';
const umbrella = scope + '/vesper-current-controls';
const target = 233;
const repo = 'https://github.com/brajesh31-dev/vesper-current-controls';
const live = 'https://brajesh31-dev.github.io/vesper-current-controls/';
const version = '0.1.0';

function manifest(name, exports, files, description) {
  return { name, version, description, type: 'module', license: 'MIT',
    repository: { type: 'git', url: 'git+' + repo + '.git' },
    homepage: live, bugs: { url: repo + '/issues' }, sideEffects: true,
    keywords: ['web-components', 'ui-controls', 'animation', 'zero-dependencies'],
    exports, files };
}

export async function preparePackages(output, { release = false, sourceRoot = root } = {}) {
  const modules = (await readdir(join(sourceRoot, 'controls'))).filter(n => n.endsWith('.mjs')).sort();
  if (!modules.length || modules.some(n => !/^[a-z0-9]+(?:-[a-z0-9]+)*\.mjs$/.test(n))) throw Error('Invalid module catalog');
  if (release && modules.length !== target) throw Error('Release source requires all ' + target + ' controls; found ' + modules.length);
  const dest = resolve(output);
  // Exclusive creation prevents overwriting an existing package workspace.
  await mkdir(dest);
  const license = await readFile(join(sourceRoot, 'LICENSE'));
  const notice = await readFile(join(sourceRoot, 'NOTICE.md'));
  const write = async (path, data) => {
    const targetPath = join(dest, path);
    await mkdir(dirname(targetPath), { recursive: true });
    await writeFile(targetPath, data, { flag: 'wx' });
  };
  const putManifest = (folder, obj) => write(folder + '/package.json', JSON.stringify(obj, null, 2) + '\n');
  const shared = folder => Promise.all([write(folder + '/LICENSE', license), write(folder + '/NOTICE.md', notice)]);
  const list = [];
  for (const filename of modules) {
    const slug = filename.slice(0, -4);
    const tag = 'vesper-' + slug;
    const name = scope + '/' + tag;
    const source = await readFile(join(sourceRoot, 'controls', filename));
    const folder = 'individual/' + tag;
    if (!source.toString('utf8').includes("customElements.define('" + tag + "'")) throw Error('Missing registration: ' + tag);
    await putManifest(folder, manifest(name, { '.': './index.mjs' }, ['index.mjs', 'README.md', 'LICENSE', 'NOTICE.md'], 'Independent Vesper Current control: ' + slug));
    await shared(folder);
    await write(folder + '/index.mjs', source);
    await write(folder + '/README.md', '# ' + tag + '\n\nStandalone browser ES module. No runtime dependencies.\n\n' +
      'After publication: `npm install ' + name + '`\n\n' +
      '```js\nimport "' + name + '";\n```\n\n```html\n<' + tag + '></' + tag + '>\n```\n\n' +
      '[Interaction demo](' + live + '#control-' + slug + ')\n');
    await write('umbrella/controls/' + filename, source);
    list.push({ slug, tag, package: name, subpath: './' + slug });
  }
  const exports = { '.': './index.mjs', ...Object.fromEntries(list.map(x => [x.subpath, './controls/' + x.slug + '.mjs'])) };
  await putManifest('umbrella', manifest(umbrella, exports, ['index.mjs', 'controls', 'README.md', 'LICENSE', 'NOTICE.md'], 'Independent Vesper Current workshop controls'));
  await shared('umbrella');
  await write('umbrella/index.mjs', 'export const controls = Object.freeze(' + JSON.stringify(list.map(x=>x.slug)) + ');\n');
  await write('umbrella/README.md', '# Vesper Current Controls\n\nAfter publication: `npm install ' + umbrella + '`.\n\nImport only the browser control you need (no runtime dependencies):\n\n```js\nimport "' + umbrella + '/' + list[0].slug + '";\n```\n\n[Gallery](' + live + ')\n');
  await write('catalog.json', JSON.stringify({ releaseCandidate: release, target, version, controls: list, umbrella }, null, 2) + '\n');
  return { components: list.length, packageDirectories: list.length + 1, releaseCandidate: release };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [out, flag, ...extra] = process.argv.slice(2);
  if (!out || (flag && flag !== '--release') || extra.length) {
    console.error('Usage: node scripts/prepare-packages.mjs NEW_OUTPUT_DIRECTORY [--release]');
    process.exitCode = 1;
  } else {
    try { console.log(await preparePackages(out, { release: flag === '--release' })); }
    catch (error) { console.error(error.message); process.exitCode = 1; }
  }
}
