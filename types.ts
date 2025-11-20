export enum Phase {
  ONE = 'Phase 1 (Dec 2025)',
  TWO = 'Phase 2 (Q1 2026)',
}

export interface CountryData {
  name: string;
  phase: Phase;
  focus: string;
  impact: string;
}

export interface BudgetItem {
  name: string;
  value: number;
  color: string;
}

export interface SponsorTier {
  amount: number;
  title: string;
  benefits: string[];
  color: string;
}