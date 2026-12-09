# BriefReady

> **Turn one pasted project request into an editable brief, deliverables checklist, and list of clarifying questions — separating confirmed facts from unclear wording and missing decisions.**

![Team](https://img.shields.io/badge/Team-Cavemens-1e293b?style=for-the-badge)
![Status](https://img.shields.io/badge/Phase-Round%202%20Build-2563eb?style=for-the-badge)
![Frontend](https://img.shields.io/badge/Frontend-React.js%20%7C%20Tailwind%20CSS-0ea5e9?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express.js-16a34a?style=for-the-badge)

---

## Overview

Freelancers and small teams routinely receive project requests via chat messages or emails that look like:

> *"Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments, doctor profiles, and an appointment booking form. We'll share the clinic photos and text soon. Keep it simple and mobile-friendly."*

Informal messages like this leave critical decisions unanswered—such as exact deadlines, visual references, booking logic, content ownership, and what *"done"* means. Guessing leads to rework, delays, scope creep, and client disputes.

**BriefReady** solves this upfront before a price is quoted or work begins. It parses a pasted project request, anchors every extracted requirement to the client's exact words, flags subjective terms, marks unstated items as **`To be confirmed`**, and generates an editable brief and prioritized follow-up questions ready to copy and send.

---

## Core Principles & How It Works

BriefReady classifies every requirement into three clear categories and **never presents an assumption as a confirmed fact**:

| Classification | What It Means | Example (`"Build a modern website quickly"`) |
| :--- | :--- | :--- |
| **Confirmed** | Stated explicitly in the request, shown with the client's exact quoted phrase. | `"website"` |
| **Unclear** | Vague or subjective wording open to interpretation, quoted and flagged. | `"modern"`, `"quickly"` |
| **Missing** | Crucial project decisions not mentioned in the text, marked **`To be confirmed`**. | Number of pages, features, content owner, deadline, definition of done |

### 3-Phase Product Workflow

1. **Input & Extraction**
   * Paste raw chat or email text.
   * Pin the original wording side by side for reference.
   * Extract explicit deliverables, dates, features, and owners.
2. **Analysis & Generation**
   * Classify items into **Confirmed**, **Unclear**, and **Missing**.
   * Flag vague terms (`"modern"`, `"ASAP"`, `"simple"`, `"soon"`).
   * Generate a structured draft brief, deliverables checklist, and Definition of Done with unknowns marked **`To be confirmed`**.
3. **Review & Export**
   * Review prioritized clarifying questions ranked by impact.
   * Edit any brief field, checklist item, label, or question inline in the browser.
   * Copy the finalized brief or client questions in one click to send manually.

---

## Key Features (MVP Scope)

* **Side-by-Side Source Traceability:** View the original pasted message alongside every extracted point and exact supporting quote.
* **Three-Level Requirement Classification:** Automatic separation of **Confirmed**, **Unclear**, and **Missing** details.
* **Vague-Term Highlighting:** Flags subjective phrases so expectations are clarified before work starts.
* **Editable Brief & Deliverables Checklist:** Full inline editing in the browser with **`To be confirmed`** placeholders for unresolved items.
* **Prioritized Client Questions:** Actionable, non-repetitive questions ready to copy and send via email or chat.
* **Privacy-First Session Handling:** No login required, no database storage of client requests, API keys secured on the backend, and one-click session clearing.

### Out of Scope (By Design)
To stay fast, focused, and reliable, BriefReady intentionally does **not** include user accounts/authentication, payment processing, automated email/WhatsApp sending, task tracking/PM dashboards, or external platform integrations (Gmail, Slack, Trello).

---

## Architecture & Tech Stack

BriefReady uses a **hybrid analysis engine** combining LLM extraction with rule-based validation, predefined templates, and strict schema validation so unverified details cannot slip in as confirmed facts.

```text
[ User ] 
   │
   ▼
[ React.js + Tailwind CSS Frontend ]  ◄── Inline Editing & Session Storage
   │  (REST API / JSON via Axios)
   ▼
[ Node.js + Express.js Backend ]     ◄── Protected API Keys & Error Handling
   │
   ▼
[ Hybrid Analysis Engine ]
   ├── LLM API (Google Gemini API / OpenAI API)
   ├── Predefined Brief & Checklist Templates
   └── Rule-Based Quote Verification & Zod JSON Schema Validation
```

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, Axios, Lucide React |
| **Backend** | Node.js, Express.js (REST API) |
| **AI & Validation** | Google Gemini API / OpenAI API, Zod (schema validation), Rule-based quote verification |
| **Data Format** | JSON |

---

## Getting Started

> *Note: Repository structure and setup commands below reflect the planned Round 2 MVP build.*

### Prerequisites
* **Node.js** (v18+ recommended) and **npm**
* An API key for **Google Gemini API** or **OpenAI API**

### Installation & Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/briefready.git
   cd briefready
   ```

2. **Setup the Backend**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file inside `server/`:
   ```env
   PORT=5000
   LLM_PROVIDER=gemini
   GEMINI_API_KEY=your_api_key_here
   ```
   Start the backend server:
   ```bash
   npm run dev
   ```

3. **Setup the Frontend**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal).

---

## Roadmap

* **Round 1 — The Plan:** Problem validation (primary survey + secondary research), workflow specification, hybrid architecture design, and responsible-design guardrails. *(Completed)*
* **Round 2 — The Build:** End-to-end working MVP, hybrid LLM + rule-based parser, inline editing, one-click export, and testing against 15+ real informal project requests and user checks. *(In Progress)*
* **Round 3 — The Finish:** Improved project-type detection, higher requirement classification accuracy, accessibility/usability refinements, and final documentation.
* **Future Scope (Post-Event):** PDF export, custom checklist formatting, user accounts & saved briefs, team collaboration, multilingual/Hinglish request support, and PM tool integrations.

---

## Team Cavemens

| Member | Primary Role | Backup Role | Core Focus |
| :--- | :--- | :--- | :--- |
| **Vaibhav Malik** *(Team Leader)* | Tech & Solution Lead | Product Lead | Architecture, frontend/backend development, LLM API & rule-based validation, testing & debugging |
| **Vaibhav Tomer** | Problem & Product Lead | Research Lead | Problem definition, product scope, feature priorities, requirement-accuracy alignment |
| **Sristhi Singh** | Research & Evidence Lead | Problem Lead | User research, real-world request benchmarking, usability testing & evidence |
| **Tanish Kumar** | Responsible Design & Document Lead | Research Lead | UI design, accessibility, privacy/human-oversight guardrails, documentation |

---

## Responsible Design & Transparency

* **Human-in-the-Loop:** BriefReady is a decision-support tool—nothing is automatically sent to clients, and users retain full control to edit labels, briefs, and questions.
* **Data Minimization:** Pasted requests are processed in memory/HTTPS transit and stored only temporarily in browser session storage; an in-app notice reminds users to remove sensitive client PII before pasting.
* **AI & Tooling Disclosure:** Planning and documentation in Round 1 utilized Google Gemini, Claude, Mermaid Live, Google Forms, and Google Drive. All libraries, models, and external resources used in Rounds 2 and 3 are tracked in the project disclosure log.