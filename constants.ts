import { BudgetItem, CountryData, Phase, SponsorTier } from './types';

export const BUDGET_DATA: BudgetItem[] = [
  { name: 'Book Production (600 copies)', value: 7000, color: '#d97706' }, // amber-600
  { name: 'Travel & Accommodation', value: 5000, color: '#f59e0b' }, // amber-500
  { name: 'Masterclass Events', value: 4500, color: '#fbbf24' }, // amber-400
  { name: 'Food & Hospitality', value: 1500, color: '#fcd34d' }, // amber-300
  { name: 'Marketing', value: 1000, color: '#fde68a' }, // amber-200
  { name: 'Admin & Contingency', value: 1000, color: '#fef3c7' }, // amber-100
];

export const COUNTRIES: CountryData[] = [
  { name: 'Kenya', phase: Phase.ONE, focus: 'Innovation & Diplomacy', impact: '100 books to tech hubs & universities' },
  { name: 'Nigeria', phase: Phase.ONE, focus: 'Power & Potential', impact: '100 books to NYSC & professionals' },
  { name: 'South Sudan', phase: Phase.ONE, focus: 'Nation Building', impact: '100 books to peace-building orgs' },
  { name: 'Uganda', phase: Phase.TWO, focus: 'Youth Empowerment', impact: 'Combat unemployment via soft skills' },
  { name: 'Zambia', phase: Phase.TWO, focus: 'Faith & Governance', impact: 'Ethical governance training' },
  { name: 'South Africa', phase: Phase.TWO, focus: 'Regional Leadership', impact: 'Bridging identity in corporate spaces' },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    amount: 20000,
    title: 'Full Continental Sponsor',
    benefits: ['Full 6-country initiative funding', 'Brand recognition on all materials', 'Direct impact reports', 'Video testimonials from all nations'],
    color: 'bg-gradient-to-r from-amber-400 to-amber-600',
  },
  {
    amount: 10000,
    title: 'Regional Sponsor',
    benefits: ['Fund 3 Countries (Phase 1 or 2)', 'Regional brand recognition', 'Regional impact reports'],
    color: 'bg-slate-800',
  },
  {
    amount: 5000,
    title: 'Country Sponsor',
    benefits: ['Fund 1 Complete Country', 'Specific country partnership', 'Direct testimonials from that nation'],
    color: 'bg-slate-700',
  },
];

export const AUTHOR_BIO = `Prisca Ndifor is a cultural strategist and leadership developer working at the intersection of Identity, Culture, and Leadership. She created the Healing Identity Leadership (HIL) framework to help Africans heal deeply, think culturally, and lead boldly.`;

export const CONTACT_EMAIL = "priscandifor@gmail.com";
export const CONTACT_PHONE = "+1 (602) 358-3610";
export const CONTACT_IG = "@priscandifors";