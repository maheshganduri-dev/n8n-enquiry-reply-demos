// Sends the sample enquiries. Run: node tests/send.mjs you@example.com
import cases from './cases.json' with { type: 'json' };
const to = process.argv[2];
if (!to?.includes('@')) throw new Error('Give your own email address: node tests/send.mjs you@example.com');
const base = process.env.BASE_URL || 'http://localhost:5678';
// All at once on purpose: this also checks that rows don't overwrite each other.
const all = Object.entries(cases).filter(([path]) => !process.env.ONLY || path === process.env.ONLY).flatMap(([path, list]) => list.map((c) => ({ path, ...c })));
await Promise.all(all.map(async ({ path, tag, ...lead }) => {
  // name+tag@ keeps the 10-minute repeat check from treating these as one person
  const email = to.replace('@', `+${tag}${process.env.RUN ?? ''}@`);
  const res = await fetch(`${base}/webhook/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...lead, email }) });
  console.log(tag, res.status);
}));
