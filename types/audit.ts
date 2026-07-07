export type VerdictType = "BUILD" | "REWORK" | "BURN";
export type SaturationLevel = "Low" | "Medium" | "High";
export type MonetizationStrength = "Weak" | "Moderate" | "Strong";
export type TaskPriority = "High" | "Medium" | "Low";

export interface SimilarGame {
  name: string;
  genre: string;
  coreLoop: string;
  competition: SaturationLevel;
}

export interface OriginalityScore {
  score: number;
  explanation: string;
  similarGames: string[];
  uniqueAspects: string[];
  trendCopies: string[];
}

export interface MarketSaturation {
  level: SaturationLevel;
  similarGames: SimilarGame[];
}

export interface ViralVelocity {
  tiktokPotential: number;
  youtubePotential: number;
  wordOfMouth: number;
  socialFlexFactor: number;
  overallScore: number;
  tiktokIdeas: string[];
  thumbnailIdeas: string[];
  youtubeTitles: string[];
}

export interface RetentionAnalysis {
  day1: number;
  day7: number;
  day30: number;
  weakPoints: string[];
  quitterMoments: string[];
}

export interface Monetization {
  gamepasses: string[];
  developerProducts: string[];
  subscriptions: string[];
  cosmetics: string[];
  trading: string;
  ugc: string;
  strength: MonetizationStrength;
  estimatedRevenue: string;
}

export interface PlayerPsychology {
  firstDopamineHit: string;
  firstFlex: string;
  socialStatus: string;
  grinding: string;
  collection: string;
  scarcity: string;
  competition: string;
}

export interface GameplayStep {
  name: string;
  description: string;
}

export interface CoreGameplayLoop {
  steps: GameplayStep[];
}

export interface Roast {
  whyItWillFail: string[];
  whyPlayersWillLeave: string[];
  whatWillGetBoring: string[];
  whatAlreadyExists: string[];
}

export interface PivotIdea {
  title: string;
  description: string;
  retentionImprovement: string;
  viralityImprovement: string;
  originalityImprovement: string;
}

export interface DayPlan {
  systems: string[];
  ui: string[];
  assets: string[];
  scripts: string[];
  testing: string[];
}

export interface MvpPlan {
  day1: DayPlan;
  day2: DayPlan;
  day3: DayPlan;
}

export interface GameDesignDocument {
  overview: string;
  gameplay: string;
  economy: string;
  progression: string;
  npcs: string;
  maps: string;
  currency: string;
  prestige: string;
  achievements: string[];
  events: string[];
  quests: string[];
  bosses: string[];
  trading: string;
  futureUpdates: string[];
}

export interface DeveloperArchitecture {
  folderStructure: string[];
  services: string[];
  serverScriptService: string;
  replicatedStorage: string;
  starterPlayer: string;
  modules: string;
  remoteEvents: string;
  dataStores: string;
  framework: string;
  frameworkReason: string;
}

export interface MonetizationItem {
  name: string;
  price: number;
  description: string;
  frequency: string;
}

export interface MonetizationPlanner {
  gamepasses: MonetizationItem[];
  devProducts: MonetizationItem[];
  premiumBenefits: string[];
}

export interface AssetGenerator {
  leonardoPrompts: string[];
  midjourneyPrompts: string[];
  fireflyPrompts: string[];
}

export interface LuaPlanning {
  classDiagram: string;
  moduleHierarchy: string[];
  serviceHierarchy: string[];
  dataFlow: string;
  networking: string;
  saveSystem: string;
}

export interface GithubTask {
  title: string;
  description: string;
  priority: TaskPriority;
  estimatedHours: number;
  dependencies: string[];
}

export interface OriginalityScanner {
  similarGames: string[];
  risks: string[];
  confidenceScore: number;
  potentialNiche: string;
}

export interface Verdict {
  decision: VerdictType;
  confidence: number;
  reasoning: string;
}

export interface AuditReport {
  id: string;
  gameIdea: string;
  createdAt: string;
  tags: string[];
  pinned: boolean;
  favorited: boolean;
  archived: boolean;

  executiveSummary: string;
  originalityScore: OriginalityScore;
  marketSaturation: MarketSaturation;
  viralVelocity: ViralVelocity;
  retentionAnalysis: RetentionAnalysis;
  monetization: Monetization;
  playerPsychology: PlayerPsychology;
  coreGameplayLoop: CoreGameplayLoop;
  roast: Roast;
  pivot: PivotIdea[];
  mvpPlan: MvpPlan;
  gameDesignDocument: GameDesignDocument;
  developerArchitecture: DeveloperArchitecture;
  monetizationPlanner: MonetizationPlanner;
  assetGenerator: AssetGenerator;
  luaPlanning: LuaPlanning;
  taskGenerator: GithubTask[];
  originalityScanner: OriginalityScanner;
  verdict: Verdict;
}

export interface AuditState {
  status: "idle" | "loading" | "success" | "error";
  currentReport: AuditReport | null;
  error: string | null;
  loadingStep: string;
}
