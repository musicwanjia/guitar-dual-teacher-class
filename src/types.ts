export interface Slide {
  id: number;
  stage: string;
  title: string;
  subtitle?: string;
  badge?: string;
  layout: "deck-cover" | "map" | "section" | "concept" | "anatomy" | "exercise" | "interactive-doubao" | "chords" | "comparison" | "summary";
  bgColor?: string;
  content?: string;
  sfxSymbol?: string;
  sfxPosition?: { top?: string; bottom?: string; left?: string; right?: string };
}

export interface Chord {
  name: string;
  frets: number[]; // Index 0 is 6th string (E), index 5 is 1st string (e). -1 means muted.
  fingering: string[]; // Fingering hints like ["", "3", "2", "open", "1", "open"]
  notes: string[]; // Specific note names
}

export interface Message {
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}
