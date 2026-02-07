import type { AUTO_LANGUAGE, SOPPORTED_LANGUAGES } from "./constants";

export type Language = keyof typeof SOPPORTED_LANGUAGES 
export type AutoLanguage = typeof AUTO_LANGUAGE
export type FromLanguage = Language | AutoLanguage

// Para objetos utilizar interface
export interface State { 
  fromLanguage: FromLanguage;
  toLanguage: Language;
  fromText: string;
  result: string;
  loading: boolean;
};

export type Action =
  | { type: "SET_FROM_LANGUAGES", payload: FromLanguage }
  | { type: "INTERCHANGE_LANGUAGES" }
  | { type: "SET_TO_LANGUAGES", payload: Language }
  | { type: "SET_FROM_TEXT", payload: string }
  | {type: "SET_RESULT", payload: string}

export enum SectionType {
  From = 'from',
  To = 'to'
}