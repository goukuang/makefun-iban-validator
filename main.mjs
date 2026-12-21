import fs from 'node:fs';
let buf;
try {
  const inDir = process.env.MAKEFUN_INPUT_DIR || '/input'; const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output'; const files = fs.readdirSync(inDir).filter(f => f.endsWith('.in'));
  if (files.length) {
    buf = fs.readFileSync(inDir + '/' + files[0]);
    const out = solve(buf);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outDir + '/' + files[0].replace(/\.in$/, '.out'), out, { mode: 0o644 });
    process.exit(0);
  }
} catch {}
buf = fs.readFileSync(0);
process.stdout.write(solve(buf));

function solve(buf) {
  const parts = [];
  let start = 0;
  const n = buf.length;
  for (let i = 0; i <= n; i++) {
    if (i === n) { if (start < n) parts.push(answer(buf, start, n)); break; }
    if (buf[i] === 10) { parts.push(answer(buf, start, i)); start = i + 1; }
  }
  return parts.join('');
}
function answer(buf, a, b) {
  // collect non-space bytes, uppercasing a-z; track first two
  let len = 0, c0 = -1, c1 = -1;
  // first pass: length and leading chars and pattern validity
  let patternOk = true;
  const chars = [];
  for (let i = a; i < b; i++) {
    let c = buf[i];
    if (c === 32) continue;
    if (c >= 97 && c <= 122) c -= 32;
    chars.push(c);
    len++;
  }
  if (len >= 2) { c0 = chars[0]; c1 = chars[1]; }
  const isLetter = c => c >= 65 && c <= 90;
  if (!isLetter(c0) || !isLetter(c1)) return 'XX INVALID\n';
  const cc = String.fromCharCode(c0, c1);
  if (len < 15 || len > 34) return cc + ' INVALID\n';
  if (!(chars[2] >= 48 && chars[2] <= 57 && chars[3] >= 48 && chars[3] <= 57)) return cc + ' INVALID\n';
  for (let i = 4; i < len; i++) {
    const c = chars[i];
    if (!((c >= 48 && c <= 57) || isLetter(c))) return cc + ' INVALID\n';
  }
  let rem = 0;
  for (let k = 0; k < len; k++) {
    const c = chars[(k + 4) % len];
    if (c >= 65) { const v = c - 55; rem = (rem * 100 + v) % 97; }
    else rem = (rem * 10 + (c - 48)) % 97;
  }
  return cc + (rem === 1 ? ' VALID\n' : ' INVALID\n');
}
