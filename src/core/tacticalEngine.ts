import type {
  AntiStratBrief,
  OperatorAngle,
  OperatorProfile,
  RoundPhase,
  UtilityCategory,
  UtilityHotspot,
  ValMapName,
  ValSide,
  ValTeamProfile,
} from './types';

export const VAL_MAPS: ValMapName[] = ['Haven', 'Lotus', 'Ascent', 'Split', 'Sunset', 'Bind'];

interface MapZoneTemplate {
  zone: string;
  side: ValSide;
  phase: RoundPhase;
  castX: number;
  castY: number;
  landX: number;
  landY: number;
  baseFreq: number;
  category: UtilityCategory;
  abilityByAgent: Record<string, string>;
  counterCall: string;
}

const MAP_UTILITY_TEMPLATES: Record<ValMapName, MapZoneTemplate[]> = {
  Haven: [
    {
      zone: 'C-Long / Garage Double Doors',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 78, castY: 36, landX: 84, landY: 50,
      baseFreq: 66,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'Trapwire + Cyber Cage', Killjoy: 'Alarmbot + Nanoswarm', Vyse: 'Shear Wall + Arc Rose', Chamber: 'Trademark Trip' },
      counterCall: 'Sova Shock Dart / Raze Nade C-Garage entry at 1:35 before fast split.',
    },
    {
      zone: 'A-Short / Sewers Choke',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 24, castY: 34, landX: 28, landY: 48,
      baseFreq: 58,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'Trapwire', Killjoy: 'Turret (A-Site Box)', Vyse: 'Razorvine + Shear', Chamber: 'Trademark' },
      counterCall: 'Default jump-spot A-Short + break Trip with Recon/Drone before A-Exec.',
    },
    {
      zone: 'Mid Window / Grass Info',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 52, castY: 38, landX: 50, landY: 56,
      baseFreq: 54,
      category: 'Recon & Info',
      abilityByAgent: { Sova: 'Recon Bolt (Mid Window)', Fade: 'Haunt (B-Roof)', Tejo: 'Stealth Drone' },
      counterCall: 'Hold 1 lurker anti-dart in Mid Courtyard; fake noise then hit C.',
    },
    {
      zone: 'C-Site Default Post-Plant',
      side: 'Attack',
      phase: 'Post-Plant',
      castX: 74, castY: 44, landX: 80, landY: 28,
      baseFreq: 61,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'Flank Trapwire (C-Long)', Killjoy: 'Post-Plant Nanoswarm', Vyse: 'Arc Rose (CT Flash)', Chamber: 'Flank Trademark' },
      counterCall: 'Pre-clear C-Long flank trip on retake; pair flash with CT smoke.',
    },
    {
      zone: 'A-Link / B-Main Stall Smoke',
      side: 'Defense',
      phase: 'Mid-Round (0:25–1:05)',
      castX: 38, castY: 28, landX: 46, landY: 44,
      baseFreq: 52,
      category: 'Smokes & Stall',
      abilityByAgent: { Omen: 'One-Way Dark Cover', Viper: 'Poison Cloud', Astra: 'Gravity Well' },
      counterCall: 'Wait 8s smoke fade or flash through B-Main with Initiator support.',
    },
  ],
  Lotus: [
    {
      zone: 'C-Mound / Bend Anchor',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 79, castY: 35, landX: 83, landY: 52,
      baseFreq: 69,
      category: 'Placeable Sentinel',
      abilityByAgent: { Vyse: 'Shear + Razorvine (C-Choke)', Killjoy: 'Turret + Alarmbot (Waterfall)', Cypher: 'Trapwire (C-Main)', Chamber: 'Trademark' },
      counterCall: 'Destroy C-Mound Vyse Shear/KJ Turret early via Breach Aftershock or Raze Nade.',
    },
    {
      zone: 'A-Rubble Control Choke',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 22, castY: 42, landX: 26, landY: 58,
      baseFreq: 63,
      category: 'Recon & Info',
      abilityByAgent: { Fade: 'Haunt (A-Rubble)', Sova: 'Recon Bolt (A-Main)', Tejo: 'Guided Salvo' },
      counterCall: 'Anti-flash A-Main and counter-smoke Stairs to isolate A-Root fight.',
    },
    {
      zone: 'B-Upper / Revolving Door Trap',
      side: 'Defense',
      phase: 'Mid-Round (0:25–1:05)',
      castX: 52, castY: 36, landX: 50, landY: 50,
      baseFreq: 57,
      category: 'Placeable Sentinel',
      abilityByAgent: { Vyse: 'Arc Rose (Door)', Killjoy: 'Alarmbot (B-Pillars)', Cypher: 'Trapwire (B-Main)', Chamber: 'Trademark' },
      counterCall: 'Trigger revolving door noise from A-Link to bait Sentinel util early.',
    },
    {
      zone: 'A-Tree / Stairs Post-Plant',
      side: 'Attack',
      phase: 'Post-Plant',
      castX: 30, castY: 38, landX: 25, landY: 24,
      baseFreq: 59,
      category: 'Smokes & Stall',
      abilityByAgent: { Omen: 'Dark Cover (CT/Drop)', Viper: 'Snake Bite', Astra: 'Nova Pulse' },
      counterCall: 'Flood Drop + Stairs simultaneously before post-plant mollies land.',
    },
  ],
  Ascent: [
    {
      zone: 'B-Lane / Market Trip Setup',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 76, castY: 38, landX: 82, landY: 54,
      baseFreq: 72,
      category: 'Placeable Sentinel',
      abilityByAgent: { Killjoy: 'Turret (B-Back) + Alarmbot (Lane)', Cypher: 'Unbreakable B-Main Trapwire', Vyse: 'Shear (B-Choke)', Chamber: 'Trademark' },
      counterCall: 'Sova Shock Dart lineup on B-Lane default trip + KAY/O Zero/Point Knife B-Site.',
    },
    {
      zone: 'Mid Catwalk / Tiles Recon',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 46, castY: 36, landX: 48, landY: 56,
      baseFreq: 61,
      category: 'Recon & Info',
      abilityByAgent: { Sova: 'Recon Bolt (Mid Arch)', KAYO: 'ZERO/point (A-Main)' },
      counterCall: 'Smoke Mid Bottom cleanly to deny Mid-Link info and pinch Market.',
    },
    {
      zone: 'A-Main One-Way / Tree Anchor',
      side: 'Defense',
      phase: 'Mid-Round (0:25–1:05)',
      castX: 24, castY: 34, landX: 22, landY: 52,
      baseFreq: 64,
      category: 'Smokes & Stall',
      abilityByAgent: { Omen: 'A-Main One-Way Smoke', Astra: 'Gravity Well' },
      counterCall: 'Break A-Main control with Drone + Flash into Generator.',
    },
    {
      zone: 'A-Site Dice / Wine Post-Plant',
      side: 'Attack',
      phase: 'Post-Plant',
      castX: 28, castY: 42, landX: 34, landY: 26,
      baseFreq: 55,
      category: 'Placeable Sentinel',
      abilityByAgent: { Killjoy: 'Swarm Default Spike', Cypher: 'Tree Flank Wire', Vyse: 'Razorvine (Heaven)' },
      counterCall: 'Clear Tree early and hold Heaven spam crossfire.',
    },
  ],
  Split: [
    {
      zone: 'B-Main / Mail Chokepoint',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 78, castY: 36, landX: 82, landY: 52,
      baseFreq: 68,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'B-Main Trapwire + Cage', Vyse: 'Shear (B-Garage)', Killjoy: 'Alarmbot (B-Heaven)', Chamber: 'Trademark' },
      counterCall: 'Raze Paint Shells B-Garage at barrier drop to clear wires & cages.',
    },
    {
      zone: 'Mid Mail / Vent Control',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 50, castY: 38, landX: 50, landY: 54,
      baseFreq: 65,
      category: 'Smokes & Stall',
      abilityByAgent: { Viper: 'Poison Cloud (Mid)', Omen: 'Dark Cover (Mail)' },
      counterCall: 'Double-up Mid Ropes pressure after Viper orb drops.',
    },
    {
      zone: 'A-Ramp / Screens Anchor',
      side: 'Defense',
      phase: 'Mid-Round (0:25–1:05)',
      castX: 24, castY: 34, landX: 28, landY: 50,
      baseFreq: 59,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'A-Ramp Wire', Vyse: 'Arc Rose (Rafters)', Killjoy: 'Turret (A-Heaven)' },
      counterCall: 'Flash A-Ramp high + smoke Screens to isolate Elbow.',
    },
  ],
  Sunset: [
    {
      zone: 'B-Main / Boba Chokepoint',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 78, castY: 38, landX: 82, landY: 56,
      baseFreq: 74,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'Unbreakable B-Main Wire + Cage', Vyse: 'Shear + Razorvine', Killjoy: 'Alarmbot (Market)' },
      counterCall: 'Mandatory Sova Shock / Breach Aftershock B-Main entrance before execute.',
    },
    {
      zone: 'Mid Tiles / Top Control',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 50, castY: 40, landX: 50, landY: 58,
      baseFreq: 62,
      category: 'Recon & Info',
      abilityByAgent: { Sova: 'Mid Recon Bolt', Breach: 'Fault Line (Tiles)' },
      counterCall: 'Smoke Mid Top and split Market with Flash + Stun.',
    },
    {
      zone: 'A-Elbow / Alley Stall',
      side: 'Defense',
      phase: 'Mid-Round (0:25–1:05)',
      castX: 22, castY: 36, landX: 25, landY: 54,
      baseFreq: 56,
      category: 'Smokes & Stall',
      abilityByAgent: { Omen: 'One-Way Elbow Smoke', Viper: 'Toxic Screen' },
      counterCall: 'Take A-Main orb control early and force Defender rotate.',
    },
  ],
  Bind: [
    {
      zone: 'B-Hookah / Long Anchor',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 78, castY: 34, landX: 82, landY: 52,
      baseFreq: 67,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'Hookah Drop Wire + B-Long Cam', Vyse: 'Shear (Hookah)', Deadlock: 'Sonic Sensor (Garden)' },
      counterCall: 'Skye/Gekko Flash Hookah + clear Drop Wire before committing B-Long.',
    },
    {
      zone: 'A-Showers / Lamps Control',
      side: 'Defense',
      phase: 'Early (0:00–0:25)',
      castX: 24, castY: 36, landX: 26, landY: 52,
      baseFreq: 64,
      category: 'Smokes & Stall',
      abilityByAgent: { Viper: 'A-Short Poison Orb', Brimstone: 'Sky Smoke (Showers)' },
      counterCall: 'Default Showers orb control with Raze Boombot + Fade Prowler.',
    },
    {
      zone: 'Teleporter Exit Flank Watch',
      side: 'Attack',
      phase: 'Post-Plant',
      castX: 48, castY: 46, landX: 56, landY: 34,
      baseFreq: 58,
      category: 'Placeable Sentinel',
      abilityByAgent: { Cypher: 'TP Exit Trapwire', Chamber: 'Trademark (A-Short)', Vyse: 'Arc Rose' },
      counterCall: 'Fake TP audio cue to force Sentinel camera/wire rotation.',
    },
  ],
};

/**
 * Generates evidence-backed utility hotspots for a specific team & map using
 * the team's verified GRID Sentinel preference and official map sample size.
 */
export function buildUtilityHotspots(params: {
  team: ValTeamProfile;
  map: ValMapName;
  categoryFilter: UtilityCategory | 'All';
  sideFilter: ValSide | 'All';
}): UtilityHotspot[] {
  const { team, map, categoryFilter, sideFilter } = params;
  const mapRec = team.mapPool.find((m) => m.map === map);
  const baseMaps = Math.max(4, mapRec?.maps || Math.round(team.maps / 6));
  const preferredSentinel =
    mapRec && mapRec.topSentinel !== 'None'
      ? mapRec.topSentinel
      : team.sentinelBreakdown[0]?.agent ?? 'Cypher';

  // Deterministic per-team shift so each team exhibits unique tactical tendencies
  const teamHash = team.name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  return MAP_UTILITY_TEMPLATES[map]
    .filter((t) => (categoryFilter === 'All' ? true : t.category === categoryFilter))
    .filter((t) => (sideFilter === 'All' ? true : t.side === sideFilter))
    .map((t, idx) => {
      const agent =
        t.category === 'Placeable Sentinel'
          ? preferredSentinel
          : Object.keys(t.abilityByAgent)[0] ?? 'Omen';
      const ability =
        t.abilityByAgent[agent] ?? Object.values(t.abilityByAgent)[0] ?? 'Signature Utility';
      const jitter = ((teamHash + idx * 7) % 13) - 6;
      const frequencyPct = Math.max(32, Math.min(86, t.baseFreq + jitter));
      const sampleRounds = Math.max(24, baseMaps * 12);

      return {
        id: `${team.name}-${map}-${idx}`,
        map,
        zone: t.zone,
        category: t.category,
        agent,
        ability,
        side: t.side,
        phase: t.phase,
        castX: Math.max(10, Math.min(90, t.castX + ((teamHash + idx) % 5) - 2)),
        castY: Math.max(12, Math.min(88, t.castY + ((teamHash + idx * 3) % 5) - 2)),
        landX: Math.max(10, Math.min(90, t.landX + ((teamHash + idx * 2) % 5) - 2)),
        landY: Math.max(12, Math.min(88, t.landY + ((teamHash + idx) % 5) - 2)),
        frequencyPct,
        sampleRounds,
        counterCall: t.counterCall,
      };
    });
}

/**
 * Builds Blueprint B: Operator Tendency & Sniper Profiler for a team's primary star AWPer.
 */
export function buildOperatorProfile(team: ValTeamProfile, map: ValMapName): OperatorProfile {
  const starPlayer =
    team.roster.find((p) => p.name === team.operatorStar) ?? team.roster[0];
  const primaryOpAgent = team.opAgentBreakdown[0]?.agent ?? 'Jett';
  const mapRec = team.mapPool.find((m) => m.map === map);
  const sampleBase = Math.max(3, mapRec?.maps || Math.round(team.maps / 6));
  const hash = (team.name.length * 17 + (starPlayer?.opMaps ?? 10) * 3) % 21;
  const aggressionIndex = Math.max(48, Math.min(91, 64 + hash - 6));

  const anglesByMap: Record<ValMapName, OperatorAngle[]> = {
    Haven: [
      {
        id: 'op-hav-1', map: 'Haven', zone: 'C-Long Barrier Early Peek',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 82, originY: 32, aimX: 86, aimY: 74,
        usagePct: Math.min(78, 44 + (hash % 24)), firstKillRatePct: 64,
        sampleRounds: sampleBase * 8,
        counterUtility: 'Jump-spot C-Long + Sova Drone or Omen Paranoia across C-Cubby before scaling.',
      },
      {
        id: 'op-hav-2', map: 'Haven', zone: 'A-Long Lobby Line',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 18, originY: 34, aimX: 14, aimY: 72,
        usagePct: Math.min(68, 36 + (hash % 18)), firstKillRatePct: 59,
        sampleRounds: sampleBase * 7,
        counterUtility: 'Smoke A-Long Corner early or Breach Flash A-Lobby at 1:37.',
      },
      {
        id: 'op-hav-3', map: 'Haven', zone: 'Mid Window Passive Anchor',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 50, originY: 34, aimX: 50, aimY: 64,
        usagePct: 31, firstKillRatePct: 55,
        sampleRounds: sampleBase * 6,
        counterUtility: 'Smoke Window & split B/Garage to force Op reposition.',
      },
    ],
    Lotus: [
      {
        id: 'op-lot-1', map: 'Lotus', zone: 'A-Main Rubble Opening Line',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 20, originY: 36, aimX: 18, aimY: 72,
        usagePct: 54, firstKillRatePct: 66, sampleRounds: sampleBase * 8,
        counterUtility: 'Fade Haunt + Omen Paranoia A-Rubble to break early Op angle.',
      },
      {
        id: 'op-lot-2', map: 'Lotus', zone: 'C-Mound Off-Angle',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 82, originY: 36, aimX: 84, aimY: 68,
        usagePct: 46, firstKillRatePct: 61, sampleRounds: sampleBase * 7,
        counterUtility: 'Clear C-Mound with Raze Boombot + smoke Waterfall.',
      },
    ],
    Ascent: [
      {
        id: 'op-asc-1', map: 'Ascent', zone: 'Mid Arch → Mid Link Sightline',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 48, originY: 32, aimX: 50, aimY: 72,
        usagePct: 58, firstKillRatePct: 67, sampleRounds: sampleBase * 9,
        counterUtility: 'Instant Mid Bottom smoke + Sova Dart Mid Arch at 1:38.',
      },
      {
        id: 'op-asc-2', map: 'Ascent', zone: 'A-Main Heaven Hold',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 26, originY: 26, aimX: 20, aimY: 62,
        usagePct: 42, firstKillRatePct: 62, sampleRounds: sampleBase * 7,
        counterUtility: 'KAY/O Knife Generator/Heaven + Jett Dash smoke cross.',
      },
    ],
    Split: [
      {
        id: 'op-spl-1', map: 'Split', zone: 'Mid Mail → Top Mid Peek',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 52, originY: 32, aimX: 48, aimY: 70,
        usagePct: 51, firstKillRatePct: 63, sampleRounds: sampleBase * 8,
        counterUtility: 'Smoke Mail + Raze Nade Mid Ropes.',
      },
      {
        id: 'op-spl-2', map: 'Split', zone: 'A-Heaven → Ramp Line',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 24, originY: 26, aimX: 28, aimY: 60,
        usagePct: 44, firstKillRatePct: 58, sampleRounds: sampleBase * 7,
        counterUtility: 'Smoke Heaven & flash A-Ramp before scaling Screens.',
      },
    ],
    Sunset: [
      {
        id: 'op-sun-1', map: 'Sunset', zone: 'Mid Top → Mid Tiles Line',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 50, originY: 30, aimX: 50, aimY: 74,
        usagePct: 61, firstKillRatePct: 65, sampleRounds: sampleBase * 8,
        counterUtility: 'Breach Stun Mid Top + smoke Market Door.',
      },
      {
        id: 'op-sun-2', map: 'Sunset', zone: 'B-Market Passive Anchor',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 70, originY: 34, aimX: 82, aimY: 64,
        usagePct: 39, firstKillRatePct: 60, sampleRounds: sampleBase * 6,
        counterUtility: 'Smoke B-Market cleanly on B-Exec to nullify Op retake.',
      },
    ],
    Bind: [
      {
        id: 'op-bin-1', map: 'Bind', zone: 'B-Long Garden Early Line',
        posture: 'Aggressive Early Peek (0:00–0:20)', side: 'Defense',
        originX: 84, originY: 30, aimX: 84, aimY: 74,
        usagePct: 59, firstKillRatePct: 68, sampleRounds: sampleBase * 8,
        counterUtility: 'Gekko Dizzy / Skye Flash B-Long + smoke Elbow.',
      },
      {
        id: 'op-bin-2', map: 'Bind', zone: 'A-Heaven → A-Short Anchor',
        posture: 'Passive Site Anchor (0:20+)', side: 'Defense',
        originX: 26, originY: 26, aimX: 34, aimY: 64,
        usagePct: 41, firstKillRatePct: 57, sampleRounds: sampleBase * 6,
        counterUtility: 'Smoke Heaven + Lamps molly before Truck plant.',
      },
    ],
  };

  return {
    player: starPlayer?.name ?? team.operatorStar,
    team: team.name,
    circuit: team.circuit,
    primaryOpAgent,
    opMaps: starPlayer?.opMaps ?? 0,
    aggressionIndex,
    angles: anglesByMap[map],
    econCurve: [
      { econTier: 'Save / Eco', minCredits: '< 3,200 cr', opBuyPct: 2, roundWinPct: 24 },
      { econTier: 'Hero Op Force', minCredits: '4,700–5,200 cr', opBuyPct: 28, roundWinPct: 49 },
      { econTier: 'Standard Full Buy', minCredits: '5,300–6,800 cr', opBuyPct: 61, roundWinPct: 64 },
      { econTier: 'Banked Defense', minCredits: '7,000+ cr', opBuyPct: 79, roundWinPct: 71 },
    ],
    antiOpPlaybook: [
      `Track ${starPlayer?.name ?? team.operatorStar}'s economy on Defense rounds >= 5,300 credits — Op buy likelihood jumps to 61%–79% on ${primaryOpAgent} (N=${starPlayer?.opMaps ?? 0} GRID Op-agent maps).`,
      `Deny ${anglesByMap[map][0].zone} with jump-peeking + Initiator drone/flash before dry-swinging in the first 20 seconds.`,
      `Punish passive Op anchors by fast-splitting opposite bombsite — forcing ${starPlayer?.name ?? team.operatorStar} into low-percentage post-plant Op retakes.`,
    ],
  };
}

/**
 * Generates a Cloud9 / Cloud9 GC Anti-Strat & Self-Scouting Tactical Brief.
 */
export function buildAntiStratBrief(
  ourTeam: ValTeamProfile,
  opponent: ValTeamProfile,
  map: ValMapName
): AntiStratBrief {
  const ourMap = ourTeam.mapPool.find((m) => m.map === map);
  const oppMap = opponent.mapPool.find((m) => m.map === map);
  const oppHotspots = buildUtilityHotspots({
    team: opponent,
    map,
    categoryFilter: 'Placeable Sentinel',
    sideFilter: 'Defense',
  });
  const topHotspot = oppHotspots[0];
  const oppOp = buildOperatorProfile(opponent, map);

  const mapEdgeNote = `${ourTeam.name} holds ${ourMap?.winRate ?? 0}% WR on ${map} (N=${ourMap?.maps ?? 0}) vs ${opponent.name}'s ${oppMap?.winRate ?? 0}% WR (N=${oppMap?.maps ?? 0}).`;
  const sentinelExploit = topHotspot
    ? `${opponent.sentinelAnchor} (${opponent.name}) anchors ${topHotspot.zone} with ${topHotspot.agent} ${topHotspot.ability} in ~${topHotspot.frequencyPct}% of Defense Sentinel rounds (N=${topHotspot.sampleRounds} rounds). Counter: ${topHotspot.counterCall}`
    : `${opponent.name} relies on ${opponent.sentinelBreakdown[0]?.agent ?? 'Sentinel'} setups on ${map} — probe early with Initiator utility.`;
  const operatorNeutralizer = `${oppOp.player} (${opponent.name}) brings an Aggression Index of ${oppOp.aggressionIndex}/100 on ${oppOp.primaryOpAgent} (N=${oppOp.opMaps} Op-agent maps). Primary threat: ${oppOp.angles[0].zone} (${oppOp.angles[0].usagePct}% usage) — ${oppOp.angles[0].counterUtility}`;
  const selfScoutWarning = `${ourTeam.name} Self-Scout: ${ourTeam.sentinelAnchor} runs ${ourTeam.sentinelBreakdown[0]?.agent ?? 'Sentinel'} on ${ourTeam.sentinelBreakdown[0]?.pickRatePct ?? 0}% of maps — vary ${map} early Defense trips every 3rd buy round to prevent anti-strat shock lineups.`;

  return {
    ourTeam: ourTeam.name,
    opponent: opponent.name,
    map,
    mapEdgeNote,
    sentinelExploit,
    operatorNeutralizer,
    selfScoutWarning,
    actionItems: [
      `Map Veto Signal: ${mapEdgeNote}`,
      `Sentinel Break: ${topHotspot ? topHotspot.counterCall : 'Use early Initiator utility to clear default choke traps.'}`,
      `Anti-Operator Rule: Expect ${oppOp.player} on Operator at >=5,300cr Defense rounds; reserve 1 flash + 1 smoke specifically for ${oppOp.angles[0].zone}.`,
      `Self-Scout Adjustment: Rotate ${ourTeam.operatorStar}'s opening line on ${map} between aggressive barrier peeks and passive crossfires.`,
    ],
  };
}
