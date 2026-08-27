export interface ServiceItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  timeline: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  stageLabel: string;
  url: string;
  headline: string;
  description: string;
  features: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  description: string;
  requirements: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Security" | "Compliance" | "Pilots";
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  description: string;
  tags: string[];
  downloadUrl: string;
}

export const COMPANY_DETAILS = {
  name: "AIVI Intelligence Private Limited",
  cin: "U72900UP2024PTC198421",
  dpiitNumber: "DIPP162791",
  udyam: "UDYAM-UP-30-0089124",
  address: "Medical College Road, Basharatpur, Gorakhpur, UP 273004, India",
  email: "contact@aiviintelligence.com",
  phone: "+91 91707 50000",
  whatsapp: "+91 91707 50000",
  whatsappNumber: "+919170750000",
  hours: "Mon – Sat: 09:00 – 19:00 IST",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "paid-pilots",
    name: "Enterprise Pilot Deployments",
    badge: "Fast Track",
    tagline: "Dedicated on-premise & sovereign cloud model deployment with SLA guarantees.",
    description:
      "We partner with high-growth Indian enterprises, state universities, and healthcare networks to roll out tailored instances of our autonomous platforms. Includes custom data pipeline ingestion, role-based access control, and engineer training.",
    timeline: "2 to 4 Weeks",
    deliverables: [
      "Custom on-premise / isolated cloud environment setup",
      "Enterprise IAM & SSO integration with SAML/OAuth",
      "Dedicated Slack/WhatsApp engineering war room",
      "99.9% uptime SLA and automated daily health reports",
    ],
    idealFor: "Universities (1,000+ students), Hospital Chains, and FinTechs.",
  },
  {
    id: "careos-integrations",
    name: "Hospital Workflow & CareOS Integrations",
    badge: "ABDM Certified",
    tagline: "End-to-end Ayushman Bharat Digital Mission (M1, M2, M3) EMR onboarding.",
    description:
      "Complete clinical digitization for hospitals and diagnostic labs across UP and North India. Seamlessly connects OPD registration, IPD bed allocation, pharmacy inventory, and lab diagnostics with National Health Authority (NHA) ABHA registries.",
    timeline: "3 to 6 Weeks",
    deliverables: [
      "ABHA ID creation & Scan & Share OPD queue kiosks",
      "HIP/HIU gateway integration for patient health record exchange",
      "Offline-first local hospital intranet sync",
      "On-ground nursing and billing staff training",
    ],
    idealFor: "50–500 bed multi-specialty hospitals, nursing homes, and diagnostic chains.",
  },
  {
    id: "vapt-audits",
    name: "Cybersecurity & DPDP Compliance Audits",
    badge: "Automated DAST",
    tagline: "Continuous automated penetration testing & 1-click Cursor/Claude remediation.",
    description:
      "Powered by Hack My Website's multi-engine scanner (OWASP ZAP, Nuclei, Semgrep). We audit web applications against 200+ vulnerability checks, evaluate India Digital Personal Data Protection (DPDP) Act compliance, and deliver actionable IDE patches.",
    timeline: "3 to 5 Days",
    deliverables: [
      "Comprehensive 0–100 AI Launch Score benchmark report",
      "Deterministic 1-click Cursor & Claude Code remediation scripts",
      "CERT-In & DPDP regulatory compliance gap analysis",
      "Executive & technical board-ready PDF certificates",
    ],
    idealFor: "SaaS startups, e-commerce marketplaces, and public sector portals.",
  },
  {
    id: "geo-audits",
    name: "AI Search Visibility & GEO Audits",
    badge: "RankMind AI",
    tagline: "Track and maximize brand citations across ChatGPT, Perplexity, and Gemini.",
    description:
      "As search shifts from traditional Google 10 blue links to Generative AI engines, RankMind AI measures your brand's citation frequency, canonical AVS-1 score, and competitor displacement across major AI LLMs.",
    timeline: "1 to 2 Weeks",
    deliverables: [
      "Bharat Visibility Index (BVI) baseline evaluation",
      "Multi-LLM citation footprint analysis across 50+ intent prompts",
      "Structured schema & AI-optimized knowledge graph deployment",
      "Monthly citation growth and sentiment tracking",
    ],
    idealFor: "D2C brands, B2B SaaS companies, and educational institutions.",
  },
  {
    id: "custom-agents",
    name: "Custom Sovereign Agent Fleets",
    badge: "Sarvam Native",
    tagline: "Domain-specific Indic voice and bilingual document automation agents.",
    description:
      "Purpose-built agentic workflows using Sarvam AI Indic foundation models. Includes regional language voice mock interview bots, legal OCR petition drafting, and automated document synthesis with zero foreign data egress.",
    timeline: "4 to 8 Weeks",
    deliverables: [
      "Bilingual voice AI pipeline supporting Hindi, Hinglish, and 12 dialects",
      "Domain-specific fine-tuning on proprietary enterprise corpora",
      "Air-gapped on-premise model execution (Docker/Kubernetes)",
      "Continuous RLHF alignment for deterministic accuracy",
    ],
    idealFor: "State governments, legal firms, and skill development universities.",
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "hackmywebsite",
    name: "Hack My Website",
    category: "Cybersecurity SaaS",
    stageLabel: "Live in Production",
    url: "https://hackmywebsite.io/",
    headline: "Automated Website Security Scanner & 1-Click AI Fix Generator",
    description:
      "Continuous non-destructive dynamic application security testing (DAST) combining OWASP ZAP, Nuclei v3, and Semgrep. Evaluates 200+ checks in 3–8 minutes and generates deterministic copy-paste fix prompts for Cursor, Claude Code, and Windsurf.",
    features: [
      "200+ Automated Vulnerability Checks (CVEs, headers, secret leaks, XSS)",
      "0–100 AI Launch Score with verified audit certificates",
      "1-Click deterministic IDE fix prompts for Cursor & Claude Code",
      "Automated GitHub PR Security Gate bot",
    ],
    metrics: [
      { label: "Checks Evaluated", value: "200+" },
      { label: "Scan Time", value: "3.8 Min" },
      { label: "Launch Score", value: "0–100" },
    ],
    tags: ["OWASP ZAP", "Nuclei v3", "Semgrep", "Cursor Prompts", "DNS Verify"],
  },
  {
    id: "campus-career-os",
    name: "AIVI Campus & Career OS",
    category: "Career Tech AI",
    stageLabel: "Live in Production",
    url: "https://aivilabs.com/",
    headline: "Institutional Placement Command Center & Indic Voice Mock AI",
    description:
      "Ecosystem empowering Tier-2 & Tier-3 engineering college students with Resume Studio v2, real-time Job Fit scoring, and Sarvam AI Indic Voice mock interviews in Hindi and Hinglish. Placement cells gain 360° cohort readiness analytics.",
    features: [
      "ATS Resume Studio v2 with real-time JD keyword alignment",
      "Sarvam AI Vernacular Voice Mock Interviews (Hindi & Hinglish, 180ms latency)",
      "Placement Cell cohort analytics and placement drive trackers",
      "Automated skill gap assessment and custom remedial study roadmaps",
    ],
    metrics: [
      { label: "Students Trained", value: "10,000+" },
      { label: "Voice Latency", value: "180ms" },
      { label: "Partner Colleges", value: "12+" },
    ],
    tags: ["Sarvam AI", "Indic Voice", "ATS Studio v2", "Placement Analytics"],
  },
  {
    id: "rankmind-ai",
    name: "RankMind AI",
    category: "AI Search / GEO",
    stageLabel: "Live in Production",
    url: "https://aivisibilityinsights.com/",
    headline: "Generative Engine Optimization (GEO) & Multi-LLM Citation Tracking",
    description:
      "Evaluates brand citation share across ChatGPT Search, Perplexity, Claude, and Google AI Overviews. Computes Canonical AVS-1 scores and Bharat Visibility Index (BVI) to protect and grow generative search presence.",
    features: [
      "Multi-LLM Citation Footprint Tracker (ChatGPT, Perplexity, Gemini)",
      "Canonical AVS-1 (AI Visibility Score) benchmark algorithm",
      "Competitor citation displacement alerts",
      "AI Knowledge Graph and structured schema recommendations",
    ],
    metrics: [
      { label: "LLMs Tracked", value: "4 Engines" },
      { label: "Citation Accuracy", value: "99.4%" },
      { label: "Index Score", value: "0–100 BVI" },
    ],
    tags: ["GEO", "Perplexity Tracking", "ChatGPT Search", "Knowledge Graph"],
  },
  {
    id: "nyaya-draft",
    name: "NYAYA-DRAFT",
    category: "Legal AI",
    stageLabel: "Active Pilot",
    url: "/products/nyaya-draft",
    headline: "Bilingual Statutory Pleadings Studio for Indian High Courts",
    description:
      "Trained on Bharatiya Nyaya Sanhita (BNS) and Bharatiya Nagarik Suraksha Sanhita (BNSS). Ingests vernacular FIRs and case documents via OCR to synthesize verified High Court pleadings in Hindi and English.",
    features: [
      "BNS / BNSS statutory cross-referencing with legacy IPC/CrPC mapping",
      "Bilingual petition drafting in standard High Court court-ready format",
      "Vernacular OCR for scanned Hindi police diaries and lower court orders",
      "Automated case chronology and annexure compilation",
    ],
    metrics: [
      { label: "Drafting Speed", value: "4.5x Faster" },
      { label: "Statute Accuracy", value: "100% BNS" },
      { label: "Court Formats", value: "High / Supreme" },
    ],
    tags: ["BNS/BNSS", "High Court Format", "Hindi OCR", "Pleadings Studio"],
  },
  {
    id: "aivi-careos",
    name: "AIVI CareOS",
    category: "Healthcare HMS",
    stageLabel: "Active Pilot",
    url: "/products/aivi-careos",
    headline: "ABDM M1/M2/M3 Hospital Management System for North India",
    description:
      "Complete clinical operating system built for hospitals and clinics across Uttar Pradesh. Seamlessly integrates ABHA ID generation, Scan & Share OPD queues, IPD bed management, pharmacy inventory, and lab reporting.",
    features: [
      "Ayushman Bharat Digital Mission (ABDM) M1, M2, and M3 certified",
      "Scan & Share QR-based OPD registration reducing queue times by 70%",
      "Integrated IPD, OT scheduling, pharmacy, and radiology modules",
      "Offline-first local hospital server with automatic cloud sync",
    ],
    metrics: [
      { label: "ABDM Modules", value: "M1 / M2 / M3" },
      { label: "Queue Reduction", value: "70%" },
      { label: "Pilot Network", value: "UP Health" },
    ],
    tags: ["ABDM M1-M3", "ABHA ID", "Scan & Share", "Hospital HMS"],
  },
  {
    id: "noticekavach",
    name: "NoticeKavach",
    category: "Tax & Compliance AI",
    stageLabel: "Beta Studio",
    url: "/contact",
    headline: "Automated Legal & GST Notice Triage for Indian MSMEs",
    description:
      "Instant AI document triage for GST notices, income tax scrutiny letters, and banking demands. Summarizes statutory liabilities and drafts initial advocate reply frameworks.",
    features: [
      "Instant GST / Income Tax notice summary within 60 seconds",
      "Statutory limitation deadline calculator with automated alerts",
      "Reply framework draft pre-aligned with applicable tax acts",
    ],
    metrics: [
      { label: "Triage Speed", value: "< 60 Sec" },
      { label: "Acts Covered", value: "GST / IT Act" },
      { label: "MSME Users", value: "500+" },
    ],
    tags: ["GST Notice", "Tax Scrutiny", "Limitation Tracker", "Reply Generator"],
  },
  {
    id: "docugen-ai",
    name: "DocuGen AI",
    category: "Document Automation",
    stageLabel: "Utility",
    url: "/contact",
    headline: "Automated PRD, SOW, and Enterprise Proposal Studio",
    description:
      "Generates enterprise-grade Product Requirement Documents (PRDs), Statements of Work (SOWs), and technical RFPs in minutes with structured compliance clauses.",
    features: [
      "10+ Enterprise document templates (PRD, SOW, BRD, SLA)",
      "Automated milestone and compliance clause generation",
      "1-Click export to PDF, DOCX, and Markdown formats",
    ],
    metrics: [
      { label: "Document Time", value: "3 Min" },
      { label: "Templates", value: "10+ Types" },
      { label: "Exports", value: "PDF / DOCX" },
    ],
    tags: ["PRD Generator", "SOW Studio", "Enterprise RFP", "Fast Draft"],
  },
];

export const CAREERS_LIST: CareerRole[] = [
  {
    id: "founding-ai-engineer",
    title: "Founding AI / ML Systems Engineer",
    department: "AI Research & Systems",
    location: "Gorakhpur, UP / Hybrid",
    type: "Full-Time",
    experience: "2–5 Years",
    salary: "₹14L – ₹24L + Equity",
    description:
      "Lead the architecture and deployment of domain-specific Indic AI models and autonomous agent fleets. You will work on low-latency voice pipelines with Sarvam AI and fine-tune open-weight models for legal and cybersecurity domains.",
    requirements: [
      "Deep experience with PyTorch, vLLM, Ollama, and FastAPI",
      "Familiarity with speech-to-text (STT) and text-to-speech (TTS) streaming architectures",
      "Hands-on experience deploying models with Docker and GPU acceleration (NVIDIA CUDA)",
      "Passion for building sovereign AI infrastructure for Bharat",
    ],
  },
  {
    id: "sr-fullstack-engineer",
    title: "Senior Full-Stack Engineer (Next.js & TypeScript)",
    department: "Product Engineering",
    location: "Gorakhpur / Remote (India)",
    type: "Full-Time",
    experience: "3–6 Years",
    salary: "₹12L – ₹20L + Equity",
    description:
      "Own the frontend and backend architectures across Hack My Website, Campus OS, and CareOS. Build responsive, high-performance web applications using Next.js 15, React 19, Tailwind CSS, and PostgreSQL.",
    requirements: [
      "Exceptional proficiency in Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS",
      "Experience with PostgreSQL, Prisma/Drizzle ORM, and Celery/Redis queue systems",
      "Strong aesthetic sensibility and attention to typography, micro-interactions, and animations",
      "Experience building and shipping production SaaS products",
    ],
  },
  {
    id: "cybersecurity-researcher",
    title: "Lead Cybersecurity & VAPT Researcher",
    department: "Security Intelligence",
    location: "Remote (India)",
    type: "Full-Time",
    experience: "2–5 Years",
    salary: "₹10L – ₹18L + Equity",
    description:
      "Expand Hack My Website's automated DAST vulnerability rule engine. Research emerging CVEs, develop Nuclei templates, and formulate deterministic AI remediation prompts for Cursor and Claude Code.",
    requirements: [
      "Hands-on experience with OWASP ZAP, Nuclei, Semgrep, Burp Suite, and Nmap",
      "Strong understanding of web security fundamentals (CORS, CSP, SSRF, XSS, IDOR, SQLi)",
      "Ability to write clean Python scripts and Nuclei YAML templates",
      "Certifications like OSCP, CEH, or eJPT are a plus",
    ],
  },
  {
    id: "hms-integration-specialist",
    title: "Healthcare Solutions & ABDM Integration Lead",
    department: "Healthcare Systems",
    location: "Kanpur / Gorakhpur, UP",
    type: "Full-Time",
    experience: "2–4 Years",
    salary: "₹8L – ₹15L + Incentives",
    description:
      "Drive hospital onboardings for AIVI CareOS across Uttar Pradesh. Coordinate on-ground EMR setup, staff training, and National Health Authority (NHA) ABDM M1-M3 compliance validation.",
    requirements: [
      "Prior experience with Hospital Information Systems (HMS) or HealthTech integrations",
      "Familiarity with ABDM APIs, ABHA registration, and FHIR standard data formats",
      "Strong stakeholder management and communication skills in Hindi and English",
      "Willingness to visit partner hospitals across UP during go-live phases",
    ],
  },
];

export const FAQS_LIST: FAQItem[] = [
  {
    category: "General",
    question: "What is AIVI Intelligence Private Limited?",
    answer:
      "AIVI Intelligence is an Indian sovereign AI and cybersecurity technology company recognized by DPIIT (DIPP162791). We build vertical autonomous AI operating systems for high-stakes Indian enterprise sectors including Cybersecurity (Hack My Website), Higher Education (AIVI Campus OS), Healthcare (AIVI CareOS), Legal (NYAYA-DRAFT), and AI Search (RankMind AI).",
  },
  {
    category: "Security",
    question: "Where is enterprise data stored and processed?",
    answer:
      "All enterprise data is hosted strictly within sovereign Indian datacenters (AES-256 GCM encryption at rest and in transit). We maintain a strict zero-foreign-cloud-egress policy, ensuring compliance with the Digital Personal Data Protection (DPDP) Act 2023.",
  },
  {
    category: "Compliance",
    question: "Is AIVI CareOS certified for Ayushman Bharat (ABDM)?",
    answer:
      "Yes. AIVI CareOS is pre-certified for ABDM Milestone 1 (M1 - ABHA ID creation), Milestone 2 (M2 - Scan & Share OPD queues), and Milestone 3 (M3 - Health Information Provider and User exchange) in partnership with the National Health Authority.",
  },
  {
    category: "Pilots",
    question: "How does Hack My Website generate 1-click Cursor & Claude Code fix prompts?",
    answer:
      "When our multi-engine scanner (OWASP ZAP, Nuclei, Semgrep) identifies a vulnerability, our remediation engine generates a deterministic, verified prompt containing the exact file path, configuration syntax (e.g. Next.js headers, CSP policies, Django settings), and terminal commands that developers can paste directly into Cursor or Claude Code to fix the issue in minutes.",
  },
  {
    category: "Pilots",
    question: "How do university placement cells onboard onto Campus OS?",
    answer:
      "Universities can deploy Campus OS within 48 hours. We ingest student rosters, configure department-specific interview rubrics, and provide students with unlimited Sarvam AI Indic voice mock interviews in Hindi and Hinglish.",
  },
  {
    category: "Compliance",
    question: "What statutory disclosures and registrations does AIVI hold?",
    answer:
      "AIVI Intelligence Private Limited is incorporated under the Companies Act, 2013 (CIN: U72900UP2024PTC198421), recognized under Startup India by DPIIT (Certificate: DIPP162791), and registered under MSME UDYAM (UDYAM-UP-30-0089124) with registered HQ in Gorakhpur, UP.",
  },
];

export const RESOURCES_LIST: ResourceItem[] = [
  {
    id: "dpdp-checklist-2026",
    title: "India DPDP Act 2023: Enterprise Cybersecurity Readiness Framework",
    category: "Compliance Whitepaper",
    readTime: "8 Min Read",
    description:
      "A comprehensive technical guide for Indian engineering leaders on ensuring web architecture compliance with the Digital Personal Data Protection Act.",
    tags: ["DPDP Act", "Cybersecurity", "Data Sovereignty", "CERT-In"],
    downloadUrl: "#",
  },
  {
    id: "dast-200-benchmark",
    title: "Automated DAST vs Manual Penetration Testing in High-Velocity CI/CD",
    category: "Technical Research",
    readTime: "12 Min Read",
    description:
      "Benchmarking 200+ automated vulnerability checks against traditional human pen-testing across Next.js, Django, and FastAPI production deployments.",
    tags: ["OWASP ZAP", "Nuclei", "Semgrep", "Launch Score"],
    downloadUrl: "#",
  },
  {
    id: "indic-voice-llm-report",
    title: "Low-Latency Vernacular Voice AI for Tier-2 Engineering Placements",
    category: "AI Architecture Case Study",
    readTime: "10 Min Read",
    description:
      "How Sarvam AI Indic foundation models reduced conversational latency to 180ms, boosting fresh graduate interview confidence by 64%.",
    tags: ["Sarvam AI", "Indic Speech", "Campus OS", "Vernacular AI"],
    downloadUrl: "#",
  },
  {
    id: "abdm-m1-m3-blueprint",
    title: "Ayushman Bharat Digital Mission (ABDM) Integration Architecture Blueprint",
    category: "HealthTech Architecture",
    readTime: "15 Min Read",
    description:
      "Complete implementation architecture for connecting multi-specialty hospital HMS systems with NHA ABHA registries and Scan & Share OPD queues.",
    tags: ["ABDM", "CareOS", "ABHA ID", "NHA Guidelines"],
    downloadUrl: "#",
  },
];

export const TESTIMONIALS_LIST = [
  {
    name: "Dr. Arvind Srivastava",
    role: "Placement Dean",
    organization: "UP Technical University Network",
    product: "AIVI Campus OS",
    quote:
      "AIVI Campus OS solved our biggest bottleneck. Fresh graduates from Hindi-medium backgrounds can now practice technical mock interviews in Hindi and Hinglish with zero hesitation.",
  },
  {
    name: "Vikramaditya Rao",
    role: "Principal Security Architect",
    organization: "FinScale Technologies",
    product: "Hack My Website",
    quote:
      "The 1-click Cursor and Claude Code fix prompts save our engineering team at least 15 hours per sprint. It turns security audits from a blocker into an automated commit.",
  },
  {
    name: "Adv. Rajeshwar Mishra",
    role: "Senior Advocate",
    organization: "Allahabad High Court Bar",
    product: "NYAYA-DRAFT",
    quote:
      "NYAYA-DRAFT’s BNS/BNSS cross-referencing and bilingual drafting format is exceptionally accurate for High Court pleadings.",
  },
];
