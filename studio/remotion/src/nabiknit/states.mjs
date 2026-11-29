// node src/nabiknit/states.mjs <outDir> [k1,k2,...] : transparent PNG per name state (0..98 = name k lit, 99 = closing salawat)
import path from 'node:path'; import fs from 'node:fs'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, openBrowser} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const pub = path.join(repo, 'studio/.local/jobs/deen-DgRS5x4u_pi/knit/public'), out = process.argv[2]; fs.mkdirSync(out, {recursive: true});
const ks = process.argv[3] ? process.argv[3].split(',').map(Number) : Array.from({length: 100}, (_, i) => i);
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: pub});
const browser = await openBrowser('chrome');
for (const k of ks) {
  const composition = await selectComposition({serveUrl, id: 'NABI-STATE', inputProps: {k}, puppeteerInstance: browser});
  await renderStill({serveUrl, composition, inputProps: {k}, output: path.join(out, `s${String(k).padStart(3, '0')}.png`), imageFormat: 'png', puppeteerInstance: browser});
  process.stdout.write(`${k} `);
}
await browser.close({silent: true}); console.log('done');
