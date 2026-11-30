/**
 * The service taxonomy behind the header's mega menus.
 *
 * Every leaf carries a `slug`. The practice areas are each meant to get their
 * own detail page; until those exist, `hrefFor` points them at the matching
 * section of the homepage so no link in the menu is dead. When the pages land,
 * change `hrefFor` once and every menu entry follows.
 */

export type Leaf = { label: string; slug: string };

export type MenuColumn = {
  heading: string;
  /** shown under the heading, one line */
  note?: string;
  items: readonly Leaf[];
};

export type MenuGroup = {
  label: string;
  /** where a leaf item lands while its detail page does not exist yet */
  leafHref: string;
  /** the anchor the top-level nav item itself points at */
  href: string;
  icon: string;
  /** the panel's left-hand pitch */
  blurb: string;
  columns: readonly MenuColumn[];
  /** optional highlighted card at the end of the panel */
  feature?: { title: string; body: string; cta: string; href: string };
};

const leaf = (label: string): Leaf => ({
  label,
  slug: label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, ''),
});

export const menus: readonly MenuGroup[] = [
  {
    label: 'Consultation',
    href: '#consultation',
    leafHref: '#consultation',
    icon: 'phone-call',
    blurb:
      'An initial consultation of up to 30 minutes, by audio, video or in person where available — in the language you think in.',
    columns: [
      {
        heading: 'Personal matters',
        note: 'For you and your family',
        items: [
          'Property and Real Estate',
          'Matrimonial and Family Law',
          'Consumer Disputes',
          'Insurance Claims',
          'Criminal Matters',
          'Civil Disputes',
          'Employment and Labour Law',
          'Banking and Finance',
          'Motor Accident Claims',
          'Succession and Inheritance',
          'Landlord and Tenant Disputes',
          'Recovery of Money',
          'Cheque Bounce Matters',
          'Wills and Estate Planning',
          'Other Personal Legal Matters',
        ].map(leaf),
      },
      {
        heading: 'Business matters',
        note: 'For founders and companies',
        items: [
          'Company Law',
          'Commercial Contracts',
          'Corporate Advisory',
          'Insolvency and Bankruptcy',
          'MSME Laws and Disputes',
          'Arbitration and Mediation',
          'Debt Recovery',
          'Employment and Labour Law',
          'Business Restructuring',
          'Legal Due Diligence',
          'Regulatory Compliance',
          'Franchise and Distribution Agreements',
          'Joint Ventures',
          'Business Expansion',
          'Legal Retainership',
        ].map(leaf),
      },
    ],
    feature: {
      title: '₹50 · up to 30 minutes',
      body: 'Audio or video, with a Bar Council verified advocate. No obligation to continue.',
      cta: 'See the consultation',
      href: '#consultation',
    },
  },

  {
    label: 'Documentation',
    href: '#services',
    leafHref: '#contact',
    icon: 'file-text',
    blurb:
      'Have a document drafted from scratch, or send us one you have been given and find out what it actually commits you to.',
    columns: [
      {
        heading: 'Drafting',
        note: 'Written for your facts',
        items: [
          'Legal Notices and Replies',
          'Service Agreements',
          'Non-Disclosure Agreements',
          'Employment Agreements',
          "Shareholders' Agreements",
          "Founders' Agreements",
          'Franchise Agreements',
          'Partnership Deeds',
          'Lease and Rent Agreements',
          'Vendor Agreements',
          'Commercial Contracts',
          'Memoranda of Understanding',
          'Arbitration Agreements',
          'Other Documents',
        ].map(leaf),
      },
      {
        heading: 'Review and risk',
        note: 'Upload what you have been sent',
        items: [
          'Risky Clauses',
          'Missing Safeguards',
          'Unfavourable Commercial Terms',
          'Indemnity and Liability Exposure',
          'Termination Provisions',
          'Jurisdiction and Dispute Resolution',
          'Regulatory Concerns',
          'Suggested Modifications',
        ].map(leaf),
      },
    ],
    feature: {
      title: 'Three depths of review',
      body: 'Basic review, comprehensive review, or a review followed by a consultation to talk it through.',
      cta: 'Ask about a review',
      href: '#contact',
    },
  },

  {
    label: 'Startup',
    href: '#services',
    leafHref: '#contact',
    icon: 'rocket',
    blurb:
      'Get the entity, the registrations and the founding paperwork right at the start, while it is still cheap to fix.',
    columns: [
      {
        heading: 'Register the business',
        items: [
          'Private Limited Incorporation',
          'LLP Registration',
          'Partnership Registration',
          'Sole Proprietorship Assistance',
          'Section 8 Company Incorporation',
          'GST Registration',
          'MSME / Udyam Registration',
          'Startup India / DPIIT Recognition',
          'FSSAI Registration',
          'Shops and Establishments',
          'Import Export Code',
        ].map(leaf),
      },
      {
        heading: 'Founding paperwork',
        items: [
          "Founders' Agreements",
          "Shareholders' Agreements",
          'ESOP Documentation',
          'Employment Agreements',
          'Statutory Compliance',
        ].map(leaf),
      },
    ],
    feature: {
      title: 'Build My Startup Legally',
      body: 'Answer a few questions about the business you plan to run and get a list of the services that may apply, for an advocate to review.',
      cta: 'Start the questionnaire',
      href: '#contact',
    },
  },

  {
    label: 'Business growth',
    href: '#services',
    leafHref: '#contact',
    icon: 'trending',
    blurb:
      'Advisory for a business that is already running: expanding, restructuring, chasing money, or keeping disputes from starting.',
    columns: [
      {
        heading: 'Grow and restructure',
        items: [
          'Business Expansion Planning',
          'Restructuring',
          'Cost Optimisation Advisory',
          'Franchise Structuring',
          'Joint Ventures',
          'Vendor and Distributor Agreements',
        ].map(leaf),
      },
      {
        heading: 'Protect and recover',
        items: [
          'Contractual Risk Assessment',
          'Legal Due Diligence',
          'Debt Restructuring',
          'Recovery of Outstanding Dues',
          'Commercial Dispute Prevention',
          'Regulatory Compliance Management',
          'Legal Retainership',
        ].map(leaf),
      },
    ],
    feature: {
      title: 'Legal retainership',
      body: 'A standing arrangement so the questions that come up weekly get answered without a new engagement each time.',
      cta: 'Talk about a retainer',
      href: '#contact',
    },
  },
] as const;

/** Plain links that sit beside the mega menus. */
export const plainNav = [
  { label: 'How it works', href: '#process' },
  { label: 'Our work', href: '#cases' },
  { label: 'FAQs', href: '#faqs' },
] as const;

/**
 * Languages offered for a consultation. The switcher is presentation only —
 * it marks a choice, it does not translate the page. Real localisation needs
 * translated content behind it.
 */
export const languages = [
  { label: 'English', code: 'en' },
  { label: 'हिंदी', code: 'hi' },
  { label: 'मराठी', code: 'mr' },
  { label: 'ગુજરાતી', code: 'gu' },
  { label: 'தமிழ்', code: 'ta' },
  { label: 'বাংলা', code: 'bn' },
] as const;

/** What a caller most often wants sorted out, shown under the hero. */
export const callUses = [
  {
    icon: 'file-check',
    title: 'Check a document',
    body: 'Send the agreement or notice before the call and go through it line by line.',
  },
  {
    icon: 'home',
    title: 'Property and RERA',
    body: 'Title, sale deeds, possession delays and builder disputes, including RERA complaints.',
  },
  {
    icon: 'gavel',
    title: 'Reply to a notice',
    body: 'Work out what the notice actually demands and what your reply should and should not say.',
  },
  {
    icon: 'rocket',
    title: 'Register a business',
    body: 'Pick the right entity and know which registrations you are obliged to hold.',
  },
] as const;
