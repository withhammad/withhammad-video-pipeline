// node src/rijalknit/layers.mjs <outDir> : one transparent PNG per overlay layer
import path from 'node:path'; import fs from 'node:fs'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const pub = path.join(repo, 'studio/.local/jobs/deen-DgSMRZ-o0vi/knit/public'), out = process.argv[2]; fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: pub});
for (const k of ['m', 'f', 'a', 'r', 'c']) {
  const composition = await selectComposition({serveUrl, id: 'RIJAL-KNIT', inputProps: {only: k, at: 5}});
  await renderStill({serveUrl, composition, inputProps: {only: k, at: 5}, output: path.join(out, `${k}.png`), imageFormat: 'png', frame: 0});
  console.log('layer', k);
}
