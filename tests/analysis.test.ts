import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractModelJson, parseFeedback, validateAnalysis, makeReport } from '../src/analysis';
import { sampleAnalysis, sampleFeedback } from '../src/data';
test('handles Cloudflare structured JSON responses as well as fenced text', () => {
  assert.deepEqual(extractModelJson({ response: sampleAnalysis }), sampleAnalysis);
  assert.deepEqual(extractModelJson({ response: '```json\n' + JSON.stringify(sampleAnalysis) + '\n```' }), sampleAnalysis);
  assert.throws(() => extractModelJson({ response: 5 }));
});

test('splits pasted feedback without treating empty lines as notes', () => {
  assert.deepEqual(parseFeedback(' First note \n\n Second note\r\n').map(f => [f.id, f.text]), [['F01', 'First note'], ['F02', 'Second note']]);
});
test('rejects hallucinated source IDs rather than displaying unsupported evidence', () => {
  assert.throws(() => validateAnalysis({ ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], evidence: ['F99'] }] }, sampleFeedback), /source references/);
});
test('rejects incomplete and malformed AI output', () => {
  for (const raw of [null, {}, { summary: 'summary', themes: [] }, { ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], evidence: [] }] }, { ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], category: 'Uncertain' }] }]) assert.throws(() => validateAnalysis(raw, sampleFeedback));
});
test('rejects an array category instead of allowing a later UI crash', () => {
  assert.throws(() => validateAnalysis({ ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], category: ['Friction'] }] }, sampleFeedback));
});
test('different suggestions at the same position have different stable identities', () => {
  const first = validateAnalysis(sampleAnalysis, sampleFeedback);
  const second = validateAnalysis({ ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], action: 'Try a different onboarding experiment' }] }, sampleFeedback);
  assert.notEqual(first.themes[0].id, second.themes[0].id);
  assert.equal(first.themes[0].id, validateAnalysis(sampleAnalysis, sampleFeedback).themes[0].id);
});
test('deduplicates valid references and exports the original evidence with an honest sample label', () => {
  const result = validateAnalysis({ ...sampleAnalysis, themes: [{ ...sampleAnalysis.themes[0], evidence: ['F01', 'F01'] }] }, sampleFeedback);
  assert.deepEqual(result.themes[0].evidence, ['F01']);
  const report = makeReport(sampleAnalysis, sampleFeedback);
  assert.match(report, /All sample feedback is fictional/);
  assert.ok(report.includes(`[F01] ${sampleFeedback[0].text}`));
});
