import * as fs from 'node:fs';

const dir = '/input';
const f = fs.readdirSync(dir)[0];
const b = fs.readFileSync(dir + '/' + f);
const parts: string[] = [];
let i = 0;
while (i < b.length) {
  const v = b[i];
  let j = i + 1;
  while (j < b.length && b[j] === v) j++;
  parts.push((j - i) + ' ' + v);
  i = j;
}
const out = parts.length ? parts.join('\n') + '\n' : '';
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + f.slice(0, -3) + '.out', out);
