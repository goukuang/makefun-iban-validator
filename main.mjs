import fs from 'node:fs';
const data = fs.readFileSync(0, 'utf8');
const lines = data.split('\n');
let out = '';
for (let i = 0; i < lines.length; i++) {
  let s = lines[i].replace(/ /g, '').toUpperCase();
  if (s.length === 0 && i === lines.length - 1) continue;
  const cc = (s.length >= 2 && s.charCodeAt(0) >= 65 && s.charCodeAt(0) <= 90 && s.charCodeAt(1) >= 65 && s.charCodeAt(1) <= 90) ? s.slice(0,2) : 'XX';
  let valid = false;
  if (cc !== 'XX' && s.length >= 15 && s.length <= 34 && /^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) {
    let rem = 0;
    const t = s.slice(4) + s.slice(0,4);
    for (let j = 0; j < t.length; j++) {
      const c = t.charCodeAt(j);
      if (c >= 65) { const v = c - 55; rem = (rem * 10 + ((v / 10) | 0)) % 97; rem = (rem * 10 + (v % 10)) % 97; }
      else rem = (rem * 10 + (c - 48)) % 97;
    }
    valid = rem === 1;
  }
  out += cc + (valid ? ' VALID\n' : ' INVALID\n');
}
process.stdout.write(out);
