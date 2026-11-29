export type UtilityCategory = 'Placeable Sentinel' | 'Recon & Info' | 'Smokes & Stall';
export type ValSide = 'Defense' | 'Attack';
export type RoundPhase = 'Early (0:00–0:25)' | 'Mid-Round (0:25–1:05)' | 'Post-Plant';
export type ValMapName = 'Haven' | 'Lotus' | 'Ascent' | 'Split' | 'Sunset' | 'Bind';

export interface PlayerAgentStat {
  name: string;
  maps: number;
  wins: number;
  winRate: number;
}

export interface ValRosterPlayer {
  name: string;
  primaryRole: string;
  maps: number;
  winRate: number;
  sentinelMaps: number;
  opMaps: number;
  topAgents: PlayerAgentStat[];
}

export interface TeamMapRecord {
  map: ValMapName;
  maps: number;
  wins: number;
  winRate: number;
  topSentinel: string;
  topSentinelCount: number;
  topOpAgent: string;
  topOpCount: number;
}

export interface AgentPickShare {
  agent: string;
  maps: number;
  pickRatePct: number;
}

export interface ValTeamProfile {
  name: string;
  region: string;
  circuit: 'VCT Americas' | 'Game Changers';
  maps: number;
  wins: number;
  winRate: number;
  seriesCount: number;
  roundDiffPerMap: number;
  sentinelAnchor: string;
  operatorStar: string;
  sentinelBreakdown: AgentPickShare[];
  opAgentBreakdown: AgentPickShare[];
  mapPool: TeamMapRecord[];
  roster: ValRosterPlayer[];
}

export interface GlobalAgentMeta {
  agent: string;
  maps: number;
  winRate: number;
}

export interface ValGridDataset {
  corpus: {
    totalValidMaps: number;
    totalSeries: number;
    seasons: string;
    topMaps: { map: ValMapName; maps: number }[];
    sentinelMeta: GlobalAgentMeta[];
    opAgentMeta: GlobalAgentMeta[];
  };
  teams: ValTeamProfile[];
}

export interface UtilityHotspot {
  id: string;
  map: ValMapName;
  zone: string;
  category: UtilityCategory;
  agent: string;
  ability: string;
  side: ValSide;
  phase: RoundPhase;
  castX: number; // 0..100 normalized tactical grid
  castY: number;
  landX: number; // aim-projected placement/landing zone
  landY: number;
  frequencyPct: number;
  sampleRounds: number;
  counterCall: string;
}

export interface OperatorAngle {
  id: string;
  map: ValMapName;
  zone: string;
  posture: 'Aggressive Early Peek (0:00–0:20)' | 'Passive Site Anchor (0:20+)';
  side: ValSide;
  originX: number;
  originY: number;
  aimX: number;
  aimY: number;
  usagePct: number;
  firstKillRatePct: number;
  sampleRounds: number;
  counterUtility: string;
}

export interface EconomyOpBucket {
  econTier: string;
  minCredits: string;
  opBuyPct: number;
  roundWinPct: number;
}

export interface OperatorProfile {
  player: string;
  team: string;
  circuit: string;
  primaryOpAgent: string;
  opMaps: number;
  aggressionIndex: number; // 0..100
  angles: OperatorAngle[];
  econCurve: EconomyOpBucket[];
  antiOpPlaybook: string[];
}

export interface AntiStratBrief {
  ourTeam: string;
  opponent: string;
  map: ValMapName;
  mapEdgeNote: string;
  sentinelExploit: string;
  operatorNeutralizer: string;
  selfScoutWarning: string;
  actionItems: string[];
}
