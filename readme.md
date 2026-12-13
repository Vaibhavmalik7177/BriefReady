cat << 'EOF' > README.md
# BriefReady

**Turn unstructured client project requests into clear, quote-backed, editable project briefs—without presenting assumptions as facts.**

- **Live Deployed App (No Login Required):** [https://brief-ready-sable.vercel.app/](https://brief-ready-sable.vercel.app/)
- **Public Source Repository:** [https://github.com/Vaibhavmalik7177/BriefReady](https://github.com/Vaibhavmalik7177/BriefReady)
- **Team:** Cavemens (CodeEncoders Hackathon — Round 2: The Build)

---

## 1. Problem & Solution Overview

Freelancers and small teams frequently receive incomplete project requests over chat or email—such as *"Build a modern website quickly"*. Critical details like page count, core features, content ownership, deadlines, and definition of done are often missing or vague. Guessing these details leads to scope creep, rework, and client misunderstandings (in our Round 1 survey of 15 practitioners, **66.7%** cited missing features and **46.7%** cited missing deadlines as the top gaps).

**BriefReady** resolves ambiguity at the very first step before pricing or development begins:
1. Users paste a raw client message (or load a sample request via built-in **Demo Mode**).
2. BriefReady displays the **exact original wording** side by side with the structured review.
3. Every requirement is classified into **Confirmed** (with verbatim quote), **Unclear** (vague wording quoted and flagged), or **Missing** (unsettled decision).
4. It generates an **editable draft brief**, a **deliverables checklist** (marking open fields as `To be confirmed`), and a **prioritised list of clarifying questions** ready to copy and send manually to the client.

---

## 2. Completed Features (Round 2 MVP)

- **Side-by-Side Source Traceability:** Pins the pasted client message alongside the generated review so every extracted point can be verified against the original text.
- **Three-Way Classification (`Confirmed` / `Unclear` / `Missing`):** Extracts explicit deliverables, features, dates, and constraints while flagging subjective terms (`modern`, `simple`, `ASAP`, `soon`) and unsettled decisions.
- **Verbatim Substring Quote Verifier:** Programmatically checks that every `Confirmed` and `Unclear` quote returned by the LLM appears verbatim in the original input, downgrading unverified claims instead of presenting assumptions as facts.
- **Editable Brief & Deliverables Checklist:** Supports full inline editing of brief fields, checklist items, and questions directly in the browser, with `sessionStorage` persistence across page refreshes.
- **Prioritised Client Questions & One-Click Copy:** Produces a short, ranked list of follow-up questions with one-click copy buttons for manual delivery via chat or email.
- **Built-In Demo Mode & Privacy Guardrail:** Includes one-click sample requests for instant testing, an in-app privacy reminder to remove client names/confidential info, and stateless session-only handling (no user login or database storage).

---

## 3. System Architecture & Tech Stack

### Architecture Flow
```text
User (Browser)
  │
  ▼
React + TypeScript Frontend (Vite + Tailwind CSS v4 + Motion)
  │  POST /api/analyze (HTTPS JSON)
  ▼
Node.js / Express Backend
  ├── Input & Schema Validation (Zod)
  ├── LLM Structured Extraction (Google Gemini 2.5 Flash API)
  └── Substring Quote Verifier (Ensures verbatim source evidence)
  │
  ▼
Structured Project Brief JSON ──► Inline Editing & One-Click Copy
