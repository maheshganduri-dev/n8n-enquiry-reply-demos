// The "Prepare reply" step must always give a usable reply, whatever the AI returns. Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('catering: a date and a guest number make an enquiry hot', () => {
  const wf = JSON.parse(readFileSync(new URL('../workflow/catering.json', import.meta.url), 'utf8'));
  const code = wf.nodes.find((n) => n.name === 'Prepare reply').parameters.jsCode;
  const score = (details, ai) => new Function('$', '$json', code)(() => ({ first: () => ({ json: { name: 'A', sign_off: 'T', details } }) }),
    { candidates: [{ content: { parts: [{ text: JSON.stringify({ paragraphs: ['x'], score: ai }) }] } }] })[0].json.score;
  assert.equal(score('Wedding | 14 March 2027 | 85', 'warm'), 'hot');
  assert.equal(score('Wedding | not sure yet | 85', 'warm'), 'warm');
  assert.equal(score('Work event', 'warm'), 'warm');
  assert.equal(score('Wedding | 14 March 2027 | 85', 'cold'), 'cold');
});
for (const demo of ['gym', 'property', 'catering']) {
  const wf = JSON.parse(readFileSync(new URL(`../workflow/${demo}.json`, import.meta.url), 'utf8'));
  const code = wf.nodes.find((n) => n.name === 'Prepare reply').parameters.jsCode;
  const run = (json) => new Function('$', '$json', code)(() => ({ first: () => ({ json: { name: 'Ana Lee', sign_off: 'TEAM' } }) }), json)[0].json;
  const ai = (o) => ({ candidates: [{ content: { parts: [{ text: typeof o === 'string' ? o : JSON.stringify(o) }] } }] });
  test(`${demo}: AI down, bad JSON or empty reply gives the standard reply and a flag`, () => {
    for (const bad of [{ error: { message: '503' } }, ai('not json'), ai({ paragraphs: [] }), ai('{"paragraphs":"x"}')]) {
      const r = run(bad);
      assert.match(r.reply_body, /^Hi Ana,\n\nThanks for getting in touch.*\n\nTEAM$/s);
      assert.match(r.needs_person, /AI was unavailable/);
    }
  });
  test(`${demo}: a good reply keeps its paragraphs`, () => {
    const r = run(ai({ subject: 'S', paragraphs: ['One.', ' Two? '], score: 'hot', type: 'landlord', summary: 'x', needs_person: '' }));
    assert.equal(r.reply_body, 'Hi Ana,\n\nOne.\n\nTwo?\n\nTEAM');
    assert.equal(r.needs_person, '');
    assert.equal(r.route, demo === 'property' ? 'New landlord team' : '');
  });
}
