/**
 * Advocates listed on /talk-to-lawyer/.
 *
 * ⚠ SAMPLE PROFILES. These are placeholders so the layout can be built and
 * reviewed; they are not real people. Replace them with the actual panel
 * (with each advocate's consent) before launch. The page shows a "Sample
 * profiles" label for as long as `sample` is true.
 *
 * Deliberately no ratings, review counts, years of experience or live
 * availability: none of those exist yet, so none are shown.
 */

export const sample = true;

/** matter ids, shared with the questionnaire on the page */
export const matters = [
  { id: 'property', label: 'Property & RERA', icon: 'home' },
  { id: 'documents', label: 'Documents & agreements', icon: 'file-text' },
  { id: 'notices', label: 'Notices & replies', icon: 'gavel' },
  { id: 'family', label: 'Family & matrimonial', icon: 'users' },
  { id: 'criminal', label: 'Criminal & bail', icon: 'shield' },
  { id: 'business', label: 'Business & startup', icon: 'rocket' },
  { id: 'recovery', label: 'Cheque bounce & recovery', icon: 'wallet' },
  { id: 'other', label: 'Something else', icon: 'sparkle' },
] as const;

export type MatterId = (typeof matters)[number]['id'];

export type Lawyer = {
  id: string;
  name: string;
  initials: string;
  focus: string;
  areas: MatterId[];
  languages: string[];
  city: string;
  modes: ('call' | 'video' | 'chat')[];
};

export const lawyers: Lawyer[] = [
  {
    id: 'adv-1',
    name: 'Adv. A. Sharma',
    initials: 'AS',
    focus: 'Property, RERA and title disputes',
    areas: ['property', 'documents', 'other'],
    languages: ['English', 'Hindi'],
    city: 'Indore',
    modes: ['call', 'video', 'chat'],
  },
  {
    id: 'adv-2',
    name: 'Adv. R. Iyer',
    initials: 'RI',
    focus: 'Contracts, agreements and company matters',
    areas: ['documents', 'business', 'notices'],
    languages: ['English', 'Tamil'],
    city: 'Chennai',
    modes: ['call', 'video'],
  },
  {
    id: 'adv-3',
    name: 'Adv. S. Patel',
    initials: 'SP',
    focus: 'Cheque bounce, recovery and consumer cases',
    areas: ['recovery', 'notices', 'other'],
    languages: ['English', 'Gujarati', 'Hindi'],
    city: 'Ahmedabad',
    modes: ['call', 'chat'],
  },
  {
    id: 'adv-4',
    name: 'Adv. M. Deshpande',
    initials: 'MD',
    focus: 'Family, divorce and maintenance',
    areas: ['family', 'other'],
    languages: ['English', 'Marathi', 'Hindi'],
    city: 'Pune',
    modes: ['call', 'video', 'chat'],
  },
  {
    id: 'adv-5',
    name: 'Adv. K. Banerjee',
    initials: 'KB',
    focus: 'Criminal law, bail and FIR matters',
    areas: ['criminal', 'notices'],
    languages: ['English', 'Bengali', 'Hindi'],
    city: 'Kolkata',
    modes: ['call', 'video'],
  },
  {
    id: 'adv-6',
    name: 'Adv. N. Verma',
    initials: 'NV',
    focus: 'Startups, GST and business compliance',
    areas: ['business', 'documents', 'recovery'],
    languages: ['English', 'Hindi'],
    city: 'Indore',
    modes: ['call', 'video', 'chat'],
  },
];
