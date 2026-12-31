'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load the two pure, exported scripts from the standalone application, without
// executing the DOM-dependent UI or requiring a network connection.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
function loadExport(name) {
  const script = scripts.find(source => source.includes('const ' + name + ' ='));
  assert.ok(script, 'Missing ' + name + ' script');
  const context = { module: { exports: {} } };
  vm.runInNewContext(script, context, { timeout: 1000 });
  return context.module.exports;
}
const data = loadExport('SF_DATA');
const logic = loadExport('SF_LOGIC');

const club = { id: 'c', name: 'Test Club', region: 'r', partners: [], facts: [] };
const brand = {
  id: 'b', name: 'Test Brand', sector: 'food', regions: ['r'],
  engagementRegions: [], historicalRegions: [], sport: true, facts: []
};
const fixture = { goals: { sales: { name: 'Sales', sectors: ['food'] } }, checked: 'test' };

test('sample catalog has valid references and unique ids', () => {
  for (const entries of [data.clubs, data.brands]) {
    assert.ok(entries.length > 0);
    assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
    for (const entry of entries) {
      assert.ok(entry.name);
      for (const fact of entry.facts) assert.match(fact.url, /^https?:\/\//);
    }
  }
  for (const item of data.clubs) assert.ok(data.regions[item.region]);
  for (const item of data.brands) assert.ok(data.sectors[item.sector]);
});

test('geography distinguishes confirmed, engagement, historical and unknown evidence', () => {
  const sample = { regions: ['a'], engagementRegions: ['b'], historicalRegions: ['c'] };
  assert.equal(logic.regionStatus(sample, 'a'), 'confirmed');
  assert.equal(logic.regionStatus(sample, 'b'), 'engagement');
  assert.equal(logic.regionStatus(sample, 'c'), 'historical');
  assert.equal(logic.regionStatus(sample, 'd'), 'unknown');
});

test('objective-compatible candidate with evidence and no conflict is potential', () => {
  assert.equal(logic.evaluate(club, brand, 'sales', fixture).status, 'potential');
});

test('known active or announced relationship is existing', () => {
  const known = { ...club, partners: [{ brandId: 'b', sector: 'food', state: 'announced_future' }] };
  assert.equal(logic.evaluate(known, brand, 'sales', fixture).status, 'existing');
});

test('historical relationship alone does not become an active one', () => {
  const historical = { ...club, partners: [{ brandId: 'b', sector: 'food', state: 'historical' }] };
  assert.equal(logic.evaluate(historical, brand, 'sales', fixture).status, 'potential');
});

test('same-sector active partner or incomplete geography triggers review', () => {
  const conflict = { ...club, partners: [{ brandId: 'other', sector: 'food', state: 'listed', name: 'Other' }] };
  assert.equal(logic.evaluate(conflict, brand, 'sales', fixture).status, 'review');
  assert.equal(logic.evaluate(club, { ...brand, regions: [] }, 'sales', fixture).status, 'review');
});

test('objective mismatch is notfit', () => {
  assert.equal(logic.evaluate(club, { ...brand, sector: 'transport' }, 'sales', fixture).status, 'notfit');
});

test('club and brand searches respect filters and uncertain geography setting', () => {
  const target = { ...brand, id: 'target' };
  const unknown = { ...brand, id: 'unknown', regions: [] };
  const d = { ...fixture, clubs: [club], brands: [unknown, target] };
  const clubQuery = { mode: 'club', entity: 'c', goal: 'sales', sector: 'food', includeUnknown: false };
  assert.equal(logic.search(d, clubQuery).length, 1);
  assert.equal(logic.search(d, clubQuery)[0].brand.id, 'target');
  assert.equal(logic.search(d, { ...clubQuery, includeUnknown: true })[0].status, 'potential');
  assert.equal(logic.search(d, { mode: 'brand', entity: 'target', goal: 'sales', region: 'r', includeUnknown: false }).length, 1);
  assert.equal(logic.search(d, { mode: 'club', entity: 'missing', goal: 'sales' }).length, 0);
});

test('brief preserves inputs and source-linked facts separately', () => {
  const sourced = { ...club, facts: [{ text: 'Example fact', url: 'https://example.com' }] };
  const pair = logic.evaluate(sourced, brand, 'sales', fixture);
  const brief = logic.brief(pair, fixture, ['Idea'], ['KPI'], 'Note');
  assert.equal(brief.title, 'Test Club × Test Brand');
  assert.equal(brief.objective, 'Sales');
  assert.equal(brief.ideas[0], 'Idea');
  assert.equal(brief.kpis[0], 'KPI');
  assert.equal(brief.note, 'Note');
  assert.equal(brief.facts[0].url, 'https://example.com');
  assert.ok(brief.questions.length >= 4);
});
