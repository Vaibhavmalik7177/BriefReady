import {
  AnalysisResult,
  BriefChangeEntry,
  ChecklistItem,
  ClientQuestion,
  ProjectType,
  RequirementItem,
  VagueTerm,
} from '../types/brief';

export const EXAMPLE_REQUEST =
  "Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments, doctor profiles, and an appointment booking form. We'll share the clinic photos and text soon. Keep it simple and mobile-friendly.";

export const MULTI_TURN_CONFLICT_REQUEST =
  "Msg 1 (Mon 10:15am): Hey! We need a simple one-page website for our boutique hotel launch. Target launch is Friday May 22 and our review call is on the 30th. Budget is $3,500.\nMsg 2 (Tue 4:40pm): Actually, quick update — our review date moved to the 24th and we need the full launch shifted to Wednesday morning May 20 instead. Also please add a multi-page room booking portal with Stripe payments and guest accounts. Budget is now $2,200 max.";

export const BRANDING_REQUEST =
  "Hi team, we're rebranding our organic coffee roastery and need a fresh logo, colour palette, and typography system ASAP. Keep it clean and memorable — we'll send inspiration links soon.";

export interface SamplePrompt {
  id: string;
  label: string;
  text: string;
}

export const SAMPLE_REQUESTS: SamplePrompt[] = [
  {
    id: 'dental',
    label: 'Dental Clinic Website',
    text: EXAMPLE_REQUEST,
  },
  {
    id: 'multi-turn-conflict',
    label: 'Multi-Turn Thread (Conflicts)',
    text: MULTI_TURN_CONFLICT_REQUEST,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Store',
    text: "Hi team, we want to launch an online store for our handmade ceramics studio ASAP. It needs a home page, product catalog, shopping cart, and a clean about us page. Keep it minimal and mobile-friendly — we'll share product photography and descriptions soon.",
  },
  {
    id: 'branding-pack',
    label: 'Branding & Identity',
    text: BRANDING_REQUEST,
  },
];

export const LANDING_SUGGESTIONS: SamplePrompt[] = [
  {
    id: 'suggest-dental',
    label: 'Try: Dental clinic site',
    text: EXAMPLE_REQUEST,
  },
  {
    id: 'suggest-conflict',
    label: 'Try: Multi-turn conflict thread',
    text: MULTI_TURN_CONFLICT_REQUEST,
  },
  {
    id: 'suggest-mobile-payments',
    label: 'Try: Mobile app with payments',
    text: "Hey! Looking to launch a sleek mobile app with payments for our fitness coaching studio ASAP. It should have user accounts, online booking, Stripe payments, and a simple dashboard. Keep it user-friendly — we'll share branding soon.",
  },
];

const TBC = 'To be confirmed';

export const PROJECT_TYPE_OPTIONS: ProjectType[] = [
  'Website',
  'E-Commerce',
  'Mobile App',
  'Branding',
  'Dashboard',
  'Content & Marketing',
];

export const DOMAIN_MISSING_RULES: Record<
  ProjectType,
  Array<{
    detectRegex: RegExp;
    category: string;
    ruleLabel: string;
    point: string;
    checklistText: string;
    questionCategory: string;
    questionText: string;
  }>
> = {
  Website: [
    {
      detectRegex: /\b(domain|hosting|vercel|netlify|aws|wordpress|webflow|squarespace|wix|server|dns)\b/i,
      category: 'Hosting & Domain',
      ruleLabel: 'Domain, hosting & DNS ownership',
      point: 'Domain ownership, web hosting provider, and SSL/email setup responsibilities are unspecified.',
      checklistText: 'Confirm domain DNS, SSL certificate, and production hosting setup',
      questionCategory: 'Hosting & Domain',
      questionText: 'Do you already own a domain name and hosting provider, or should we include domain & hosting setup?',
    },
    {
      detectRegex: /\b(cms|wordpress|webflow|sanity|contentful|edit\s+content|self[- ]manage)\b/i,
      category: 'Platform & CMS',
      ruleLabel: 'CMS & post-launch editing needs',
      point: 'Not stated whether your team needs a CMS to edit pages and text after launch.',
      checklistText: 'Confirm CMS / content editing requirements prior to build',
      questionCategory: 'Technical',
      questionText: 'Do you need a CMS to update text and photos yourselves after launch, or is a static site preferred?',
    },
  ],
  'E-Commerce': [
    {
      detectRegex: /\b(stripe|paypal|razorpay|shopify\s+payments|square|checkout\s+provider|payment\s+gateway)\b/i,
      category: 'Commerce & Payments',
      ruleLabel: 'Payment gateway & payout provider',
      point: 'Payment gateway (e.g., Stripe, PayPal, Razorpay) and supported currencies are not specified.',
      checklistText: 'Confirm and configure payment gateway, currencies, and test checkout',
      questionCategory: 'Payments',
      questionText: 'Which payment gateway (e.g., Stripe, PayPal, Razorpay) and currencies do you need at checkout?',
    },
    {
      detectRegex: /\b(shipping|delivery\s+zones?|tax|vat|gst|fulfilment|fulfillment|sku|variants?|inventory)\b/i,
      category: 'Commerce & Payments',
      ruleLabel: 'Shipping zones, tax rules & SKU count',
      point: 'Product SKU/variant count, shipping zones, and tax calculation rules are missing.',
      checklistText: 'Define product catalog size, variants, shipping rates, and tax rules',
      questionCategory: 'Scope',
      questionText: 'Roughly how many products/SKUs will launch initially, and what shipping regions & tax rules apply?',
    },
  ],
  'Mobile App': [
    {
      detectRegex: /\b(ios|android|iphone|ipad|app\s+store|play\s+store|react\s+native|flutter|cross[- ]platform)\b/i,
      category: 'Platform & Stores',
      ruleLabel: 'Target OS (iOS / Android) & store accounts',
      point: 'Target mobile platforms (iOS, Android, or both) and App Store / Google Play developer accounts are unspecified.',
      checklistText: 'Confirm iOS/Android target platforms and developer store account access',
      questionCategory: 'Technical',
      questionText: 'Are we targeting iOS, Android, or both — and do you already have Apple App Store and Google Play developer accounts?',
    },
    {
      detectRegex: /\b(push\s+notifications?|offline|biometric|face\s*id|backend\s+api|firebase|supabase)\b/i,
      category: 'Technical & Auth',
      ruleLabel: 'Push notifications, offline mode & backend API',
      point: 'Push notifications, offline sync behaviour, and backend API hosting requirements are not stated.',
      checklistText: 'Confirm authentication flow, push notification triggers, and backend API',
      questionCategory: 'Integrations',
      questionText: 'Does the app need push notifications or offline mode, and is there an existing backend API we should connect to?',
    },
  ],
  Branding: [
    {
      detectRegex: /\b(svg|eps|ai\s+files?|pdf|png|print|cmyk|pantone|rgb|vector|source\s+files?)\b/i,
      category: 'File Formats & Print',
      ruleLabel: 'Print vs. digital & deliverable file formats',
      point: 'Required deliverable file formats (SVG, AI/EPS, PDF, PNG) and print vs. digital colour profiles (CMYK/Pantone vs. RGB) are unspecified.',
      checklistText: 'Confirm required brand file formats (SVG, EPS/AI, PDF, PNG) & CMYK/RGB specs',
      questionCategory: 'Deliverables',
      questionText: 'Will these brand assets be used for print packaging as well as digital, and which file formats (SVG, AI/EPS, PDF, PNG) do you need?',
    },
    {
      detectRegex: /\b(concepts?|revisions?|rounds?|font\s+licen[cs]e|brand\s+book|style\s+guide)\b/i,
      category: 'Acceptance & Budget',
      ruleLabel: 'Logo concepts, font licensing & revision rounds',
      point: 'Number of initial brand concepts, revision rounds, and commercial font licensing responsibility are not defined.',
      checklistText: 'Agree concept count, revision rounds, and font licensing ownership',
      questionCategory: 'Sign-off',
      questionText: 'How many initial logo/identity concepts and revision rounds do you expect, and is commercial font licensing separate?',
    },
  ],
  Dashboard: [
    {
      detectRegex: /\b(api|csv|sql|database|postgres|snowflake|bigquery|webhook|data\s+source|json)\b/i,
      category: 'Integrations',
      ruleLabel: 'Data sources & API/CSV schemas',
      point: 'Underlying data sources, API endpoints, and refresh cadence (real-time vs. scheduled) are unspecified.',
      checklistText: 'Audit data sources, API/CSV schemas, and refresh interval requirements',
      questionCategory: 'Integrations',
      questionText: 'Where will the dashboard pull its data from (API, database, CSV upload), and does it need real-time updates or scheduled refreshes?',
    },
    {
      detectRegex: /\b(rbac|roles?|permissions?|admin\s+only|read[- ]only|multi[- ]tenant|sso|export\s+csv|export\s+pdf)\b/i,
      category: 'Data & Permissions',
      ruleLabel: 'User roles (RBAC) & export formats',
      point: 'User permission levels (Admin vs. Viewer), authentication method, and report export formats (CSV/PDF) are missing.',
      checklistText: 'Define user role permissions (RBAC), authentication, and CSV/PDF export needs',
      questionCategory: 'Technical',
      questionText: 'What user roles/permissions are needed (e.g., Admin, Manager, Viewer), and do users need CSV or PDF report exports?',
    },
  ],
  'Content & Marketing': [
    {
      detectRegex: /\b(audience|persona|tone\s+of\s+voice|brand\s+voice|word\s+count|seo\s+keywords?|cta)\b/i,
      category: 'Content & Strategy',
      ruleLabel: 'Target audience, tone & SEO/CTA goals',
      point: 'Target audience persona, brand tone of voice, word-count expectations, and SEO/CTA goals are unspecified.',
      checklistText: 'Confirm target audience, tone of voice, word counts, and primary CTAs',
      questionCategory: 'Content',
      questionText: 'Who is the primary target audience, what tone of voice should we use, and are there specific SEO keywords or CTAs to prioritise?',
    },
    {
      detectRegex: /\b(publish|cms|mailchimp|hubspot|klaviyo|schedule|cadence|per\s+week|approval)\b/i,
      category: 'Workflow & Publishing',
      ruleLabel: 'Publishing cadence & editorial approval',
      point: 'Publishing channels, delivery cadence, and editorial approval workflow are not specified.',
      checklistText: 'Confirm publishing channels, schedule cadence, and editorial sign-off flow',
      questionCategory: 'Sign-off',
      questionText: 'Which platforms will we deliver or publish into, and who handles final editorial approval?',
    },
  ],
};

function isTbc(v: string): boolean {
  const n = v.trim().toLowerCase();
  return !n || n === 'to be confirmed' || n === 'tbc' || n === 'tbd';
}

export function detectProjectType(text: string): ProjectType {
  const s = text.toLowerCase();
  if (
    /\b(e-?commerce|online store|shopify|woocommerce|shopping cart|checkout|payment gateway|sku|product catalog)\b/i.test(
      s
    )
  ) {
    return 'E-Commerce';
  }
  if (
    /\b(mobile app|ios|android|react native|flutter|app store|play store|push notifications)\b/i.test(
      s
    )
  ) {
    return 'Mobile App';
  }
  if (
    /\b(rebrand|brand(?:ing)?|logo|brand identity|visual identity|brand guidelines|colour palette|color palette|typography|packaging|stationery)\b/i.test(
      s
    )
  ) {
    return 'Branding';
  }
  if (
    /\b(dashboard|admin panel|analytics portal|kpi|reporting tool|crm portal|data visualization|metrics board)\b/i.test(
      s
    )
  ) {
    return 'Dashboard';
  }
  if (
    /\b(blog posts?|copywriting|content calendar|newsletter|social media|ad copy|email campaign|seo articles?|content strategy|marketing campaign)\b/i.test(
      s
    )
  ) {
    return 'Content & Marketing';
  }
  return 'Website';
}

function buildDentalClinicMock(): AnalysisResult {
  const projectType: ProjectType = 'Website';
  return {
    projectTitle: 'Dental Clinic Website',
    projectType,
    domainRulesApplied: DOMAIN_MISSING_RULES[projectType].map((r) => r.ruleLabel),
    version: 1,
    changeLog: [],
    items: [
      {
        id: 'item-1',
        label: 'Confirmed',
        category: 'Pages & Structure',
        point: 'Include a home page introducing the dental clinic and core services.',
        quote: 'home page',
      },
      {
        id: 'item-2',
        label: 'Confirmed',
        category: 'Pages & Structure',
        point: 'Include a dedicated list of dental treatments offered by the clinic.',
        quote: 'list of treatments',
      },
      {
        id: 'item-3',
        label: 'Confirmed',
        category: 'Pages & Structure',
        point: 'Include doctor profiles showcasing clinic practitioners.',
        quote: 'doctor profiles',
      },
      {
        id: 'item-4',
        label: 'Confirmed',
        category: 'Functionality',
        point: 'Include an online appointment booking form for prospective patients.',
        quote: 'appointment booking form',
      },
      {
        id: 'item-5',
        label: 'Confirmed',
        category: 'Responsiveness',
        point: 'Ensure the website works smoothly on mobile phones and tablets.',
        quote: 'mobile-friendly',
      },
      {
        id: 'item-6',
        label: 'Unclear',
        category: 'Visual Design',
        point: 'Visual direction is subjective — no brand colours, fonts, or reference websites provided.',
        quote: 'modern website',
        reason: '"modern" is subjective and can mean clinical minimalism, warm photography, or bold typography without reference sites.',
      },
      {
        id: 'item-7',
        label: 'Unclear',
        category: 'Timeline',
        point: 'Urgent launch expectation stated without a specific calendar deadline.',
        quote: 'ASAP',
        reason: '"ASAP" gives no concrete target date or milestone, making sprint planning and handoff scheduling impossible.',
      },
      {
        id: 'item-8',
        label: 'Unclear',
        category: 'Content Delivery',
        point: 'Client plans to provide clinic photos and written copy, but no handover date is agreed.',
        quote: "We'll share the clinic photos and text soon.",
        reason: '"soon" is open-ended; late photography or treatment descriptions will block design sign-off and launch.',
      },
      {
        id: 'item-9',
        label: 'Unclear',
        category: 'Scope & UX',
        point: 'Simplicity preference is ambiguous — unclear if this limits page count, animations, or booking steps.',
        quote: 'Keep it simple',
        reason: '"simple" could mean a single scrolling page, minimal navigation, or fewer form fields — needs confirmation.',
      },
      {
        id: 'item-10',
        label: 'Missing',
        category: 'Integrations',
        point: 'Booking form destination not defined (email notification vs. live clinic calendar or practice management software).',
        quote: null,
      },
      {
        id: 'item-11',
        label: 'Missing',
        category: 'Hosting & Domain',
        point: 'Domain ownership, web hosting provider, and SSL/email setup responsibilities are unspecified.',
        quote: null,
      },
      {
        id: 'item-12',
        label: 'Missing',
        category: 'Brand Assets',
        point: 'Existing clinic logo, brand guidelines, and number of doctors/treatments are not mentioned.',
        quote: null,
      },
      {
        id: 'item-13',
        label: 'Missing',
        category: 'Acceptance & Budget',
        point: 'Approval stakeholders, revision limit, and budget expectations are not included.',
        quote: null,
      },
    ],
    vagueTerms: [
      {
        term: 'modern',
        quote: 'modern website',
        reason: 'Subjective aesthetic label with no brand palette, typography, or reference sites.',
      },
      {
        term: 'ASAP',
        quote: 'ASAP',
        reason: 'Signals urgency without defining an actual target launch date.',
      },
      {
        term: 'soon',
        quote: 'soon',
        reason: 'Unscheduled content handover that can stall design and development.',
      },
      {
        term: 'simple',
        quote: 'Keep it simple',
        reason: 'Unclear whether this refers to layout minimalism, fewer pages, or lightweight features.',
      },
    ],
    brief: {
      title: 'Dental Clinic Website',
      confirmedScope:
        'Responsive dental clinic website featuring a Home page, Treatments list, Doctor Profiles section, and an online Appointment Booking Form optimised for mobile devices.',
      visualDesign: TBC,
      targetLaunchDate: TBC,
      contentDeadline: TBC,
      hostingAndIntegrations: TBC,
      definitionOfDone:
        'All four core sections live on mobile and desktop, appointment booking submissions tested end-to-end, clinic-supplied photos and copy published, and client sign-off completed.',
    },
    checklist: [
      {
        id: 'chk-1',
        text: 'Design & build responsive Home page with clear clinic overview and primary booking CTA',
        done: false,
        tbc: false,
      },
      {
        id: 'chk-2',
        text: 'Build Treatments list page/section detailing dental services',
        done: false,
        tbc: false,
      },
      {
        id: 'chk-3',
        text: 'Build Doctor Profiles section with headshots, qualifications, and bios',
        done: false,
        tbc: false,
      },
      {
        id: 'chk-4',
        text: 'Implement mobile-friendly Appointment Booking Form with confirmation state',
        done: false,
        tbc: false,
      },
      {
        id: 'chk-5',
        text: 'Connect booking form notifications or clinic calendar integration',
        done: false,
        tbc: true,
      },
      {
        id: 'chk-6',
        text: 'Receive final clinic photography, logo files, and treatment copy',
        done: false,
        tbc: true,
      },
      {
        id: 'chk-7',
        text: 'Configure domain DNS, SSL certificate, and production hosting deployment',
        done: false,
        tbc: true,
      },
    ],
    questions: [
      {
        id: 'q-1',
        priority: 1,
        category: 'Timeline',
        text: 'What exact target launch date are you aiming for, and is there a specific event or campaign driving the ASAP timeline?',
      },
      {
        id: 'q-2',
        priority: 2,
        category: 'Integrations',
        text: 'Should the appointment booking form send an email request to reception, or does it need to sync with an existing dental booking/calendar system?',
      },
      {
        id: 'q-3',
        priority: 3,
        category: 'Content',
        text: 'By what date can you share the final clinic photos, written treatment descriptions, and doctor bios (and roughly how many treatments and doctors will be listed)?',
      },
      {
        id: 'q-4',
        priority: 4,
        category: 'Visual Design',
        text: 'Do you have an existing logo or brand colours, and could you share 2–3 websites whose "modern" and "simple" style you like?',
      },
      {
        id: 'q-5',
        priority: 5,
        category: 'Hosting & Domain',
        text: 'Do you already own a domain name and hosting account, or should we include domain setup and managed hosting in our scope?',
      },
    ],
  };
}

/* ---------- Contradiction detection helpers for offline mode ---------- */
interface DetectedConflict {
  conflictType: string;
  category: string;
  point: string;
  earlierQuote: string;
  latestQuote: string;
  reason: string;
  questionCategory: string;
  questionText: string;
}

function detectThreadContradictions(text: string): DetectedConflict[] {
  const conflicts: DetectedConflict[] = [];

  // 1. Date / Deadline / Review date shifts
  const dateMatches = Array.from(
    text.matchAll(
      /\b(?:(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?:\s+(?:morning|afternoon|evening))?(?:\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2})?|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2}(?:st|nd|rd|th)?|the\s+\d{1,2}(?:st|nd|rd|th)|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|next\s+week|this\s+week|end\s+of\s+(?:week|month))\b/gi
    )
  ).map((m) => ({ quote: m[0], index: m.index ?? 0 }));

  // Check if review date shifted (e.g., "on the 30th" vs "to the 24th") or launch shifted (e.g., "Friday May 22" vs "Wednesday morning May 20")
  if (dateMatches.length >= 2) {
    // Pair review dates vs launch dates cleanly, or first vs last distinct date
    const reviewMatches = Array.from(
      text.matchAll(/(?:review(?:\s+call|\s+date)?[^.\n]{0,45}?(?:the\s+\d{1,2}(?:st|nd|rd|th)|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}|\b(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*\b))/gi)
    );
    if (reviewMatches.length >= 2) {
      const earlier = reviewMatches[0][0].trim();
      const latest = reviewMatches[reviewMatches.length - 1][0].trim();
      if (earlier.toLowerCase() !== latest.toLowerCase()) {
        conflicts.push({
          conflictType: 'Review Date Shift',
          category: 'Timeline Conflict',
          point: 'Conflicting review dates appear across the thread and need confirmation.',
          earlierQuote: earlier,
          latestQuote: latest,
          reason: 'Review milestone shifted mid-thread; confirming the active review date prevents missed feedback.',
          questionCategory: 'Timeline',
          questionText: `Just to confirm the review milestone — should we plan for "${latest}" instead of "${earlier}"?`,
        });
      }
    }

    // Launch / delivery date shift
    const launchMatches = dateMatches.filter(
      (d) => !conflicts.some((c) => c.earlierQuote.includes(d.quote) || c.latestQuote.includes(d.quote))
    );
    if (launchMatches.length >= 2) {
      const first = launchMatches[0];
      const last = launchMatches[launchMatches.length - 1];
      if (first.quote.toLowerCase() !== last.quote.toLowerCase()) {
        conflicts.push({
          conflictType: 'Deadline Shift',
          category: 'Timeline Conflict',
          point: 'Multiple conflicting delivery/launch dates appear in the message thread.',
          earlierQuote: first.quote,
          latestQuote: last.quote,
          reason: 'Target deadline shifted mid-thread; both dates are flagged instead of assuming the final date automatically.',
          questionCategory: 'Timeline',
          questionText: `Could you confirm which target launch date stands: "${first.quote}" or "${last.quote}"?`,
        });
      }
    }
  }

  // 2. Budget conflicts ($3,500 vs $2,200, £2k vs £1k, etc.)
  const budgetMatches = Array.from(
    text.matchAll(/(?:[$£€]\s?\d[\d,]*(?:\.\d+)?(?:\s?[kKmM]\b)?|\b\d[\d,]*(?:\.\d+)?\s?(?:usd|eur|gbp|inr)\b)/gi)
  ).map((m) => m[0].trim());
  const uniqueBudgets = Array.from(new Set(budgetMatches.map((b) => b.toLowerCase())));
  if (uniqueBudgets.length >= 2) {
    const earlier = budgetMatches[0];
    const latest = budgetMatches[budgetMatches.length - 1];
    conflicts.push({
      conflictType: 'Budget Revision',
      category: 'Budget Conflict',
      point: 'Client revised the stated budget mid-thread alongside scope changes.',
      earlierQuote: earlier,
      latestQuote: latest,
      reason: 'Budget figure changed between messages; scope and deliverables need alignment with the confirmed budget.',
      questionCategory: 'Budget',
      questionText: `We noticed two budget figures ("${earlier}" and "${latest}"). Which budget cap applies to Phase 1?`,
    });
  }

  // 3. Scope contradictions (e.g., "one-page" / "simple" vs "multi-page" / "booking portal" / "user accounts")
  const simpleScopeMatch = text.match(
    /\b(?:one[- ]page\s+\w+|single[- ]page\s+\w+|simple\s+one[- ]page\s+\w+|keep\s+it\s+simple|no\s+login\s+needed)\b/i
  );
  const expandedScopeMatch = text.match(
    /\b(?:multi[- ]page[^.\n,;]{0,40}|also\s+(?:please\s+)?add[^.\n]{0,55}|actually[^.\n]{0,20}add[^.\n]{0,55}|guest\s+accounts?|full\s+e-?commerce|client\s+portal)\b/i
  );
  if (simpleScopeMatch && expandedScopeMatch) {
    conflicts.push({
      conflictType: 'Scope Expansion Conflict',
      category: 'Scope Conflict',
      point: 'Mid-thread feature additions conflict with the initial simplified / single-page scope constraint.',
      earlierQuote: simpleScopeMatch[0].trim(),
      latestQuote: expandedScopeMatch[0].trim(),
      reason: 'Earlier scope requested a simplified build, while a later message added multi-page/portal features.',
      questionCategory: 'Scope',
      questionText: `Since "${expandedScopeMatch[0].trim()}" expands beyond "${simpleScopeMatch[0].trim()}", should all new additions be included in Phase 1 or split into Phase 2?`,
    });
  }

  return conflicts;
}

interface VaguePattern {
  regex: RegExp;
  category: string;
  reason: string;
  point: string;
  questionCategory: string;
  question: string;
}

const VAGUE_PATTERNS: VaguePattern[] = [
  {
    regex: /\b(asap|urgent|urgently|right away|immediately|as soon as possible|rush)\b/i,
    category: 'Timeline',
    reason: 'Expresses urgency without giving a concrete launch date or milestone.',
    point: 'Urgent delivery requested without a confirmed calendar deadline.',
    questionCategory: 'Timeline',
    question: 'What exact target launch date are you working toward, and are there any fixed external deadlines?',
  },
  {
    regex: /\b(soon|shortly|in a bit|later|eventually|next week-ish|sometime)\b/i,
    category: 'Content Delivery',
    reason: 'Open-ended timeframe makes it difficult to lock design and build schedules.',
    point: 'Deliverables or client inputs promised on an unscheduled timeframe.',
    questionCategory: 'Content',
    question: 'By which specific date will final copy, photos, and assets be delivered so we can protect the launch schedule?',
  },
  {
    regex: /\b(modern|sleek|fresh|cool|clean|nice|pretty|attractive|eye-catching|stunning|professional|memorable)\b/i,
    category: 'Visual Design',
    reason: 'Subjective aesthetic descriptor with no brand colours, typography, or visual references.',
    point: 'Visual direction relies on subjective style wording rather than concrete references.',
    questionCategory: 'Visual Design',
    question: 'Do you have brand guidelines or 2–3 reference websites/apps that capture the visual direction you have in mind?',
  },
  {
    regex: /\b(simple|minimal|minimalist|basic|lightweight|easy|straightforward)\b/i,
    category: 'Scope & UX',
    reason: 'Ambiguous scope cue — unclear whether this limits page count, visual styling, or feature depth.',
    point: 'Simplicity preference needs clear boundaries on page count and feature depth.',
    questionCategory: 'Scope',
    question: 'When you say simple, do you prefer fewer pages/screens, minimal visual styling, or streamlined functionality?',
  },
  {
    regex: /\b(fast|quick|quickly|speedy)\b/i,
    category: 'Performance / Timeline',
    reason: 'Unclear whether this refers to delivery turnaround time or page-load performance targets.',
    point: 'Speed expectation stated without defining turnaround date or performance benchmark.',
    questionCategory: 'Timeline',
    question: 'Could you clarify whether speed refers to a specific delivery date, page-load performance goals, or both?',
  },
  {
    regex: /\b(affordable|cheap|budget-friendly|reasonable price|not too expensive)\b/i,
    category: 'Budget',
    reason: 'Relative pricing language with no numeric budget range.',
    point: 'Cost sensitivity mentioned without an explicit budget range.',
    questionCategory: 'Budget',
    question: 'What budget range have you allocated for this project so we can tailor scope and priorities accordingly?',
  },
  {
    regex: /\b(user-friendly|intuitive|engaging|seamless|smooth)\b/i,
    category: 'User Experience',
    reason: 'Broad UX goal that needs measurable user journeys or acceptance criteria.',
    point: 'UX quality goal stated without specifying primary user flows or accessibility needs.',
    questionCategory: 'Scope',
    question: 'What are the top 1–2 actions visitors must complete effortlessly on the site or app?',
  },
  {
    regex: /\b(etc\.?|and more|and stuff|something like|a few|some|maybe|probably)\b/i,
    category: 'Scope Boundaries',
    reason: 'Open-ended phrasing leaves feature count and deliverables undefined.',
    point: 'Open-ended scope wording could cause unexpected feature additions later.',
    questionCategory: 'Scope',
    question: 'Could you share the complete list of must-have pages or features for Phase 1 so nothing is left open-ended?',
  },
];

interface FeaturePattern {
  regex: RegExp;
  category: string;
  summarize: (match: string) => string;
  deliverable: (match: string) => string;
}

const FEATURE_PATTERNS: FeaturePattern[] = [
  {
    regex: /\b(home\s*page|landing\s*page|homepage)\b/i,
    category: 'Pages & Structure',
    summarize: (m) => `Include a dedicated ${m.toLowerCase()} introducing the core offering.`,
    deliverable: (m) => `Design & build responsive ${m}`,
  },
  {
    regex: /\b(about(?:\s+us)?\s*page|company\s+overview|our\s+story)\b/i,
    category: 'Pages & Structure',
    summarize: (m) => `Include an "${m}" section detailing background and credibility.`,
    deliverable: (m) => `Build ${m} with brand story and key highlights`,
  },
  {
    regex: /\b(contact\s*(?:us\s*)?(?:page|form)|inquiry\s*form|lead\s*form)\b/i,
    category: 'Functionality',
    summarize: (m) => `Provide a working ${m.toLowerCase()} for incoming customer enquiries.`,
    deliverable: (m) => `Implement ${m} with validation and email confirmation`,
  },
  {
    regex: /\b(appointment\s+booking\s+form|booking\s+(?:form|system|page|portal)|online\s+booking|scheduling|reservation(?:s)?)\b/i,
    category: 'Functionality',
    summarize: (m) => `Support customer requests via ${m.toLowerCase()}.`,
    deliverable: (m) => `Build ${m} workflow with confirmation feedback`,
  },
  {
    regex: /\b(list\s+of\s+[\w\s]{3,28}|services\s*(?:page|list)?|treatments\s*(?:page|list)?|menu\s*(?:page)?|product\s+catalog(?:ue)?|pricing\s*(?:page|table|plans)?)\b/i,
    category: 'Pages & Structure',
    summarize: (m) => `Display a structured "${m.trim()}" section.`,
    deliverable: (m) => `Build structured ${m.trim()} section`,
  },
  {
    regex: /\b(doctor\s+profiles?|team\s+(?:page|profiles?|bios?)|staff\s+profiles?|portfolio|case\s+studies|gallery|testimonials?|reviews?)\b/i,
    category: 'Content & Trust',
    summarize: (m) => `Showcase "${m.trim()}" to build trust with visitors.`,
    deliverable: (m) => `Create ${m.trim()} showcase section`,
  },
  {
    regex: /\b(e-?commerce|online\s+store|shopping\s+cart|checkout|stripe|payment(?:s)?|subscriptions?)\b/i,
    category: 'Commerce & Payments',
    summarize: (m) => `Include "${m.trim()}" capabilities for online transactions.`,
    deliverable: (m) => `Integrate ${m.trim()} flow and test transactions`,
  },
  {
    regex: /\b(login|sign\s*up|authentication|user\s+accounts?|guest\s+accounts?|customer\s+portal|client\s+portal|admin\s+(?:panel|dashboard)|dashboard|cms|blog)\b/i,
    category: 'Platform & CMS',
    summarize: (m) => `Provide "${m.trim()}" functionality for ongoing management or access.`,
    deliverable: (m) => `Implement ${m.trim()} functionality`,
  },
  {
    regex: /\b(logo|colour\s+palette|color\s+palette|typography\s+system|brand\s+guidelines|visual\s+identity)\b/i,
    category: 'Brand Assets',
    summarize: (m) => `Create "${m.trim()}" as a core brand identity deliverable.`,
    deliverable: (m) => `Design & deliver ${m.trim()}`,
  },
  {
    regex: /\b(mobile[- ]friendly|responsive|works?\s+on\s+mobile|ios\s+and\s+android|mobile\s+app|web\s+app)\b/i,
    category: 'Responsiveness & Platform',
    summarize: (m) => `Deliver a ${m.toLowerCase()} experience across target devices.`,
    deliverable: (m) => `Verify ${m} layout and touch usability across breakpoints`,
  },
  {
    regex: /\b(seo|analytics|google\s+maps|whatsapp|chat|newsletter|email\s+integration|crm|api\s+integration|multilingual|multi-language)\b/i,
    category: 'Integrations & Growth',
    summarize: (m) => `Include "${m.trim()}" support within the build.`,
    deliverable: (m) => `Configure and test ${m.trim()} integration`,
  },
];

function inferProjectTitle(text: string): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  const forMatch = cleaned.match(
    /(?:website|web\s*app|app|platform|portal|store|redesign|landing\s*page|site)\s+for\s+(?:our|my|a|an|the)\s+([a-z0-9&\-\s]{3,36}?)(?:[.,!?]|\s+(?:asap|soon|with|that|which|to|launch)\b|$)/i
  );
  if (forMatch && forMatch[1]) {
    const subject = forMatch[1]
      .trim()
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
    const kindMatch = cleaned.match(
      /\b(mobile app|web app|landing page|online store|portal|redesign|website|platform|app)\b/i
    );
    const kind = kindMatch
      ? kindMatch[1]
          .split(' ')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ')
      : 'Project';
    return `${subject} ${kind}`;
  }

  const brandMatch = cleaned.match(
    /rebranding\s+(?:our|my|the)\s+([a-z0-9&\-\s]{3,32}?)(?:\s+and\b|[.,!?]|$)/i
  );
  if (brandMatch && brandMatch[1]) {
    const subject = brandMatch[1]
      .trim()
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
    return `${subject} Brand Identity`;
  }

  const needMatch = cleaned.match(
    /(?:need|want|build|create|launch|redesign)\s+(?:a|an|our|my|the)?\s*(?:new\s+|modern\s+|simple\s+|clean\s+)?([a-z0-9&\-\s]{4,36}?)(?:[.,!?]|\s+(?:asap|soon|with|that|which)\b|$)/i
  );
  if (needMatch && needMatch[1]) {
    return needMatch[1]
      .trim()
      .split(' ')
      .slice(0, 5)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }

  return 'Client Digital Project';
}

function getSurroundingPhrase(text: string, index: number, matchText: string): string {
  const after = text.slice(index, Math.min(text.length, index + matchText.length + 18));
  const twoWord = after.match(
    new RegExp(
      `^${matchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+(?:website|site|app|design|page|look|feel|layout)`,
      'i'
    )
  );
  if (twoWord && text.includes(twoWord[0])) {
    return twoWord[0];
  }
  return matchText;
}

function buildDynamicAnalysis(rawText: string): AnalysisResult {
  const text = rawText.trim();
  const projectTitle = inferProjectTitle(text);
  const projectType = detectProjectType(text);
  const items: RequirementItem[] = [];
  const vagueTerms: VagueTerm[] = [];
  const checklist: ChecklistItem[] = [];
  const questions: ClientQuestion[] = [];
  const seenQuotes = new Set<string>();
  const seenQuestionCategories = new Set<string>();

  let itemCounter = 1;
  let chkCounter = 1;
  let qCounter = 1;

  // 0. Detect Multi-Message Contradictions first (never overwrite silently!)
  const conflicts = detectThreadContradictions(text);
  const hasTimelineConflict = conflicts.some((c) => c.category === 'Timeline Conflict');

  for (const conflict of conflicts) {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Unclear',
      category: conflict.category,
      point: conflict.point,
      quote: conflict.latestQuote,
      reason: conflict.reason,
      contradiction: {
        conflictType: conflict.conflictType,
        earlierQuote: conflict.earlierQuote,
        latestQuote: conflict.latestQuote,
        summary: conflict.point,
      },
    });
    if (!seenQuestionCategories.has(conflict.questionCategory + conflict.conflictType)) {
      seenQuestionCategories.add(conflict.questionCategory + conflict.conflictType);
      questions.push({
        id: `q-${qCounter}`,
        priority: qCounter++,
        category: conflict.questionCategory,
        text: conflict.questionText,
      });
    }
  }

  // 1. Extract Confirmed features with exact verbatim quotes
  for (const pattern of FEATURE_PATTERNS) {
    const match = text.match(pattern.regex);
    if (match && match[0]) {
      const exactQuote = match[0].trim();
      const key = exactQuote.toLowerCase();
      if (!seenQuotes.has(key) && text.includes(exactQuote)) {
        seenQuotes.add(key);
        items.push({
          id: `item-${itemCounter++}`,
          label: 'Confirmed',
          category: pattern.category,
          point: pattern.summarize(exactQuote),
          quote: exactQuote,
        });
        checklist.push({
          id: `chk-${chkCounter++}`,
          text: pattern.deliverable(exactQuote),
          done: false,
          tbc: false,
        });
      }
    }
  }

  // Fallback confirmed extraction if none of the known patterns matched
  if (!items.some((i) => i.label === 'Confirmed')) {
    const clauses = text
      .split(/[.!?\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 12);
    if (clauses[0]) {
      const snippet = clauses[0].slice(0, 90).trim();
      const exactSnippet = text.includes(snippet) ? snippet : clauses[0];
      items.push({
        id: `item-${itemCounter++}`,
        label: 'Confirmed',
        category: 'Primary Request',
        point: `Client requested: ${exactSnippet}`,
        quote: exactSnippet,
      });
      checklist.push({
        id: `chk-${chkCounter++}`,
        text: `Define core deliverable structure for ${projectTitle}`,
        done: false,
        tbc: false,
      });
    }
  }

  // 2. Extract Vague / Unclear terms with exact verbatim quotes
  for (const vp of VAGUE_PATTERNS) {
    const match = vp.regex.exec(text);
    if (match && match[0]) {
      const matchedWord = match[0];
      const phrase = getSurroundingPhrase(text, match.index, matchedWord);
      const quote = text.includes(phrase) ? phrase : matchedWord;

      if (!vagueTerms.some((v) => v.term.toLowerCase() === matchedWord.toLowerCase())) {
        vagueTerms.push({
          term: matchedWord,
          quote,
          reason: vp.reason,
        });
      }

      items.push({
        id: `item-${itemCounter++}`,
        label: 'Unclear',
        category: vp.category,
        point: vp.point,
        quote,
        reason: vp.reason,
      });

      if (!seenQuestionCategories.has(vp.questionCategory)) {
        seenQuestionCategories.add(vp.questionCategory);
        questions.push({
          id: `q-${qCounter}`,
          priority: qCounter++,
          category: vp.questionCategory,
          text: vp.question,
        });
      }
    }
  }

  // 3. Domain-Specific Missing-Decision Rules based on ProjectType
  const domainRules = DOMAIN_MISSING_RULES[projectType];
  for (const rule of domainRules) {
    if (!rule.detectRegex.test(text)) {
      items.push({
        id: `item-${itemCounter++}`,
        label: 'Missing',
        category: rule.category,
        point: rule.point,
        quote: null,
      });
      checklist.push({
        id: `chk-${chkCounter++}`,
        text: rule.checklistText,
        done: false,
        tbc: true,
      });
      if (!seenQuestionCategories.has(rule.questionCategory)) {
        seenQuestionCategories.add(rule.questionCategory);
        questions.push({
          id: `q-${qCounter}`,
          priority: qCounter++,
          category: rule.questionCategory,
          text: rule.questionText,
        });
      }
    }
  }

  // 4. General Missing critical dimensions
  const hasExplicitDate =
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|\d{1,2}\/\d{1,2}|\d{4}|q[1-4]|in\s+\d+\s+(?:days|weeks|months))\b/i.test(
      text
    );
  const hasExplicitBudget = /(\$|£|€|usd|eur|gbp|inr|budget\s+(?:is|of)\s+\d)/i.test(text);
  const hasBrandMention = /\b(logo|brand\s+guidelines?|style\s+guide|figma|colour\s+palette|color\s+palette|fonts?)\b/i.test(
    text
  );
  const hasContentMention = /\b(copy|text|photos?|images?|assets?|content|inspiration)\b/i.test(text);

  if (!hasExplicitDate && !hasTimelineConflict) {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Timeline',
      point: 'No concrete target launch date or milestone schedule is stated.',
      quote: null,
    });
    if (!seenQuestionCategories.has('Timeline')) {
      seenQuestionCategories.add('Timeline');
      questions.push({
        id: `q-${qCounter}`,
        priority: qCounter++,
        category: 'Timeline',
        text: 'What is your target launch date, and are there key review milestones we should plan around?',
      });
    }
  }

  if (!hasBrandMention && projectType !== 'Branding') {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Visual & Brand Assets',
      point: 'No logo files, brand colours, or design references were included in the request.',
      quote: null,
    });
    if (!seenQuestionCategories.has('Visual Design')) {
      seenQuestionCategories.add('Visual Design');
      questions.push({
        id: `q-${qCounter}`,
        priority: qCounter++,
        category: 'Visual Design',
        text: 'Do you have an existing logo or brand guide, or would you like us to propose a visual direction?',
      });
    }
  }

  if (!hasExplicitBudget) {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Acceptance & Budget',
      point: 'Budget range, decision-maker, and revision approval process are not stated.',
      quote: null,
    });
    if (!seenQuestionCategories.has('Budget')) {
      seenQuestionCategories.add('Budget');
      questions.push({
        id: `q-${qCounter}`,
        priority: qCounter++,
        category: 'Sign-off',
        text: 'Who will be the main decision-maker for sign-off, and do you have a target budget range for Phase 1?',
      });
    }
  }

  if (!hasContentMention && projectType !== 'Branding') {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Content Ownership',
      point: 'Not stated whether the client or delivery team will supply final copy and imagery.',
      quote: null,
    });
    checklist.push({
      id: `chk-${chkCounter++}`,
      text: 'Confirm ownership and delivery deadline for final copy and imagery',
      done: false,
      tbc: true,
    });
  } else if (hasContentMention) {
    checklist.push({
      id: `chk-${chkCounter++}`,
      text: 'Receive final client-supplied copy, assets, or references',
      done: false,
      tbc: true,
    });
  }

  // Order items: Confirmed first, then Unclear (conflicts first), then Missing
  const orderedItems = [
    ...items.filter((i) => i.label === 'Confirmed'),
    ...items.filter((i) => i.label === 'Unclear' && Boolean(i.contradiction)),
    ...items.filter((i) => i.label === 'Unclear' && !i.contradiction),
    ...items.filter((i) => i.label === 'Missing'),
  ];

  const confirmedPoints = orderedItems
    .filter((i) => i.label === 'Confirmed')
    .map((i) => i.quote || i.point);

  const dateMatch = text.match(
    /\b((?:by|before|for)\s+(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?\s*\d{0,2}|q[1-4]\s*\d{0,4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)|in\s+\d+\s+(?:days|weeks|months))\b/i
  );

  const hasHostingMention = /\b(domain|hosting|vercel|netlify|aws|shopify|wordpress|webflow|stripe|paypal|firebase)\b/i.test(
    text
  );

  return {
    projectTitle,
    projectType,
    domainRulesApplied: domainRules.map((r) => r.ruleLabel),
    version: 1,
    changeLog: [],
    items: orderedItems,
    vagueTerms,
    brief: {
      title: projectTitle,
      confirmedScope:
        confirmedPoints.length > 0
          ? `Build ${projectTitle} covering: ${confirmedPoints.join(', ')}.`
          : text.slice(0, 220),
      visualDesign: hasBrandMention ? 'Client-supplied brand assets (details to be reviewed)' : TBC,
      targetLaunchDate: hasTimelineConflict ? TBC : dateMatch ? dateMatch[0] : TBC,
      contentDeadline: TBC,
      hostingAndIntegrations: hasHostingMention
        ? 'Platform/integration mentioned in request — credentials TBC'
        : TBC,
      definitionOfDone:
        'All confirmed deliverables built, QA tested, final client content/assets approved, and written sign-off received.',
    },
    checklist,
    questions: questions.map((q, idx) => ({ ...q, priority: idx + 1 })),
  };
}

export function applyProjectTypeRules(
  analysis: AnalysisResult,
  nextType: ProjectType
): AnalysisResult {
  const rules = DOMAIN_MISSING_RULES[nextType];
  const existingPoints = new Set(analysis.items.map((i) => i.point.toLowerCase()));
  const existingChecklist = new Set(analysis.checklist.map((c) => c.text.toLowerCase()));
  const existingQuestions = new Set(analysis.questions.map((q) => q.text.toLowerCase()));

  const addedItems: RequirementItem[] = [];
  const addedChecklist: ChecklistItem[] = [];
  const addedQuestions: ClientQuestion[] = [];

  rules.forEach((rule, idx) => {
    if (!existingPoints.has(rule.point.toLowerCase())) {
      addedItems.push({
        id: `item-tpl-${Date.now()}-${idx}`,
        label: 'Missing',
        category: rule.category,
        point: rule.point,
        quote: null,
      });
    }
    if (!existingChecklist.has(rule.checklistText.toLowerCase())) {
      addedChecklist.push({
        id: `chk-tpl-${Date.now()}-${idx}`,
        text: rule.checklistText,
        done: false,
        tbc: true,
      });
    }
    if (!existingQuestions.has(rule.questionText.toLowerCase())) {
      addedQuestions.push({
        id: `q-tpl-${Date.now()}-${idx}`,
        priority: analysis.questions.length + addedQuestions.length + 1,
        category: rule.questionCategory,
        text: rule.questionText,
      });
    }
  });

  return {
    ...analysis,
    projectType: nextType,
    domainRulesApplied: rules.map((r) => r.ruleLabel),
    items: [...analysis.items, ...addedItems],
    checklist: [...analysis.checklist, ...addedChecklist],
    questions: [...analysis.questions, ...addedQuestions].map((q, i) => ({
      ...q,
      priority: i + 1,
    })),
  };
}

export function runOfflineMockAnalysis(requestText: string): AnalysisResult {
  const normalized = requestText.replace(/\s+/g, ' ').trim().toLowerCase();
  const exampleNormalized = EXAMPLE_REQUEST.replace(/\s+/g, ' ').trim().toLowerCase();

  if (
    normalized === exampleNormalized ||
    (normalized.includes('dental clinic') &&
      normalized.includes('list of treatments') &&
      normalized.includes('doctor profiles') &&
      normalized.includes('appointment booking form'))
  ) {
    return buildDentalClinicMock();
  }

  return buildDynamicAnalysis(requestText);
}

/* ---------- Offline Client-Reply Reconciliation ---------- */
export function runOfflineMockReconcile(
  currentAnalysis: AnalysisResult,
  clientReply: string
): AnalysisResult {
  const reply = clientReply.trim();
  const nextBrief = { ...currentAnalysis.brief };
  const changes: BriefChangeEntry[] = [];
  let nextChecklist = currentAnalysis.checklist.map((c) => ({ ...c }));
  let nextItems = currentAnalysis.items.map((i) => ({ ...i }));
  let nextQuestions = currentAnalysis.questions.map((q) => ({ ...q }));

  // 1. Resolve Target Launch Date (if TBC or reply explicitly specifies launch/go-live/deadline date)
  const launchDateMatch = reply.match(
    /(?:launch|go[- ]live|target(?:\s+date)?|deadline|finish|deliver|ship)(?:[^.\n]{0,30}?)((?:by|on|before)?\s*(?:(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*(?:\s+morning|\s+afternoon)?\s*)?(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}(?:st|nd|rd|th)?|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|in\s+\d+\s+(?:days|weeks)))/i
  ) ?? reply.match(
    /\b((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}(?:st|nd|rd|th)?(?:\s+\d{4})?|\d{1,2}\/\d{1,2}\/\d{2,4})\b/i
  );

  if (launchDateMatch && launchDateMatch[1]) {
    const val = launchDateMatch[1].trim();
    if (isTbc(nextBrief.targetLaunchDate)) {
      changes.push({
        section: 'Brief Field',
        target: 'Target Launch Date',
        previousValue: nextBrief.targetLaunchDate,
        newValue: val,
        quote: launchDateMatch[0].trim(),
      });
      nextBrief.targetLaunchDate = val;
      nextQuestions = nextQuestions.filter((q) => q.category.toLowerCase() !== 'timeline');
      nextItems = nextItems.map((it) =>
        it.category.toLowerCase().includes('timeline') && it.label !== 'Confirmed'
          ? {
              ...it,
              label: 'Confirmed',
              point: `Target launch date confirmed: ${val}.`,
              quote: launchDateMatch[0].trim(),
              reason: undefined,
              contradiction: undefined,
            }
          : it
      );
    }
  }

  // 2. Resolve Content Deadline
  const contentMatch = reply.match(
    /(?:photos?|copy|text|assets?|content|images?|bios?)[^.\n]{0,45}?(?:by|on|before)\s+([^.,;\n]{3,32})/i
  );
  if (contentMatch && contentMatch[1] && isTbc(nextBrief.contentDeadline)) {
    const val = contentMatch[1].trim();
    changes.push({
      section: 'Brief Field',
      target: 'Content Deadline',
      previousValue: nextBrief.contentDeadline,
      newValue: val,
      quote: contentMatch[0].trim(),
    });
    nextBrief.contentDeadline = val;
    nextChecklist = nextChecklist.map((c) =>
      /photo|copy|content|asset|bio/i.test(c.text) && c.tbc
        ? { ...c, tbc: false, text: `${c.text} (due ${val})` }
        : c
    );
    nextQuestions = nextQuestions.filter((q) => q.category.toLowerCase() !== 'content');
  }

  // 3. Resolve Visual Design / Brand Assets / File Formats
  const designMatch = reply.match(
    /(?:logo|brand\s+guidelines?|figma|colours?|colors?|palette|svg|eps|pdf|cmyk|rgb|reference|style)[^.\n]{0,80}/i
  );
  if (designMatch && isTbc(nextBrief.visualDesign)) {
    const val = designMatch[0].trim();
    changes.push({
      section: 'Brief Field',
      target: 'Visual Design',
      previousValue: nextBrief.visualDesign,
      newValue: val,
      quote: val,
    });
    nextBrief.visualDesign = val;
    nextChecklist = nextChecklist.map((c) =>
      /logo|brand|visual|file format|cmyk|svg/i.test(c.text) && c.tbc ? { ...c, tbc: false } : c
    );
    nextQuestions = nextQuestions.filter(
      (q) => !['visual design', 'deliverables'].includes(q.category.toLowerCase())
    );
  }

  // 4. Resolve Hosting & Integrations / Payment Gateway
  const hostingMatch = reply.match(
    /(?:domain|hosting|cloudflare|vercel|netlify|godaddy|namecheap|aws|shopify|wordpress|webflow|calendly|stripe|paypal|razorpay|email\s+to\s+\S+|crm|hubspot|google\s+calendar|apple\s+developer|play\s+store)[^.\n]{0,85}/i
  );
  if (hostingMatch && isTbc(nextBrief.hostingAndIntegrations)) {
    const val = hostingMatch[0].trim();
    changes.push({
      section: 'Brief Field',
      target: 'Hosting & Integrations',
      previousValue: nextBrief.hostingAndIntegrations,
      newValue: val,
      quote: val,
    });
    nextBrief.hostingAndIntegrations = val;
    nextChecklist = nextChecklist.map((c) =>
      /domain|hosting|dns|integration|calendar|booking|payment|gateway|stripe/i.test(c.text) && c.tbc
        ? { ...c, tbc: false, text: `${c.text} (${val.slice(0, 48)})` }
        : c
    );
    nextQuestions = nextQuestions.filter(
      (q) =>
        !['hosting & domain', 'integrations', 'technical', 'payments'].includes(
          q.category.toLowerCase()
        )
    );
  }

  // 5. Append newly requested scope WITHOUT overwriting already confirmed scope
  const extraFeatureMatch = reply.match(
    /(?:also\s+(?:include|add)|we\s+also\s+need|please\s+add)\s+([^.\n]{5,90})/i
  );
  if (extraFeatureMatch && extraFeatureMatch[1]) {
    const addition = extraFeatureMatch[1].trim();
    const prevScope = nextBrief.confirmedScope;
    if (!prevScope.toLowerCase().includes(addition.toLowerCase())) {
      nextBrief.confirmedScope = `${prevScope} Additional confirmed scope: ${addition}.`;
      changes.push({
        section: 'Brief Field',
        target: 'Confirmed Scope (Appended)',
        previousValue: prevScope,
        newValue: nextBrief.confirmedScope,
        quote: extraFeatureMatch[0].trim(),
      });
      nextChecklist.push({
        id: `chk-rec-${Date.now()}`,
        text: `Deliver ${addition}`,
        done: false,
        tbc: false,
      });
      nextItems.push({
        id: `item-rec-${Date.now()}`,
        label: 'Confirmed',
        category: 'Scope Addition',
        point: `Client confirmed additional scope in follow-up: ${addition}.`,
        quote: extraFeatureMatch[0].trim(),
      });
    }
  }

  // Check if any checklist TBC flags changed
  currentAnalysis.checklist.forEach((orig) => {
    const updated = nextChecklist.find((n) => n.id === orig.id);
    if (orig.tbc && updated && !updated.tbc) {
      changes.push({
        section: 'Checklist',
        target: orig.text,
        previousValue: 'TBC',
        newValue: 'Confirmed',
      });
    }
  });

  if (changes.length === 0) {
    changes.push({
      section: 'Requirement',
      target: 'Client Follow-up',
      previousValue: 'Pending review',
      newValue: 'Logged client reply; no TBC brief fields matched automatically',
      quote: reply.slice(0, 80),
    });
  }

  const nextVersion = (currentAnalysis.version ?? 1) + 1;
  const prevLog = currentAnalysis.changeLog ?? [];

  return {
    ...currentAnalysis,
    version: nextVersion,
    changeLog: [
      {
        id: `v${nextVersion}-${Date.now()}`,
        version: nextVersion,
        timestamp: new Date().toISOString(),
        replyExcerpt: reply.slice(0, 140) + (reply.length > 140 ? '...' : ''),
        changes,
      },
      ...prevLog,
    ],
    brief: nextBrief,
    items: nextItems,
    checklist: nextChecklist,
    questions: nextQuestions.map((q, idx) => ({ ...q, priority: idx + 1 })),
  };
}
