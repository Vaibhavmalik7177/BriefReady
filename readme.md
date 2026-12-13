<div align="center">

# BriefReady

### Turn unstructured client requests into clear, quote-backed, editable project briefs — without presenting assumptions as facts.

[![Live Demo](https://img.shields.io/badge/Live_Demo-brief--ready--sable.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://brief-ready-sable.vercel.app/)
[![Hackathon](https://img.shields.io/badge/CodeEncoders_2026-Round_2:_The_Build-6366f1?style=for-the-badge)](https://github.com/Vaibhavmalik7177/BriefReady)
[![Team](https://img.shields.io/badge/Team-Cavemens-1e293b?style=for-the-badge)](https://github.com/Vaibhavmalik7177/BriefReady)

[![Frontend](https://img.shields.io/badge/React_19_+_TypeScript-0ea5e9?style=flat-square&logo=react&logoColor=white)](#3-system-architecture--tech-stack)
[![Styling](https://img.shields.io/badge/Tailwind_CSS_v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](#3-system-architecture--tech-stack)
[![Backend](https://img.shields.io/badge/Node.js_+_Express-16a34a?style=flat-square&logo=node.js&logoColor=white)](#3-system-architecture--tech-stack)
[![Primary AI](https://img.shields.io/badge/Primary:_Gemini_3.5-8b5cf6?style=flat-square&logo=googlegemini&logoColor=white)](#3-system-architecture--tech-stack)
[![Fallback AI](https://img.shields.io/badge/Fallback:_Groq_+_OpenAI-f59e0b?style=flat-square)](#3-system-architecture--tech-stack)

[Open Live App](https://brief-ready-sable.vercel.app/) · [System Architecture](#3-system-architecture--tech-stack) · [Testing Evidence](#6-testing-evidence--known-limitations) · [Team & AI Disclosure](#8-team-cavemens--individual-contributions)

</div>

---

## 1. Problem & Solution Overview

Freelancers and small teams routinely receive incomplete project requests over chat or email:

> *"Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments, doctor profiles, and an appointment booking form. We'll share the clinic photos and text soon. Keep it simple and mobile-friendly."*

Informal messages like this leave critical decisions unanswered—page count, visual references, booking routing, content handover deadlines, and definition of done. In our Round 1 survey of 15 practitioners, **66.7%** cited missing features and **46.7%** cited missing deadlines as the top causes of rework and scope creep.

### How BriefReady Solves It (Before Work Begins)

| Step | Action | Outcome |
| :---: | :--- | :--- |
| **01** | **Paste & Pin Original** | Displays the client's exact raw message side-by-side with the review (or loads a sample via **Demo Mode**). |
| **02** | **Classify & Quote** | Labels every point as **Confirmed**, **Unclear**, or **Missing**—anchoring confirmed and unclear items to verbatim phrases. |
| **03** | **Resilient Multi-LLM Verification** | Runs **Gemini 3.5** with automatic retries and **Groq / OpenAI** fallback APIs, followed by a substring quote verifier so no unverified detail is presented as fact. |
| **04** | **Edit & Copy to Client** | Generates an editable brief, a `To be confirmed` checklist, and ranked clarifying questions ready to copy in one click. |

---

## 2. Completed Features (Round 2 MVP)

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Source-Anchored & Resilient Analysis</h3>
      <ul>
        <li><b>Side-by-Side Original Wording:</b> Keeps the pasted request pinned next to the structured review for instant verification.</li>
        <li><b>Three-Way Classification:</b> Separates <code>Confirmed</code> facts, <code>Unclear</code> vague terms (<i>"modern"</i>, <i>"ASAP"</i>, <i>"simple"</i>, <i>"soon"</i>), and <code>Missing</code> decisions.</li>
        <li><b>Multi-Retry & Fallback Pipeline:</b> Uses <b>Gemini 3.5</b> with automatic retries and automatic failover to <b>Groq</b> and <b>OpenAI</b> APIs, paired with a verbatim substring quote verifier.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Human-in-the-Loop Workflow</h3>
      <ul>
        <li><b>Inline Editable Brief & Checklist:</b> Edit brief fields, add/remove deliverables, and refine questions directly in the browser.</li>
        <li><b>Prioritised Client Questions:</b> Generates concise, ranked questions with one-click copy buttons for email or chat.</li>
        <li><b>Zero-Friction & Privacy-First:</b> No login wall, built-in <b>Demo Mode</b>, in-app PII privacy reminder, and <code>sessionStorage</code> persistence without database storage.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 3. System Architecture & Tech Stack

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
