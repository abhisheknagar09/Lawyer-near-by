/**
 * The four service groups — one source of truth for both the header's mega
 * menus and the detail page each group gets at /services/<slug>/.
 *
 * Every leaf carries a one-line `note`, which the menus leave out and the
 * detail pages show. Nothing here describes an outcome we cannot promise:
 * the notes say what a service covers, not what it will achieve.
 */

export type Leaf = { label: string; slug: string; note: string };

export type MenuColumn = {
  heading: string;
  /** one line under the heading */
  note?: string;
  items: readonly Leaf[];
};

export type MenuGroup = {
  slug: string;
  /** the detail page this group opens */
  page: string;
  label: string;
  /** translation key for the label */
  labelKey: string;
  icon: string;
  tint: 'pink' | 'purple' | 'blue' | 'green' | 'orange';
  /** the panel's left-hand pitch, reused as the page's intro */
  blurb: string;
  /** the detail page's own heading */
  heading: string;
  columns: readonly MenuColumn[];
  /** how this group's work actually runs, three steps */
  steps: readonly { title: string; body: string }[];
  /** highlighted card at the end of the menu panel and on the page */
  feature: { title: string; body: string; cta: string; href: string };
};

const slugify = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const leaf = ([label, note]: readonly [string, string]): Leaf => ({
  label,
  slug: slugify(label),
  note,
});

export const menus: readonly MenuGroup[] = [
  {
    slug: 'consultation',
    page: '/services/consultation/',
    label: 'Consultation',
    labelKey: 'nav.consultation',
    icon: 'phone-call',
    tint: 'pink',
    heading: 'Talk it through before you act',
    blurb:
      'An initial consultation of up to 30 minutes, by audio, video or in person where available — in the language you think in.',
    columns: [
      {
        heading: 'Personal matters',
        note: 'For you and your family',
        items: (
          [
            ['Property and Real Estate', 'Title checks, sale deeds, possession delays and builder disputes.'],
            ['Matrimonial and Family Law', 'Divorce, maintenance, custody and settlement terms.'],
            ['Consumer Disputes', 'Defective goods, deficient service and complaints before consumer fora.'],
            ['Insurance Claims', 'Rejected or short-settled claims, and the grounds to contest them.'],
            ['Criminal Matters', 'FIRs, bail, summons, and what to do before you reply to anything.'],
            ['Civil Disputes', 'Contract, money and property suits — including whether to file at all.'],
            ['Employment and Labour Law', 'Termination, unpaid dues, notice periods and workplace complaints.'],
            ['Banking and Finance', 'Recovery notices, guarantees, and disputes with a bank or lender.'],
            ['Motor Accident Claims', 'Compensation before the tribunal and where the insurer stands.'],
            ['Succession and Inheritance', 'Legal heirship, partition and succession certificates.'],
            ['Landlord and Tenant Disputes', 'Rent, eviction, deposits and what your lease actually says.'],
            ['Recovery of Money', 'Demand notices, suits for recovery and a realistic view of prospects.'],
            ['Cheque Bounce Matters', 'Section 138 notices, the timelines that matter, and defences.'],
            ['Wills and Estate Planning', 'Drafting, registering, and contesting a will.'],
            ['Other Personal Legal Matters', 'Anything that does not sit neatly in the list above.'],
          ] as const
        ).map(leaf),
      },
      {
        heading: 'Business matters',
        note: 'For founders and companies',
        items: (
          [
            ['Company Law', 'Incorporation, board matters, filings and shareholder rights.'],
            ['Commercial Contracts', 'Drafting, negotiating, and reading what you are about to sign.'],
            ['Corporate Advisory', 'The day-to-day legal questions a running business throws up.'],
            ['Insolvency and Bankruptcy', 'IBC proceedings, filing claims, and defending a petition.'],
            ['MSME Laws and Disputes', 'Registration benefits and delayed-payment claims.'],
            ['Arbitration and Mediation', 'Clauses, appointments and conducting the reference.'],
            ['Debt Recovery', 'Notices, suits and summary proceedings to get paid.'],
            ['Employment and Labour Law', 'Contracts, policies, exits and statutory compliance.'],
            ['Business Restructuring', 'Mergers, demergers, conversions and share transfers.'],
            ['Legal Due Diligence', 'What a buyer, investor or lender will find — before they do.'],
            ['Regulatory Compliance', 'Which licences and filings your business is obliged to hold.'],
            ['Franchise and Distribution Agreements', 'Territory, term, royalties and how either side exits.'],
            ['Joint Ventures', 'Structure, control, deadlock, and getting out.'],
            ['Business Expansion', 'New states, new entities, and the approvals each one needs.'],
            ['Legal Retainership', 'Standing counsel for the questions that come up weekly.'],
          ] as const
        ).map(leaf),
      },
    ],
    steps: [
      { title: 'Tell us the matter', body: 'A short description and any papers you already have.' },
      { title: 'Call now or schedule', body: 'Pick a time; we confirm an advocate who works in that area.' },
      { title: 'Talk it through', body: 'Up to 30 minutes, ending with where you stand and what each option costs.' },
    ],
    feature: {
      title: '₹50 · up to 30 minutes',
      body: 'Audio or video, with a Bar Council verified advocate. No obligation to continue.',
      cta: 'See the consultation',
      href: '/#consultation',
    },
  },

  {
    slug: 'documentation',
    page: '/services/documentation/',
    label: 'Documentation',
    labelKey: 'nav.documentation',
    icon: 'file-text',
    tint: 'purple',
    heading: 'Get it drafted, or find out what it commits you to',
    blurb:
      'Have a document drafted from scratch, or send us one you have been given and find out what it actually commits you to.',
    columns: [
      {
        heading: 'Drafting',
        note: 'Written for your facts',
        items: (
          [
            ['Legal Notices and Replies', 'Say exactly what the law requires, and nothing that works against you.'],
            ['Service Agreements', 'Scope, payment, liability and termination for services you buy or provide.'],
            ['Non-Disclosure Agreements', 'What is confidential, for how long, and what happens if it leaks.'],
            ['Employment Agreements', 'Role, pay, notice, confidentiality and post-exit restraints.'],
            ["Shareholders' Agreements", 'Control, share transfers, deadlock and exit between owners.'],
            ["Founders' Agreements", 'Equity, vesting, roles, and what happens if a founder leaves.'],
            ['Franchise Agreements', 'Brand use, territory, fees, standards and renewal.'],
            ['Partnership Deeds', 'Capital, profit shares, duties and dissolution.'],
            ['Lease and Rent Agreements', 'Term, rent, deposit, repairs and how either side gets out.'],
            ['Vendor Agreements', 'Delivery, quality, payment terms and what counts as breach.'],
            ['Commercial Contracts', 'Any bespoke agreement your transaction actually needs.'],
            ['Memoranda of Understanding', 'Recording intent without accidentally binding yourself.'],
            ['Arbitration Agreements', 'Seat, rules, number of arbitrators and scope of reference.'],
            ['Other Documents', 'Affidavits, undertakings, authorisations and the rest.'],
          ] as const
        ).map(leaf),
      },
      {
        heading: 'Review and risk',
        note: 'Send us what you have been given',
        items: (
          [
            ['Risky Clauses', 'Terms that quietly shift the burden onto you.'],
            ['Missing Safeguards', 'Protections a document of this kind would normally carry.'],
            ['Unfavourable Commercial Terms', 'Payment, pricing and penalty terms worth renegotiating.'],
            ['Indemnity and Liability Exposure', 'How much you could be made to pay, and in what circumstances.'],
            ['Termination Provisions', 'How either side ends it, on what notice, and at what cost.'],
            ['Jurisdiction and Dispute Resolution', 'Where a dispute would be heard, and under whose rules.'],
            ['Regulatory Concerns', 'Clauses that sit badly with the law that applies to you.'],
            ['Suggested Modifications', 'Specific redrafts, not just a list of problems.'],
          ] as const
        ).map(leaf),
      },
    ],
    steps: [
      { title: 'Send the document', body: 'Or tell us what you need drafted and for what transaction.' },
      { title: 'We read it properly', body: 'Clause by clause, against the law that applies and the deal you described.' },
      { title: 'You get it marked up', body: 'Findings in plain language, with suggested wording where it should change.' },
    ],
    feature: {
      title: 'Three depths of review',
      body: 'Basic review, comprehensive review, or a review followed by a consultation to talk it through.',
      cta: 'Ask about a review',
      href: '#contact',
    },
  },

  {
    slug: 'startup',
    page: '/services/startup/',
    label: 'Startup',
    labelKey: 'nav.startup',
    icon: 'rocket',
    tint: 'blue',
    heading: 'Set the business up right, while it is still cheap to fix',
    blurb:
      'Get the entity, the registrations and the founding paperwork right at the start, while it is still cheap to fix.',
    columns: [
      {
        heading: 'Register the business',
        note: 'Entity and licences',
        items: (
          [
            ['Private Limited Incorporation', 'The usual choice for a company that intends to raise money.'],
            ['LLP Registration', 'Partnership flexibility with limited liability.'],
            ['Partnership Registration', 'A registered firm and a deed that says who owes what.'],
            ['Sole Proprietorship Assistance', 'The registrations a one-person business still has to hold.'],
            ['Section 8 Company Incorporation', 'Not-for-profit companies and the compliance that follows.'],
            ['GST Registration', 'When you are obliged to register, and getting it done.'],
            ['MSME / Udyam Registration', 'Recognition, and the benefits that come with it.'],
            ['Startup India / DPIIT Recognition', 'Eligibility, and the application itself.'],
            ['FSSAI Registration', 'Licensing for anyone who handles food.'],
            ['Shops and Establishments', 'State registration for your premises and employees.'],
            ['Import Export Code', 'The IEC you need before trading across a border.'],
          ] as const
        ).map(leaf),
      },
      {
        heading: 'Founding paperwork',
        note: 'Agreed while everyone is still friendly',
        items: (
          [
            ["Founders' Agreements", 'Equity, vesting, roles, and what happens if someone leaves.'],
            ["Shareholders' Agreements", 'Investor rights, share transfers and control.'],
            ['ESOP Documentation', 'Pool size, grants, vesting and exercise.'],
            ['Employment Agreements', 'Contracts for your first hires.'],
            ['Statutory Compliance', 'The filings and registers a new entity must keep up.'],
          ] as const
        ).map(leaf),
      },
    ],
    steps: [
      { title: 'Describe the business', body: 'What you intend to do, where, and who the founders are.' },
      { title: 'We map what applies', body: 'Entity type, registrations and the paperwork your plan actually requires.' },
      { title: 'An advocate reviews it', body: 'Before anything is filed, so you are not registering the wrong thing.' },
    ],
    feature: {
      title: 'Build My Startup Legally',
      body: 'Answer a few questions about the business you plan to run and get a list of the services that may apply, for an advocate to review.',
      cta: 'Ask about the questionnaire',
      href: '#contact',
    },
  },

  {
    slug: 'business-growth',
    page: '/services/business-growth/',
    label: 'Business growth',
    labelKey: 'nav.growth',
    icon: 'trending',
    tint: 'green',
    heading: 'Advisory for a business that is already running',
    blurb:
      'Advisory for a business that is already running: expanding, restructuring, chasing money, or keeping disputes from starting.',
    columns: [
      {
        heading: 'Grow and restructure',
        note: 'Changing shape without breaking anything',
        items: (
          [
            ['Business Expansion Planning', 'The legal shape of a new branch, state or entity.'],
            ['Restructuring', 'Mergers, demergers, conversions and group reorganisation.'],
            ['Cost Optimisation Advisory', 'Contracts and structures that quietly cost you money.'],
            ['Franchise Structuring', 'Turning a working business into one others can run.'],
            ['Joint Ventures', 'Partnering without losing control of your own company.'],
            ['Vendor and Distributor Agreements', 'Terms that still hold in a bad quarter.'],
          ] as const
        ).map(leaf),
      },
      {
        heading: 'Protect and recover',
        note: 'Before it becomes a dispute',
        items: (
          [
            ['Contractual Risk Assessment', 'What your current contracts actually expose you to.'],
            ['Legal Due Diligence', 'The review a buyer, investor or lender will run on you.'],
            ['Debt Restructuring', 'Renegotiating what you owe before it becomes a default.'],
            ['Recovery of Outstanding Dues', 'Notices and proceedings to get paid.'],
            ['Commercial Dispute Prevention', 'Fixing the clauses that disputes usually start from.'],
            ['Regulatory Compliance Management', 'Keeping licences, filings and registers current.'],
            ['Legal Retainership', 'Ongoing counsel on a standing arrangement.'],
          ] as const
        ).map(leaf),
      },
    ],
    steps: [
      { title: 'Tell us where you are', body: 'What the business does now, and what you are trying to change.' },
      { title: 'We look at the papers', body: 'Contracts, filings and structure, to see what is actually in the way.' },
      { title: 'You get a plan', body: 'What to fix first, what it involves, and what each step would cost.' },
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
  { label: 'How it works', href: '/#process', key: 'nav.how' },
  { label: 'Our work', href: '/#cases', key: 'nav.work' },
  { label: 'FAQs', href: '/#faqs', key: 'nav.faqs' },
] as const;

/**
 * Languages offered for a consultation. The switcher swaps the page copy for
 * the matching dictionary in src/data/i18n.ts.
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
