<div align="center">

# BriefReady

### Turn unstructured client requests into clear, quote-backed, editable project briefs — without presenting assumptions as facts.

[![Live Demo](https://img.shields.io/badge/Live_Demo-brief--ready--sable.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://brief-ready-sable.vercel.app/)
[![Hackathon](https://img.shields.io/badge/CodeEncoders_2026-Round_2:_The_Build-6366f1?style=for-the-badge)](https://github.com/Vaibhavmalik7177/BriefReady)
[![Team](https://img.shields.io/badge/Team-Cavemens-1e293b?style=for-the-badge)](https://github.com/Vaibhavmalik7177/BriefReady)

[![Frontend](https://img.shields.io/badge/React_19_+_TypeScript-0ea5e9?style=flat-square&logo=react&logoColor=white)](#3-system-architecture-and-tech-stack)
[![Styling](https://img.shields.io/badge/Tailwind_CSS_v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](#3-system-architecture-and-tech-stack)
[![Backend](https://img.shields.io/badge/Node.js_+_Express-16a34a?style=flat-square&logo=node.js&logoColor=white)](#3-system-architecture-and-tech-stack)
[![Primary AI](https://img.shields.io/badge/Primary:_Gemini_3.5-8b5cf6?style=flat-square&logo=googlegemini&logoColor=white)](#3-system-architecture-and-tech-stack)
[![Fallback AI](https://img.shields.io/badge/Fallback:_Groq_+_OpenAI-f59e0b?style=flat-square)](#3-system-architecture-and-tech-stack)

[Open Live App](https://brief-ready-sable.vercel.app/) · [System Architecture](#3-system-architecture-and-tech-stack) · [Testing Evidence](#6-testing-evidence-and-known-limitations) · [Team Contributions](#8-team-cavemens-and-individual-contributions) · [AI Disclosure](#9-ai-and-external-tools-disclosure)

</div>

---

## 1. Problem and Solution Overview

Freelancers and small teams routinely receive incomplete project requests over chat or email:

> *"Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments, doctor profiles, and an appointment booking form. We'll share the clinic photos and text soon. Keep it simple and mobile-friendly."*

Informal messages like this leave critical decisions unanswered—page count, visual references, booking routing, content handover deadlines, and definition of done. In our Round 1 survey of 15 practitioners, **66.7%** cited missing features and **46.7%** cited missing deadlines as the top causes of rework and scope creep.

### How BriefReady Solves It (Before Work Begins)

| Step | Action | Outcome |
| :---: | :--- | :--- |
| **01** | **Paste and Pin Original** | Displays the client's exact raw message side-by-side with the review (or loads a sample via **Demo Mode**). |
| **02** | **Classify and Quote** | Labels every point as **Confirmed**, **Unclear**, or **Missing**—anchoring confirmed and unclear items to verbatim phrases. |
| **03** | **Resilient Multi-LLM Verification** | Runs **Gemini 3.5** with automatic retries and **Groq / OpenAI** fallback APIs, followed by a substring quote verifier so no unverified detail is presented as fact. |
| **04** | **Edit and Copy to Client** | Generates an editable brief, a `To be confirmed` checklist, and ranked clarifying questions ready to copy in one click. |

---

## 2. Completed Features (Round 2 MVP)

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Source-Anchored and Resilient Analysis</h3>
      <ul>
        <li><b>Side-by-Side Original Wording:</b> Keeps the pasted request pinned next to the structured review for instant verification.</li>
        <li><b>Three-Way Classification:</b> Separates <code>Confirmed</code> facts, <code>Unclear</code> vague terms (<i>"modern"</i>, <i>"ASAP"</i>, <i>"simple"</i>, <i>"soon"</i>), and <code>Missing</code> decisions.</li>
        <li><b>Multi-Retry and Fallback Pipeline:</b> Uses <b>Gemini 3.5</b> with automatic retries and automatic failover to <b>Groq</b> and <b>OpenAI</b> APIs, paired with a verbatim substring quote verifier.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Human-in-the-Loop Workflow</h3>
      <ul>
        <li><b>Inline Editable Brief and Checklist:</b> Edit brief fields, add/remove deliverables, and refine questions directly in the browser.</li>
        <li><b>Prioritised Client Questions:</b> Generates concise, ranked questions with one-click copy buttons for email or chat.</li>
        <li><b>Zero-Friction and Privacy-First:</b> No login wall, built-in <b>Demo Mode</b>, in-app PII privacy reminder, and <code>sessionStorage</code> persistence without database storage.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 3. System Architecture and Tech Stack

```mermaid
flowchart LR
    A[User Browser] -->|HTTPS POST /api/analyze| B[Node.js / Express API]
    B --> C[Zod Input & Schema Validation]
    C --> D[Primary LLM: Gemini 3.5]
    D -->|Retry / Failover on Error| E[Fallback APIs: Groq & OpenAI]
    D --> F[Verbatim Substring Quote Verifier]
    E --> F
    F -->|Structured JSON Brief| G[React + TypeScript UI]
    G --> H[Inline Edit & One-Click Copy]
```

| Layer | Technologies and Purpose |
| :--- | :--- |
| **Frontend** | **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Motion** (animations), **Lucide React** (icons), **Google Fonts** |
| **Backend** | **Node.js**, **Express.js**, **Zod** (strict input and response schema validation) |
| **Primary AI Engine** | **Google Gemini API (`Gemini 3.5`)** with structured prompting and automatic retry logic |
| **Fallback AI Providers** | **Groq API** and **OpenAI API** (automatic failover when primary requests fail or rate-limit) |
| **Verification and Hosting** | Rule-based **Substring Quote Verifier**, **Vercel** (deployment), **Git and GitHub** |

### Key Technical Decisions
- **Multi-Provider Resilience (Retries and Fallbacks):** Rather than relying on a single endpoint, the backend retries failed or invalid generations and fails over from **Gemini 3.5** to **Groq** and **OpenAI** APIs so users do not hit dead ends under rate limits or transient outages.
- **Strict Schema Validation (`Zod`):** Enforces deterministic JSON output shapes across every provider so malformed responses do not break the UI.
- **Anti-Hallucination Substring Guard:** Any `Confirmed` or `Unclear` quote that does not match an exact substring in the input text is downgraded rather than shown as fact.
- **Stateless Privacy Architecture:** All API keys stay strictly server-side; client requests are not saved to a database and remain only in the active browser session.

---

## 4. Changes Made to the Round 1 Plan

- **Upgraded to Gemini 3.5 + Multi-Retry and Groq/OpenAI Fallbacks:** Evolved from a single-LLM call to a resilient multi-provider pipeline using **Gemini 3.5** as primary, with automatic retries and **Groq / OpenAI** fallback APIs for high availability.
- **Upgraded to React + TypeScript and Vite:** Replaced plain JavaScript with strict TypeScript brief models and Vite bundling for faster builds and stronger type safety.
- **Adopted Tailwind CSS v4 and Motion:** Designed a clean, high-contrast two-screen workflow with accessible status badges and smooth transitions.
- **Added One-Click Demo Mode:** Built sample requests directly into the UI so users and judges can test the complete workflow immediately.
- **Refined Round 3 Roadmap:** Replaced Round 1's cosmetic accessibility item with a substantive functional feature (multi-message contradiction detection) so all three Round 3 upgrades deliver core product capabilities.

---

## 5. Local Setup and Installation

<details>
<summary><b>Click to expand local setup instructions</b></summary>

### Prerequisites
- Node.js `v18+` and `npm`
- API keys for Google Gemini (primary) and Groq / OpenAI (fallbacks)

### Installation and Run
```bash
# 1. Clone the repository
git clone https://github.com/Vaibhavmalik7177/BriefReady.git
cd BriefReady

# 2. Install dependencies
npm install

# 3. Create .env file with primary and fallback API keys
cat << 'EOF' > .env
GEMINI_API_KEY=your_google_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
EOF

# 4. Start backend and frontend servers
npm run server
npm run dev
```

</details>

---

## 6. Testing Evidence and Known Limitations

### 15-Request Synthetic Accuracy Benchmark (`15/15` Pass Rate)

| Test Category | Sample Coverage | Verified Behaviour |
| :--- | :--- | :--- |
| **Short and Vague Chats** | Websites, landing pages, branding | Flags subjective terms (`modern`, `ASAP`) and marks open fields `To be confirmed` with zero invented facts. |
| **Hinglish and Informal Text** | Mixed English-Hindi client messages | Retains phrases like *"possible ho toh"* and *"app ya website"* verbatim and classifies them as `Unclear`. |
| **Revised Threads and Deadlines** | Multi-turn scope and date updates | Catches deadline shifts (`BR-SYN-08`, `BR-SYN-13`), mid-thread feature additions (`BR-SYN-04`), and workflow constraints (`BR-SYN-12`). |

### Known Limitations
- **Verbatim Hinglish Sensitivity:** Mixed-language phrases must stay untranslated in model quotes so strict substring verification succeeds.
- **Mid-Thread Scope Prioritisation:** Mid-thread feature additions are surfaced accurately, though human review is still needed to confirm MVP vs. Phase-2 priority.
- **Synthetic Test Dataset:** Current 15-request evaluation is synthetic; broader real-world testing will continue in Round 3.

---

## 7. Round 3 Planned Functional Improvements

1. **Multi-Message Thread and Contradiction Detection:** Automatically detect and highlight conflicting deadlines, budgets, or scope changes across multi-turn email/chat threads *(Target: `>= 9/10` contradictions surfaced in multi-turn tests)*.
2. **Client-Reply Auto-Fill and Brief Reconciliation:** Allow users to paste client replies back into BriefReady to resolve `To be confirmed` fields and update the deliverables checklist automatically *(Target: `>= 85%` accurate field mapping without overwriting confirmed scope)*.
3. **Domain-Specific Templates and Export Pack (PDF / Markdown):** Expand project-type detection across websites, mobile apps, branding, dashboards, and content projects with domain-specific missing-decision rules and one-click PDF/Markdown export *(Target: `>= 9/10` accurate domain classifications)*.

---

## 8. Team Cavemens and Individual Contributions

| Team Member | Role | Round 2 Contribution |
| :--- | :--- | :--- |
| **Vaibhav Malik** *(Team Leader)* | Tech and Solution Lead | Built the Node.js/Express backend (`/api/analyze`), Zod validation, Gemini 3.5 integration with multi-retry + Groq/OpenAI fallback pipeline, and substring quote verifier; deployed the live app on Vercel; resolved critical bugs and documented technical architecture. |
| **Vaibhav Tomer** | Problem and Product Lead | Ran and reviewed the 15-request accuracy check, tuned the LLM system prompt, documented plan changes, and defined the three Round 3 functional improvements. |
| **Tanish Kumar** | Responsible Design and Document Lead | Built the React + TypeScript frontend (two-screen workflow, Tailwind CSS v4 styling, animations, inline editing, copy actions, and demo mode), ran mobile (`375px`) and accessibility checks, and compiled the Round 2 project PDF. |
| **Sristhi Singh** | Research and Evidence Lead | Created the 15 synthetic client test requests, ran the peer feedback survey, compiled testing evidence and disclosures, and link-audited the submission pack. |

---

## 9. AI and External Tools Disclosure

In accordance with event rules on submission integrity, the following AI tools, libraries, and external services were used:

- **Google Gemini API (`Gemini 3.5`):** Primary LLM powering requirement extraction and brief generation in the backend.
- **Groq API and OpenAI API:** Automatic fallback LLM providers configured in the backend for reliability and rate-limit failover.
- **Google AI Studio (Build Mode) and Google Gemini:** Assisted with initial frontend scaffolding, UI iteration, prompt testing, and deployment setup.
- **Claude (Anthropic):** Assisted with generating the 15 synthetic test requests and code debugging.
- **Frameworks, Libraries and Services:** React, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React, Google Fonts, Node.js, Express.js, Zod, Git and GitHub, Vercel, Visual Studio Code, Firebase (team task tracker), Google Forms, and Microsoft Word.
````[cite: 2, 26, 28, 29, 30, 31, 61]
