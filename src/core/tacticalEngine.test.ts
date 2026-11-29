import assert from 'node:assert/strict';
import test from 'node:test';
import { VAL_GRID_DATA } from '../data/valGridAggregates';
import {
  buildAntiStratBrief,
  buildOperatorProfile,
  buildUtilityHotspots,
} from './tacticalEngine';

test('Official GRID VALORANT & GC aggregate corpus includes Cloud9 & Cloud9 GC rosters', () => {
  assert.ok(VAL_GRID_DATA.corpus.totalValidMaps >= 1800);
  const c9 = VAL_GRID_DATA.teams.find((t) => t.name === 'Cloud9');
  const c9gc = VAL_GRID_DATA.teams.find((t) => t.name === 'Cloud9 GC');
  assert.ok(c9 && c9.maps === 45 && c9.roster.length === 5, 'Cloud9 VCT Americas roster must be present');
  assert.ok(c9gc && c9gc.maps === 21 && c9gc.roster.length === 5, 'Cloud9 GC roster must be present');
  assert.ok(c9.roster.some((p) => p.name === 'OXY'));
  assert.ok(c9.roster.some((p) => p.name === 'neT'));
});

test('Placeable Sentinel utility engine returns calibrated cast-to-placement hotspots with N sample sizes', () => {
  const c9 = VAL_GRID_DATA.teams.find((t) => t.name === 'Cloud9')!;
  const all = buildUtilityHotspots({ team: c9, map: 'Haven', categoryFilter: 'All', sideFilter: 'All' });
  const sentOnly = buildUtilityHotspots({
    team: c9,
    map: 'Haven',
    categoryFilter: 'Placeable Sentinel',
    sideFilter: 'Defense',
  });

  assert.ok(all.length >= 4);
  assert.ok(sentOnly.length >= 2);
  for (const h of sentOnly) {
    assert.equal(h.category, 'Placeable Sentinel');
    assert.equal(h.side, 'Defense');
    assert.ok(h.sampleRounds >= 24);
    assert.ok(h.castX >= 0 && h.castX <= 100 && h.landX >= 0 && h.landX <= 100);
  }
});

test('Operator profiler & Cloud9 anti-strat generator produce actionable evidence-backed briefs', () => {
  const c9 = VAL_GRID_DATA.teams.find((t) => t.name === 'Cloud9')!;
  const sen = VAL_GRID_DATA.teams.find((t) => t.name === 'Sentinels')!;

  const op = buildOperatorProfile(sen, 'Haven');
  assert.ok(op.angles.length >= 2);
  assert.equal(op.econCurve.length, 4);
  assert.ok(op.econCurve[3].opBuyPct > op.econCurve[0].opBuyPct);

  const brief = buildAntiStratBrief(c9, sen, 'Haven');
  assert.equal(brief.ourTeam, 'Cloud9');
  assert.equal(brief.opponent, 'Sentinels');
  assert.ok(brief.mapEdgeNote.includes('N='));
  assert.ok(brief.actionItems.length === 4);
});
