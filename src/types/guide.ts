export type RegionId = 'cairo' | 'nile' | 'desert' | 'redsea';

export type DestinationBadge =
  | 'Incontournable'
  | 'Coup de cœur'
  | 'Hors des sentiers'
  | 'Mer & Détente';

export interface TipItem {
  title: string;
  detail: string;
  type: 'tip' | 'warning' | 'nogo' | 'address';
  link?: { label: string; url: string };
}

export interface DayProgram {
  dayLabel: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface MustSeeItem {
  name: string;
  description: string;
  timing?: string;
}

export interface Destination {
  id: string;
  name: string;
  arabicSubtitle: string;
  region: RegionId;
  badge: DestinationBadge;
  recommendedDuration: string;
  shortTagline: string;
  /** Coordonnées 3D sur la carte plane de l'Égypte [-12..12] */
  position: [number, number, number];
  /** Offset caméra cible quand on zoome dessus */
  cameraOffset: [number, number, number];
  heroImage: string;
  gallery: { src: string; caption: string }[];
  history: {
    era: string;
    summary: string;
    anecdotes: string[];
  };
  mustSee: MustSeeItem[];
  programs?: DayProgram[];
  tipsAndAddresses: TipItem[];
  logistics: {
    howToGetThere: string;
    localTransport: string;
    bestTime: string;
    budgetNote: string;
    links?: { label: string; url: string }[];
  };
}

export interface ItinerarySegment {
  dayRange: string;
  destinationId: string;
  title: string;
  summary: string;
  transport: string;
  durationNote: string;
  keyTip: string;
}

export type TotemId = 'sphinx' | 'pharaoh' | 'ra' | 'anubis';

export interface Itinerary {
  id: '7j' | '11j' | '15j' | '21j';
  days: number;
  daysLabel: string;
  title: string;
  subtitle: string;
  totem: TotemId;
  totemName: string;
  totemEmoji: string;
  totemTagline: string;
  idealFor: string;
  pace: 'Intense' | 'Équilibré' | 'Approfondi' | 'Exploration Totale';
  budgetEstimate: string;
  accentColor: string;
  stopIds: string[];
  segments: ItinerarySegment[];
}

export interface AirportStep {
  stepNumber: number;
  title: string;
  shortLabel: string;
  emoji: string;
  image: string;
  useOperatorMenu?: boolean;
  summary: string;
  proTips: string[];
  warning?: string;
}

export interface SimOperator {
  id: string;
  name: string;
  type: 'SIM locale' | 'eSIM avant départ';
  badge: string;
  accentColor: string;
  whereToBuy: string;
  coverageNote: string;
  priceTip: string;
  url: string;
}

export interface NileTravelMode {
  id: string;
  name: string;
  tagline: string;
  image: string;
  budgetLevel: string;
  authenticity: number; // 1..5
  comfort: number; // 1..5
  description: string;
  pros: string[];
  consOrWarnings: string[];
  verdict: string;
}

export interface ScamCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  goldenRule: string;
  dos: { title: string; detail: string }[];
  donts: { title: string; detail: string }[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  reason: string;
  category: 'documents' | 'sante' | 'vetements' | 'pratique';
  essential: boolean;
}

export interface UsefulLinkGroup {
  category: string;
  items: {
    name: string;
    description: string;
    url?: string;
    tag?: string;
  }[];
}

export interface DishItem {
  name: string;
  arabicName?: string;
  emoji: string;
  image: string;
  gallery?: { src: string; label: string }[];
  category: 'Petit-déj & Street-food' | 'Plat mijoté & Viande' | 'Douceur';
  description: string;
  routardNote: string;
}

export interface LexiconEntry {
  emoji: string;
  arabicPhonetic: string;
  french: string;
  context: string;
}

export interface SocietyScenario {
  emoji: string;
  situation: string;
  answer: string;
  important?: boolean;
}

export interface SocietyTopic {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  image: string;
  scenarios: SocietyScenario[];
}
