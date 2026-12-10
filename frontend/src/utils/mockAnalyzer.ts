import {
  AnalysisResult,
  ChecklistItem,
  ClientQuestion,
  RequirementItem,
  VagueTerm,
} from '../types/brief';

export const EXAMPLE_REQUEST =
  "Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments, doctor profiles, and an appointment booking form. We'll share the clinic photos and text soon. Keep it simple and mobile-friendly.";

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
    id: 'vague-one-liner',
    label: 'Vague 1-Liner',
    text: "Hey! Need a modern website for our studio quickly — keep it super simple, sleek, and mobile-friendly with a home page, services list, and contact form. We'll send branding and photos soon.",
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Store',
    text: "Hi team, we want to launch an online store for our handmade ceramics studio ASAP. It needs a home page, product catalog, shopping cart, Stripe payments checkout, and a clean about us page. Keep it minimal and mobile-friendly — we'll share product photography and descriptions soon.",
  },
];

export const LANDING_SUGGESTIONS: SamplePrompt[] = [
  {
    id: 'suggest-dental',
    label: 'Try: Dental clinic site',
    text: EXAMPLE_REQUEST,
  },
  {
    id: 'suggest-modern',
    label: 'Try: Build a modern website quickly',
    text: "Hi! We need to build a modern website quickly for our consulting firm. Keep it clean and simple with a home page, services page, team profiles, and an inquiry form. We'll share copy and photos soon.",
  },
  {
    id: 'suggest-mobile-payments',
    label: 'Try: Mobile app with payments',
    text: "Hey! Looking to launch a sleek mobile app with payments for our fitness coaching studio ASAP. It should have user accounts, online booking, Stripe payments, and a simple dashboard. Keep it user-friendly — we'll share branding soon.",
  },
];

const TBC = 'To be confirmed';

function buildDentalClinicMock(): AnalysisResult {
  return {
    projectTitle: 'Dental Clinic Website',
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

interface VaguePattern {
  regex: RegExp;
  termLabel?: string;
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
    regex: /\b(modern|sleek|fresh|cool|clean|nice|pretty|attractive|eye-catching|stunning|professional)\b/i,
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
    regex: /\b(appointment\s+booking\s+form|booking\s+(?:form|system|page)|online\s+booking|scheduling|reservation(?:s)?)\b/i,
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
    regex: /\b(login|sign\s*up|authentication|user\s+accounts?|customer\s+portal|client\s+portal|admin\s+(?:panel|dashboard)|dashboard|cms|blog)\b/i,
    category: 'Platform & CMS',
    summarize: (m) => `Provide "${m.trim()}" functionality for ongoing management or access.`,
    deliverable: (m) => `Implement ${m.trim()} functionality`,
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
    /(?:website|web\s*app|app|platform|portal|store|redesign|landing\s*page|site)\s+for\s+(?:our|my|a|an|the)\s+([a-z0-9&\-\s]{3,36}?)(?:[.,!?]|\s+(?:asap|soon|with|that|which|to)\b|$)/i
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
  // Expand slightly only if part of a clean 2-3 word phrase in the original text; otherwise return exact match
  const after = text.slice(index, Math.min(text.length, index + matchText.length + 18));
  const twoWord = after.match(new RegExp(`^${matchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+(?:website|site|app|design|page|look|feel|layout)`, 'i'));
  if (twoWord && text.includes(twoWord[0])) {
    return twoWord[0];
  }
  return matchText;
}

function buildDynamicAnalysis(rawText: string): AnalysisResult {
  const text = rawText.trim();
  const projectTitle = inferProjectTitle(text);
  const items: RequirementItem[] = [];
  const vagueTerms: VagueTerm[] = [];
  const checklist: ChecklistItem[] = [];
  const questions: ClientQuestion[] = [];
  const seenQuotes = new Set<string>();
  const seenQuestionCategories = new Set<string>();

  let itemCounter = 1;
  let chkCounter = 1;
  let qCounter = 1;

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

  // Fallback confirmed extraction from first meaningful clause if none of the known patterns matched
  if (items.length === 0) {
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

  // 3. Detect Missing critical project brief dimensions
  const hasExplicitDate =
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|\d{1,2}\/\d{1,2}|\d{4}|q[1-4]|in\s+\d+\s+(?:days|weeks|months))\b/i.test(
      text
    );
  const hasExplicitBudget = /(\$|£|€|usd|eur|gbp|inr|budget\s+(?:is|of)\s+\d)/i.test(text);
  const hasHostingMention = /\b(domain|hosting|vercel|netlify|aws|shopify|wordpress|webflow|squarespace|wix|server|dns)\b/i.test(
    text
  );
  const hasBrandMention = /\b(logo|brand\s+guidelines?|style\s+guide|figma|colour\s+palette|color\s+palette|fonts?)\b/i.test(
    text
  );
  const hasContentMention = /\b(copy|text|photos?|images?|assets?|content)\b/i.test(text);

  if (!hasExplicitDate) {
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

  if (!hasHostingMention) {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Hosting & Integrations',
      point: 'Hosting platform, domain ownership, and third-party tool integrations are not specified.',
      quote: null,
    });
    checklist.push({
      id: `chk-${chkCounter++}`,
      text: 'Confirm domain, hosting setup, and required third-party integrations',
      done: false,
      tbc: true,
    });
    questions.push({
      id: `q-${qCounter}`,
      priority: qCounter++,
      category: 'Technical',
      text: 'Do you already have a domain and hosting provider, and do any forms or features need to integrate with external tools?',
    });
  }

  if (!hasBrandMention) {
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
      category: 'Budget & Sign-off',
      point: 'Budget range, decision-maker, and revision approval process are not stated.',
      quote: null,
    });
    if (!seenQuestionCategories.has('Budget')) {
      seenQuestionCategories.add('Budget');
      questions.push({
        id: `q-${qCounter}`,
        priority: qCounter++,
        category: 'Sign-off',
        text: 'Who will be the main decision-maker for design sign-off, and do you have a target budget range for Phase 1?',
      });
    }
  }

  if (!hasContentMention) {
    items.push({
      id: `item-${itemCounter++}`,
      label: 'Missing',
      category: 'Content Ownership',
      point: 'Not stated whether the client or delivery team will supply copywriting and photography.',
      quote: null,
    });
    checklist.push({
      id: `chk-${chkCounter++}`,
      text: 'Confirm ownership and delivery deadline for final copy and imagery',
      done: false,
      tbc: true,
    });
  } else {
    checklist.push({
      id: `chk-${chkCounter++}`,
      text: 'Receive final client-supplied copy, photography, and brand assets',
      done: false,
      tbc: true,
    });
  }

  const confirmedPoints = items
    .filter((i) => i.label === 'Confirmed')
    .map((i) => i.quote || i.point);

  const dateMatch = text.match(
    /\b((?:by|before|for)\s+(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?\s*\d{0,2}|q[1-4]\s*\d{0,4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)|in\s+\d+\s+(?:days|weeks|months))\b/i
  );

  return {
    projectTitle,
    items,
    vagueTerms,
    brief: {
      title: projectTitle,
      confirmedScope:
        confirmedPoints.length > 0
          ? `Build ${projectTitle} covering: ${confirmedPoints.join(', ')}.`
          : text.slice(0, 220),
      visualDesign: hasBrandMention ? 'Client-supplied brand assets (details to be reviewed)' : TBC,
      targetLaunchDate: dateMatch ? dateMatch[0] : TBC,
      contentDeadline: TBC,
      hostingAndIntegrations: hasHostingMention ? 'Platform mentioned in request — access details TBC' : TBC,
      definitionOfDone:
        'All confirmed deliverables built, QA tested across desktop and mobile viewports, final client content populated, and written sign-off received.',
    },
    checklist,
    questions: questions.map((q, idx) => ({ ...q, priority: idx + 1 })),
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
