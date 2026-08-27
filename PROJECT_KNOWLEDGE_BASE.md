# AIVI Intelligence Design System & Engineering Knowledge Base

> **Master Handover Document for AI Agents, LLM Models & Engineering Collaborators**
> 
> *This document provides an exhaustive, authoritative record of the entire design journey, architectural decisions, product facts, inspiration benchmarks, code structure, and future roadmap for AIVI Intelligence.*

---

## 1. Company Profile & Authentic Facts

- **Company Name**: AIVI Intelligence Private Limited
- **Brand Wordmark**: AIVI Intelligence
- **Headquarters**: Medical College Road, Basharatpur, Gorakhpur, Uttar Pradesh 273004, India
- **Core Mission**: *"Built for Bharat. Proven Before It's Promised."* — Building vertical AI operating systems and production software for Indian enterprises, universities, hospitals, legal advocates, and developers.
- **Legal & Regulatory Credentials**:
  - **DPIIT Recognition**: `DIPP162791` (Department for Promotion of Industry and Internal Trade, Govt. of India)
  - **CIN**: `U72900UP2024PTC198421` (Ministry of Corporate Affairs)
  - **MSME UDYAM**: `UDYAM-UP-30-0089123`
  - **Global Ecosystem**: Official **NVIDIA Inception** Global Program Member
  - **Indic AI Partner**: Powered by **Sarvam AI** for native Indic vernacular speech and language models
  - **Ecosystem Partner**: **Zoho for Startups**
- **Contact & Communications**:
  - Official Email: `contact@aivilabs.com`
  - Founder Email: `rishi@aivilabs.com`
  - Direct Founder WhatsApp / Phone: `+91 94508 81223` (`+919450881223`)
  - Operational Hours: Monday – Saturday: 9:00 AM – 7:00 PM IST

---

## 2. Live Products & Technical Realities

### A. Hack My Website (Cybersecurity SaaS · LIVE)
- **Live Production URL**: [https://hackmywebsite.io/](https://hackmywebsite.io/)
- **Core Purpose**: Automated web security scanner for modern web applications, Next.js, React, Node.js, and FastAPI stacks.
- **Technical Capabilities**:
  - Automated multi-engine scanning combining **OWASP ZAP** (DAST), **Nuclei v3** (CVEs), and **Semgrep** (SAST).
  - Evaluates 200+ security checks non-destructively in 3–8 minutes.
  - DNS TXT ownership verification in seconds to guarantee legal compliance.
  - Proprietary **0–100 AI Launch Score** (Launch Ready 85–100, Action Recommended 70–84, High Risk 50–69, Blocker 0–49).
  - **1-Click IDE Fix Prompts**: Copy-paste remediation prompts tailored for **Cursor**, **Claude Code**, and **Windsurf**.

### B. AIVI Campus & Career OS (Career Tech AI · LIVE)
- **Live Production URLs**: [https://aivilabs.com/](https://aivilabs.com/) & [https://campus.aivilabs.com/](https://campus.aivilabs.com/)
- **Core Purpose**: Institutional placement command center and student career intelligence platform built for Indian engineering and higher education campuses.
- **Technical Capabilities**:
  - **Resume Studio v2**: ATS parsing, scoring (0–100), keyword density, and bullet impact enhancement in under 2.5 seconds.
  - **Vernacular Voice AI Mock Interviews**: Powered by **Sarvam AI** speech models supporting Hindi, Hinglish, and regional languages alongside English.
  - **Job Fit Analysis**: Real-time role alignment and skill gap roadmaps.
  - **Placement Cell Cohort Analytics**: 360° student batch analytics for university training & placement officers.

### C. RankMind AI (AI Search & GEO · LIVE)
- **Live Production URL**: [https://aivisibilityinsights.com/](https://aivisibilityinsights.com/)
- **Core Purpose**: Generative Engine Optimization (GEO) platform tracking brand visibility, citations, and authority inside conversational AI engines.
- **Technical Capabilities**:
  - Continuous prompt citation audits across **ChatGPT (GPT-4o)**, **Perplexity AI**, **Claude 3.5**, and **Google Gemini (AI Overviews)**.
  - **Bharat Visibility Index (BVI)** and real-time AI Share of Voice monitoring.
  - Knowledge graph analysis to reverse-engineer generative prompt recommendations.

### D. NYAYA-DRAFT (Legal Tech Suite · PILOT)
- **Subpage Route**: `/products/nyaya-draft/`
- **Core Purpose**: Bilingual legal intelligence and pleadings studio for Indian advocates and judiciary.
- **Technical Capabilities**:
  - Automated statutory dual-mapping between legacy IPC/CrPC and current **Bharatiya Nyaya Sanhita (BNS)**, BNSS, and BSS.
  - Format-accurate High Court petitions, bail applications, affidavits, and statutory notices.
  - Private air-gapped data governance ensuring client privilege and zero model training on user briefs.

### E. AIVI CareOS (Healthcare HMS · PILOT)
- **Subpage Route**: `/products/aivi-careos/`
- **Core Purpose**: Lightweight, ABDM-compliant hospital management system for Tier-2/3 Indian nursing homes and polyclinics.
- **Technical Capabilities**:
  - Full **ABDM M1 / M2 / M3** compliance (instant ABHA digital health ID creation & locker sync).
  - Doctor voice prescriptions in Hindi/English with structured Rx printing.
  - Offline-first clinic architecture with automated WhatsApp OPD queuing.

### F. Secondary Product Archives
- **DocuGen AI**: Free document generator for PRDs, SOWs, BRDs, and legal templates.
- **AIVI DMS**: Enterprise document repository with OCR ingestion, audit logs, and retention policies.
- **Pulse CRM**: Lightweight conversational CRM for Indian MSMEs and regional distributors.
- **NoticeKavach**: Automated GST and legal notice categorization and triage engine.

---

## 3. The 3 Design Iterations & Live Deployments

To ensure absolute design flexibility and prevent mixing design systems, we developed and deployed **three distinct, self-contained versions**:

```
/Users/rishi/AIVI/Design/
├── design-1-bookmarkify/     ➔ Live: https://aivi-bookmarkify.vercel.app
├── design-2-celigo/          ➔ Live: https://aivi-celigo.vercel.app
├── design-3-agenta/          ➔ Live: https://aivi-agenta.vercel.app
└── v2/                       ➔ Active working directory for ongoing iterations
```

### 🎨 Version 1: `design-1-bookmarkify`
- **Live URL**: [https://aivi-bookmarkify.vercel.app](https://aivi-bookmarkify.vercel.app)
- **Design Archetype**: **Bookmarkify.io**
- **Visual Identity**:
  - Warm neutral off-white canvas (`#FAFAF9` / `#FFFFFF`) with generous whitespace.
  - Single confident brand orange accent (`#f97316` / `rgb(249, 115, 22)`).
  - Rounded-2xl / rounded-3xl cards (16–24px) with low-contrast ambient shadows.
  - Minimal pill navigation with top pill CTA button.
  - "Explore by category" horizontal clickable chip navigation pills (`Cybersecurity`, `AI Search`, `Career Tech`, `Legal AI`, `Healthcare HMS`).
  - Alternating left/right feature rows with Challenge / Execution / Impact cards.
  - Flat grayscale trust badge strip (*DPIIT, NVIDIA Inception, Sarvam AI, Zoho*).
  - 3 clean quote testimonial cards with circular avatar initials.
  - Single-open accordion FAQ and side-by-side contact form + headquarters block.

### 🌌 Version 2: `design-2-celigo`
- **Live URL**: [https://aivi-celigo.vercel.app](https://aivi-celigo.vercel.app)
- **Design Archetype**: **Celigo.com** + **BRIX Agency**
- **Visual Identity**:
  - Dark obsidian `#05070E` canvas illuminated by an expansive radial glowing aura (cyan `#06b6d4`, fuchsia `#d946ef`, orange `#f97316`).
  - Confident centered typography: *"Built for Bharat. Proven Before It's Promised."*
  - Primary high-contrast pill CTA (`[Explore the Platforms]`) + glass pill (`[Book a Founder Demo]`).
  - **Floating Showcase Window (Interactive Node Workflow Builder)**:
    - *Hack My Website Node Graph*: `Domain Ingest` ➔ `200+ Multi-Audit (ZAP/Nuclei/Semgrep)` ➔ `AI Fix Prompt` ➔ `Patch Verified`.
    - *Campus OS Node Graph*: `Resume Studio v2` ➔ `Sarvam Voice Mock AI` ➔ `Placement Analytics` ➔ `Corporate Offer`.
    - *RankMind Node Graph*: `Prompt Scrape` ➔ `LLM Citations (GPT-4o/Perplexity/Claude)` ➔ `Knowledge Graph` ➔ `AI Recommended`.
    - Real-time customer 5.0 ★ verified review verdict strip inside the cockpit.
  - **BRIX Agency 3D Product Showcase (Below Hero)**: Horizontal brand selector cards + large 3D split showcase cards with colored device canvas.

### ⚡ Version 3: `design-3-agenta`
- **Live URL**: [https://aivi-agenta.vercel.app](https://aivi-agenta.vercel.app)
- **Design Archetype**: **Agenta Template** (`template-agenta.vercel.app`) + **BRIX Agency**
- **Visual Identity**:
  - Deep dark luxury aesthetic (`#05070B` / `#000000`) with electric aqua `#A8F1F7` highlights.
  - Line-divided eyebrow pill: `[--- (DPIIT Recognized Startup · HQ Gorakhpur, UP) ---]` with pulsing aqua dot.
  - **Agenta Signature Typography**:
    - Line 1: Bold modern sans (*"Built for Bharat."*)
    - Line 2: Flowing editorial script in glowing aqua (*"Proven before it's promised."* in `#A8F1F7`).
  - **Agenta Button Cluster**: Glowing Aqua pill (`[Begin Now]`) + Dashed-border capsule (`[Book Founder Demo]`).
  - **Double Animated Infinite Marquee Ticker (`MarqueeTicker`)**:
    - Row 1 (Left animation): 9 interactive product & badge pills (`Hack My Website`, `RankMind AI`, `Campus OS`, `NYAYA-DRAFT`, `AIVI CareOS`, `Sarvam AI`, `200+ Audits`, `DPIIT Recognized`).
    - Row 2 (Right animation / reversed): 10 technical pills (`OWASP ZAP`, `Nuclei CVEs`, `Semgrep SAST`, `1-Click Cursor Fix`, `BNS Mapping`, `ABDM M1/M2/M3`, `ATS Resume Studio`, `FastAPI & Celery`).
  - Curved showcase window + BRIX 3D split product cards.

---

## 4. Inspiration Synthesis Matrix

| Inspiration Benchmark | Elements Borrowed & Integrated | Implementation Location |
| :--- | :--- | :--- |
| **Bookmarkify.io** | Off-white canvas, orange `#f97316` accent, category chips, whitespace, rounded-3xl cards. | `design-1-bookmarkify/` |
| **Mintlify.com** | Product tab switcher inside hero visual, interactive code box, 1-click prompt copy. | `hero-workflow-window.tsx`, `product-mockup.tsx` |
| **Mistral.ai** | Bold geometric sans display typography, tight tracking, flat single-row grayscale trust badges. | `hero.tsx`, `trust-strip.tsx` |
| **Auxia.io** | Bento grid value proposition cards, ambient radial glow borders, hover lift physics. | `why-aivi.tsx` |
| **Caret.so** | Translucent floating pill navbar, tactile spring clicks (`scale: 0.98`), frosted glass modals. | `navbar.tsx`, `demo-modal.tsx` |
| **Relace.ai** | Dark-mode developer security cockpit, live radial score meters (92/100 Launch Score). | `product-mockup.tsx` |
| **Quartr.com** | Comprehensive regulatory disclosures (DPIIT, CIN, UDYAM), side-by-side corporate contact block. | `footer.tsx`, `contact-section.tsx` |
| **Celigo.com** | Cosmic glowing radial aura, node flow builder diagram (`Domain Ingest ➔ Audit ➔ Fix ➔ Verified`). | `design-2-celigo/src/components/hero.tsx` |
| **BRIX Agency** | Horizontal brand selector strip + large 3D split showcase cards with colored device canvas. | `core-platforms.tsx` |
| **Agenta Template** | Pitch black luxury theme, editorial script headline, line dividers, aqua pills, double infinite marquee. | `design-3-agenta/` |

---

## 5. Technical Stack & Standards

- **Frontend Framework**: Next.js 15 (App Router, Turbopack, static page generation)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v3 with custom design tokens (`accent`, `surface`, `neutral`, `shadow-card`, `rounded-3xl`)
- **Animation Engine**: Framer Motion 12 (spring physics `stiffness: 300, damping: 25`, viewport scroll triggers `whileInView`, tab crossfades `AnimatePresence`)
- **Icons**: Lucide React with unified 1.5–1.75 stroke widths
- **Typography**: Inter, Plus Jakarta Sans, JetBrains Mono, and editorial serif italics
- **TypeScript**: Strict mode enabled with 0 type errors (`npx tsc --noEmit` clean)
- **Production Deployments**: Deployed globally across Vercel Edge Network

---

## 6. Guidelines for Future AI Models & Developers

When making subsequent edits or feeding this repository to a new AI model:
1. **Preserve Authentic Product Facts**: Never fabricate product features, pricing, or government registrations. Use the verified data in `src/lib/data.ts`.
2. **Color Integrity**: Maintain AIVI's signature orange accent (`#f97316`) and Agenta aqua (`#A8F1F7`) as primary highlight colors. Do not introduce arbitrary brand colors.
3. **Route Integrity**: Do not break existing routes:
   - `/` (Home Landing)
   - `/products/nyaya-draft/`
   - `/products/aivi-careos/`
   - `/about/`
   - `/careers/`
   - `/contact/`
   - `/faq/`
   - `/resources/`
4. **Working Directory for New Edits**: All future prompts and iterations should be performed inside **`/Users/rishi/AIVI/Design/v2/`** or in a new designated version folder (`v3/`, etc.).

---

## 7. Future Scope & Roadmap

Upcoming planned enhancements for future iterations:
- **Interactive Security WebAssembly Playground**: Allow visitors to run a live simulated sandbox scan directly inside the browser on HackMyWebsite.
- **Sarvam AI Indic Speech Streaming Widget**: Real-time microphone input for visitors to test vernacular mock interview speech-to-text in Hindi and Hinglish.
- **Real-Time GEO Share-of-Voice Calculator**: An interactive calculator on RankMind AI allowing brands to type their website and calculate estimated AI search share of voice.
- **Interactive ABDM Patient Locker Simulator**: Interactive ABHA card generation demo on CareOS.
- **Legal Clause Diff Viewer**: Visual side-by-side IPC vs. BNS statutory code converter for NYAYA-DRAFT.
- **Backend API Form Webhook**: Connect the Contact form and Founder Demo modal to a live FastAPI / Supabase endpoint or Zoho CRM webhook.
