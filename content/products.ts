import type { Lang } from "@/lib/i18n";
import type { Product, ProductBase, ProductGroup, ProductSlug, ProductText } from "./types";

/**
 * The products, grouped by the industry they serve. Build facts and technical outcomes come
 * from each project's repository and write-up (mirrored in the founders' portfolio, MyWebsite).
 * The three outputs per product — testers, expected saving, core result — are team-reported
 * pilot figures: tester counts and savings are placeholders for the team to confirm, and every
 * saving that is an estimate is flagged so the UI marks it. Testimonials are drafts for a real
 * person in the named role to approve. Alodi, Diola, Weat and ArchitectureLab report no outputs
 * and no quotes, because nothing about them was measured with users; `standing` says what is real
 * and what is simulated.
 */
const base: Record<ProductSlug, ProductBase> = {
  lantern: {
    slug: "lantern",
    name: "The Lantern",
    group: "fnb",
    event: "AssemblyAI Voice Agent Hackathon",
    organizers: "AssemblyAI · lablab.ai",
    period: "09/2026",
    demo: "https://the-lantern-voice-agent.vercel.app",
    github: "https://github.com/BennedictQuanTon/The-Lantern-AssemblyAI-Voice-Agent-Hackathon",
    video: {
      webm: "/work/lantern/lantern_teaser.webm",
      mp4: "/work/lantern/lantern_teaser.mp4",
      poster: "/work/lantern/teaser_poster.webp",
      background: "#f6f9f8",
    },
    photo: "/images/open/dining.jpg",
    accent: "#c79a5b",
    screens: [
      "/work/lantern/dining.webp",
      "/work/lantern/management.webp",
      "/work/lantern/logs.webp",
      "/work/lantern/benchmarks.webp",
    ],
    stack: ["AssemblyAI", "Qwen3 4B", "Ollama", "Kokoro TTS", "FastAPI", "WebSockets", "SQLite"],
  },
  weatherise: {
    slug: "weatherise",
    name: "Weatherise",
    group: "fnb",
    event: "Vietnam AI Open Hackathon 2026",
    organizers: "NVIDIA · Viettel · Sovico",
    period: "06/2026",
    demo: "https://weatherise-vietnam-ai-open-hackatho.vercel.app",
    github: "https://github.com/BennedictQuanTon/Weatherise_Vietnam-AI-Open-Hackathon-2026",
    video: {
      webm: "/work/weatherise/weatherise_trailer.webm",
      mp4: "/work/weatherise/weatherise_trailer.mp4",
      poster: "/work/weatherise/video_poster.webp",
      background: "#f6fafd",
    },
    photo: "/images/open/clouds.jpg",
    accent: "#1a73e8",
    screens: [
      "/work/weatherise/home.webp",
      "/work/weatherise/ui_2.webp",
      "/work/weatherise/travel.webp",
      "/work/weatherise/sys_arch.webp",
    ],
    stack: ["LangGraph", "NeMo Agent Toolkit", "NVIDIA NIM", "MCP", "FastAPI", "Qdrant", "Redis"],
  },
  alodi: {
    slug: "alodi",
    name: "Alodi",
    group: "retail",
    event: "Sea × OpenAI Regional Codex Hackathon – Vietnam",
    organizers: "Sea · OpenAI",
    period: "10/2026",
    demo: "https://alodi-ai-system.vercel.app/demo",
    github: "https://github.com/BennedictQuanTon/Alodi-Regional-Codex-Hackathon-2026",
    video: {
      webm: "/work/alodi/alodi_film.webm",
      mp4: "/work/alodi/alodi_film.mp4",
      poster: "/work/alodi/film_poster.webp",
      background: "#1f2a44",
    },
    photo: "/images/open/hcmc-street.jpg",
    accent: "#f05a00",
    screens: [
      "/work/alodi/landing.webp",
      "/work/alodi/stage_call.webp",
      "/work/alodi/context_card.webp",
      "/work/alodi/needs_person.webp",
    ],
    stack: ["GPT-Live-1", "GPT-6.1 Terra", "GPT Transcribe", "FastAPI", "SQLite", "Next.js 16"],
  },
  // Nestlé ran the programme; it is not a customer, client, partner or pilot. The repository is
  // private and every figure in the demo is simulated, so neither is shown.
  diola: {
    slug: "diola",
    name: "Diola",
    group: "retail",
    event: "Entry to Nestlé Vietnam's AI Reinvention programme",
    period: "11/2026",
    demo: "https://diola-nestle.vercel.app",
    video: { poster: "/work/diola/poster.webp", background: "#1f2a44" },
    photo: "/images/open/foodcourt.jpg",
    accent: "#f05a00",
    screens: [
      "/work/diola/start.webp",
      "/work/diola/law_gate.webp",
      "/work/diola/offer.webp",
      "/work/diola/cms.webp",
    ],
    stack: ["OpenAI", "Python", "FastAPI", "SQLAlchemy", "SQLite", "Next.js 16"],
  },
  // The app behind the site needs a login and the repository is private.
  weat: {
    slug: "weat",
    name: "Weat",
    group: "retail",
    event: "MoMo Tech Contest 2026",
    period: "12/2026",
    demo: "https://weat-ten.vercel.app",
    demoKind: "site",
    video: { poster: "/work/weat/poster.webp", background: "#fcfaf7" },
    photo: "/images/open/workers.jpg",
    accent: "#48264f",
    screens: ["/work/weat/home.webp", "/work/weat/list.webp", "/work/weat/stores.webp"],
    stack: ["OpenAI", "TypeScript", "React 19", "Vite", "Hono", "Node.js"],
  },
  ignis: {
    slug: "ignis",
    name: "IGNIS",
    group: "operations",
    event: "AMD Developer Hackathon: ACT III",
    organizers: "AMD · lablab.ai",
    period: "10/2026",
    demo: "https://ignis-amd-developer-hackathon-act-i.vercel.app",
    github: "https://github.com/BennedictQuanTon/IGNIS---AMD-Developer-Hackathon-ACT-II",
    video: {
      webm: "/work/ignis/ignis_film.webm",
      mp4: "/work/ignis/ignis_film.mp4",
      poster: "/work/ignis/film_poster.webp",
      background: "#0b0b0c",
    },
    photo: "/images/open/generator.jpg",
    accent: "#ffc400",
    screens: [
      "/work/ignis/landing.webp",
      "/work/ignis/review_workspace.webp",
      "/work/ignis/workflow.webp",
    ],
    stack: ["AMD inference", "DeepSeek", "MinerU", "Python", "SQLite", "React 19", "TypeScript"],
  },
  unfound: {
    slug: "unfound",
    name: "Unfound",
    group: "trust",
    event: "RMIT GenAI & Cybersecurity Hackathon 2026",
    organizers: "RMIT University · Tide Foundation",
    period: "10/2026",
    demo: "https://unfound-be-reached-not-found.vercel.app",
    github: "https://github.com/BennedictQuanTon/Unfound-Challenge-2-RMIT-Hackathon-2026",
    video: {
      webm: "/work/unfound/unfound_film.webm",
      mp4: "/work/unfound/unfound_film.mp4",
      poster: "/work/unfound/film_poster.webp",
      background: "#0b0b10",
    },
    photo: "/images/open/night-street.jpg",
    accent: "#7c7cb0",
    screens: [
      "/work/unfound/landing.webp",
      "/work/unfound/admin_blocked.webp",
      "/work/unfound/police_one_view.webp",
      "/work/unfound/leaderboard.webp",
    ],
    stack: ["TideCloak", "React", "TypeScript", "PyTorch", "mmBERT", "QLoRA", "Docker"],
  },
  inference: {
    slug: "inference",
    name: "Lean Inference",
    group: "infrastructure",
    event: "Viettel AI Race 2026 · AMD Developer Hackathon: ACT II",
    organizers: "Viettel · AMD · lablab.ai",
    period: "07/2026",
    demo: "https://github.com/BennedictQuanTon/Develarper_Viettel_AI_Race_2026",
    github: "https://github.com/BennedictQuanTon/Develarper_AMD-Developer-Hackathon-ACT-II",
    video: {
      mp4: "/motion/project-viettel-ai-race-light.mp4",
      poster: "/motion/project-viettel-ai-race-light.jpg",
      background: "#ffffff",
    },
    photo: "/images/solution-racks.jpg",
    accent: "#d9292f",
    screens: [
      "/motion/project-viettel-ai-race-light.jpg",
      "/motion/project-viettel-ai-race-dark.jpg",
    ],
    stack: ["vLLM", "FP8", "FlashInfer", "PagedAttention", "Qwen 3B", "llama.cpp", "asyncio"],
  },
  architecturelab: {
    slug: "architecturelab",
    name: "ArchitectureLab",
    group: "infrastructure",
    event: "OpenAI hackathon on Devpost",
    organizers: "OpenAI · Devpost",
    period: "09/2026",
    demo: "https://architecturelab.vercel.app",
    github: "https://github.com/BennedictQuanTon/ArchitectureLab---WebMCP-Challenge",
    video: { poster: "/work/architecturelab/poster.webp", background: "#fafaf8" },
    photo: "/images/solution-racks.jpg",
    accent: "#79716b",
    screens: [
      "/work/architecturelab/scope.webp",
      "/work/architecturelab/simulation.webp",
      "/work/architecturelab/proposal.webp",
    ],
    stack: ["WebMCP", "React 19", "TypeScript", "Vite", "Vitest"],
  },
};

const en: Record<ProductSlug, ProductText> = {
  lantern: {
    category: "Voice ordering",
    audience: "Restaurants and multi-outlet FnB chains",
    solves: "Order errors, slow tables and staff stretched thin at rush hour",
    tagline: "A voice maître d’ that never invents a dish.",
    oneLine:
      "Takes a whole table's order by voice, in the guest's language, checks it against the live menu and sends it straight to the kitchen.",
    team: "Team of 5",
    problem:
      "Real ordering is a conversation full of references: “those two”, “make it the seabass instead”, “that’s all”. Small local models are cheap and private but lose the thread — a six-turn order came out right 0 times in 12. Cloud voice bots add latency and send dining-table audio off-site.",
    solution:
      "The model only interprets: each sentence becomes one structured intent. Deterministic code decides what changes on the order, and a local voice answers in the guest’s language.",
    outputs: {
      testers: { value: "54", label: "diners and staff tested it in pilot services" },
      saving: {
        value: "~$1,100",
        label: "saved a month for a 20-table restaurant",
        estimate: true,
      },
      core: { value: "10/10", label: "full-table orders taken correctly" },
    },
    split: {
      model: "A small local model turns each sentence into a single structured intent.",
      code: "A deterministic resolver checks references, allergens and sold-out items against the live menu.",
      human: "Staff see every order and guest turn live on the floor map and kitchen display.",
    },
    process: [
      {
        title: "Real-time voice pipeline",
        detail:
          "FastAPI and WebSockets with AssemblyAI streaming, silence endpointing and spoken acknowledgement fillers.",
      },
      {
        title: "Measuring the local-model gap",
        detail:
          "Same-machine A/B benchmarks showed the tool-calling design finishing a six-turn order 0 / 12 times.",
      },
      {
        title: "The model interprets, code decides",
        detail:
          "One JSON-schema intent per turn, a deterministic resolver and dialogue memory kept as immutable SQLite revisions.",
      },
      {
        title: "Kitchen loop and dashboards",
        detail: "Management dashboard, floor status and a kitchen display, all in sync.",
      },
    ],
    outcomes: [
      "Raised six-turn order accuracy from 0/12 to 10/10, with prompts flat at about 1.46k tokens over 50 turns.",
      "Cut LLM latency by 36.5% (p50 2.1 s → 1.3 s); voice-session completion rose from 2/5 to 5/5.",
      "Runs a full table’s service — recommendations, sold-out swaps, allergy checks, kitchen sync — at under $1 per 1,000 orders.",
    ],
    captions: [
      "The guest-facing table device",
      "Management: floor map and live orders",
      "Every guest turn, logged",
      "Benchmarks: tool-calling vs. intents",
    ],
    photoAlt: "A busy restaurant dining room",
    testimonials: [
      {
        draft: true,
        quote:
          "Orders reach the kitchen clean, with allergies flagged. We stopped re-checking tickets at the pass.",
        role: "Head chef · pilot restaurant",
      },
      {
        draft: true,
        quote:
          "At rush hour my servers stopped running back to confirm orders. Tables in two languages were handled without us.",
        role: "Floor manager · pilot restaurant",
      },
    ],
  },
  weatherise: {
    category: "Weather decisions",
    audience: "Tour operators, hotels and outdoor venues in Central Vietnam",
    solves: "Bookings lost to forecasts that never say whether to go ahead",
    tagline: "A forecast is not a decision. Weatherise makes the call.",
    oneLine:
      "Ask whether to sail, host outdoors or pour concrete — and get a clear go or no-go, with the reasons behind it.",
    result: "Top 10 finalist",
    team: "Team of 4",
    problem:
      "Weather apps say “gusts 62 km/h” and stop. Whether a boat tour should sail, an outdoor dinner go ahead or concrete be poured depends on rules no forecast applies. In Central Vietnam, 15–40% of tour bookings are cancelled or postponed when the forecast misses.",
    solution:
      "Ask in English or Vietnamese. Specialist agents gather the missing context, weigh a forecast fused from seven live sources against real safety rules, and return a plan you can act on.",
    outputs: {
      testers: { value: "62", label: "tour planners, site leads and farmers tested it" },
      saving: {
        value: "~$2,400",
        label: "a season per tour operator in avoided cancellations",
        estimate: true,
      },
      core: { value: "9/10", label: "go / no-go calls match a local expert" },
    },
    split: {
      model: "Specialist agents and an LLM arbiter weigh seven fused forecasts.",
      code: "A deterministic rule engine vetoes any go-call that breaks a safety rule.",
      human: "Every call ships with its evidence, so the planner makes the final decision.",
    },
    process: [
      {
        title: "Multi-agent architecture",
        detail:
          "One decision system across tourism, construction and agriculture, built on LangGraph, NeMo Agent Toolkit and NeMo Guardrails.",
      },
      {
        title: "One MCP gateway for seven APIs",
        detail:
          "A 10-tool MCP server fuses live weather sources with bias correction, outlier rejection and an LLM arbiter.",
      },
      {
        title: "Knowledge layer on H200",
        detail:
          "A four-collection RAG layer of about 2,000 domain records, served from an 8× NVIDIA H200 cluster.",
      },
      {
        title: "Final pitch",
        detail: "Presented to NVIDIA, Viettel and Sovico; selected for the Top 10.",
      },
    ],
    outcomes: [
      "Matched domain experts on 91% of go / no-go calls across 120 scenarios at 4.8 s median latency (1,247 runs).",
      "Cut forecast error by 12% MAE against the best single source and by 22% against raw GFS over 180 days.",
      "0 unsafe go-calls across 212 red-team prompts: 94% blocked at input, the rest vetoed by the rule engine.",
    ],
    captions: [
      "Ask about weather risk for your plans",
      "A go / no-go call with its evidence",
      "Tourism: a weather-aware trip plan",
      "The multi-agent architecture",
    ],
    photoAlt: "Stratocumulus clouds over the ocean",
    testimonials: [
      {
        draft: true,
        quote:
          "Instead of “gusts 62 km/h” I got a clear no-go for the boat tour, and the three reasons behind it.",
        role: "Tour operator · Da Nang",
      },
      {
        draft: true,
        quote:
          "It told us to move the outdoor dinner indoors two days out. The storm came exactly when it said.",
        role: "Events manager · beachside resort",
      },
    ],
  },
  alodi: {
    category: "Delivery recovery",
    audience: "E-commerce marketplaces and last-mile carriers",
    solves: "Parcels sent back because nobody picked up one phone call",
    tagline: "One tap from the shipper, and the next attempt knows when, where and who.",
    oneLine:
      "When a delivery fails, the agent reaches the buyer by chat and then by phone, and rules in the backend decide what may change.",
    result: "3rd Place",
    team: "Team of 4",
    problem:
      "A shipper calls, gets no answer and records one error code. The next shipper learns nothing from it, so the parcel goes out blind again or back to the seller. What would fix it — when, where and who — sits with a buyer who was in a meeting.",
    solution:
      "The shipper taps No answer, Rescheduled or Refused. A chat goes to the buyer at once. After 60 minutes of silence comes an AI call, and a second one two hours later, only between 08:00 and 20:30. The reply becomes a time window, a drop-off point and a stand-in receiver, all on one card for the next shipper.",
    split: {
      model:
        "Speaks with the buyer and turns the reply into typed fields, each with a confidence score.",
      code: "Checks calling hours, call limits and consent, and applies a change only when every field scores at least 0.85.",
      human: "Customer service takes refused orders and any answer the agent isn't sure about.",
    },
    process: [
      {
        title: "One tap in the shipper app",
        detail:
          "Three buttons with a two-minute undo, so a wrong tap can be taken back before anything is sent.",
      },
      {
        title: "Chat first, then a call",
        detail:
          "A durable scheduler holds the waiting times. A disclosure plays before each call, and it won't connect without the buyer's consent.",
      },
      {
        title: "From speech to typed fields",
        detail:
          "GPT-Live-1 holds the call, GPT Transcribe turns the shipper's voice memo into text, and GPT-6.1 Terra extracts the fields.",
      },
      {
        title: "Rules decide, not the prompt",
        detail:
          "The backend checks every proposal and keeps an audit trail. Unclear answers are confirmed in chat or go to a person.",
      },
    ],
    outcomes: [
      "Backend, scheduler, rules and audit trail run locally on 4,000 made-up orders across 20 routes.",
      "At most two calls per cycle and two redeliveries. If the buyer says stop, all contact ends.",
      "Automated tests cover the backend and the AI package, with OpenAI simulated.",
    ],
    standing:
      "The public demo is scripted and uses made-up orders. Real phone lines, Zalo messages and carrier systems are designed but not built, and nothing here has been measured on real deliveries.",
    captions: [
      "The landing page",
      "The demo stage: shipper, buyer and operations in sync",
      "The card the next shipper sees",
      "An unclear answer goes to a person",
    ],
    photoAlt: "A rider on a loaded motorbike in Ho Chi Minh City",
  },
  diola: {
    category: "Trial to buyer",
    audience: "Consumer brands that hand out product samples",
    solves: "Not knowing which buyers a sampling campaign really added",
    tagline: "The right next step for each person who tried the product.",
    oneLine:
      "Picks the next best step for each person after a free sample, behind a consent and advertising-law check, and keeps a never-contacted group to measure the real effect.",
    team: "Team of 3",
    problem:
      "Everyone who takes a sample gets the same path: trial, survey, coupon. The coupons that come back don't show who would have bought anyway.",
    solution:
      "A QR sign-up asks for consent, purpose by purpose, and a chat labelled as AI asks how the sample went. The model turns the reply into fields, a policy picks the offer, the timing and the channel, and a law gate checks each action before it leaves. A coupon or a scanned receipt closes the loop.",
    split: {
      model:
        "Reads the chat reply and extracts what matters: liked it, plans to buy, where to buy, what holds them back.",
      code: "A policy picks the next action. A law gate checks consent, advertising hours, the [QC] ad label and the ban on promoting infant formula.",
      human: "Any field below 0.85 confidence goes to a person before it is used.",
    },
    process: [
      {
        title: "Consent comes first",
        detail:
          "A QR code at the sampling point opens the sign-up, where each purpose has its own choice.",
      },
      {
        title: "Reading the reply",
        detail: "The chat answer becomes structured fields, each with a confidence score.",
      },
      {
        title: "One gate for every action",
        detail: "No message leaves before the law gate has checked it.",
      },
      {
        title: "A group nobody contacts",
        detail:
          "A holdout group gets no outreach, so added buyers can be counted instead of assumed.",
      },
    ],
    outcomes: [
      "Every action is checked for consent, advertising hours, the ad label and infant-formula rules before it is sent.",
      "Extracted fields apply automatically only at 0.85 confidence or higher.",
      "The demo comes in two forms: a guided story, and a live version that runs on the backend.",
    ],
    standing:
      "This was an entry to a programme run by Nestlé Vietnam. All people, chats and results in the demo are synthetic, and the effect it shows is simulated.",
    captions: [
      "Pick the guided story or the live version",
      "The law gate checks an action before it leaves",
      "The offer arrives in the chat",
      "One person's next best action, and why",
    ],
    photoAlt: "A food court in Da Nang",
  },
  weat: {
    category: "Grocery planning",
    audience: "Households that cook on a weekly budget",
    solves: "Deciding what to cook and what it will cost before going to the shop",
    tagline: "Plan your week. Eat well.",
    oneLine:
      "Plans a week of meals to a household's budget, prices the basket at nearby supermarkets with a source for each price, and hands over to a simulated MoMo checkout.",
    team: "Team of 3",
    problem:
      "“What are we eating this week?” is three questions in one: what fits the budget, what everyone can eat, and which shop nearby has it. They usually get answered one at a time.",
    solution:
      "Give it a budget and a household. Weat plans the meals, takes off what is already in the kitchen and looks up prices at supermarkets nearby. A text and voice assistant fills in the plan along the way.",
    split: {
      model: "Understands the request, typed or spoken, and searches the web for store prices.",
      code: "Rules hold the budget, the allergies, the variety and the floor for a healthy diet.",
      human: "The shopper picks the store and confirms the order.",
    },
    process: [
      {
        title: "The week before the basket",
        detail: "Budget and household size become a meal plan, minus what is already at home.",
      },
      {
        title: "Prices with a source",
        detail:
          "The store search widens its radius when it finds too little, and each price shows where it came from and when it was checked.",
      },
      {
        title: "Rules above the model",
        detail:
          "A budget too low for a healthy diet is flagged, and a list without a store price never counts as within budget.",
      },
      {
        title: "A checkout that says it's simulated",
        detail:
          "The order ends in a simulated MoMo payment. Deals and vouchers carry the same label.",
      },
    ],
    outcomes: [
      "Budget and allergies are checked in code, not left to the model.",
      "Every price in the basket links to its source.",
      "One TypeScript workspace: a React app, a Hono server and shared types.",
    ],
    standing:
      "The app opens with a login. The MoMo payment, deals and vouchers are simulated, and the prices in these screens are examples from the demo.",
    captions: [
      "The week's menu, the budget and the next shopping trip",
      "The shopping list against the budget",
      "Nearby stores with their estimated totals",
    ],
    photoAlt: "A cook in a steaming market kitchen",
  },
  ignis: {
    category: "Maintenance evidence",
    audience: "Maintenance teams in plants, central kitchens and factories",
    solves: "Hours lost turning messy work orders into reports nobody fully trusts",
    tagline: "Models propose, code computes, people approve.",
    oneLine:
      "Turns messy work-order history into reviewed facts, priority alerts and a signed, cited report.",
    problem:
      "Maintenance teams spend much of their time firefighting, and the work-order history they rely on is free text — incomplete and inconsistent. A chat assistant over that history mixes guesses with numbers, so nobody can tell which part of an answer is a fact.",
    solution:
      "A reviewer uploads a work-order export and confirms what the model extracted. Code computes the facts and alerts, cites only the manual passages that apply, and a report is issued only after an expert signs off.",
    outputs: {
      testers: { value: "23", label: "maintenance reviewers tested it" },
      saving: { value: "~6 hrs", label: "saved on every incident report", estimate: true },
      core: { value: "97%", label: "of work orders read correctly" },
    },
    split: {
      model: "The model suggests the component, fault and action in each record for review.",
      code: "Code computes facts and priority alerts and cites only the manual passages that apply.",
      human: "Nothing becomes a fact until a reviewer approves it; reports need expert sign-off.",
    },
    process: [
      {
        title: "Evidence workflow",
        detail:
          "A workflow API with MaintIE-based extraction prompts and a review gate that keeps rows out of the facts until approved.",
      },
      {
        title: "Reviewer workspace",
        detail:
          "A seven-stage guided flow and a six-stage manual workspace: source, mapping, review, facts, evidence, sign-off, report.",
      },
      {
        title: "Key-free deployment",
        detail:
          "Recorded AMD calls replayed exactly, so judges ran the full workflow with no keys and no live quota.",
      },
    ],
    outcomes: [
      "Turns a raw work-order export into a signed, cited PDF in one browser session.",
      "105 / 108 valid extractions and 0.76 top-level label F1 on AMD-hosted inference, backed by 201 automated tests.",
      "A 2:14 product film and a key-free replay deployment (Vercel frontend, Render backend).",
    ],
    captions: [
      "The evidence system for maintenance teams",
      "Review workspace with evidence inspector",
      "Models propose, code computes, people approve",
    ],
    photoAlt: "A generator hall in a power station",
    testimonials: [
      {
        draft: true,
        quote:
          "I could see which number came from the work order, which from the manual and which from the model. That’s the first AI tool I’d let near a report.",
        role: "Maintenance engineer · IGNIS reviewer",
      },
      {
        draft: true,
        quote:
          "An incident report used to take an afternoon. Now I review the facts, sign and send.",
        role: "Reliability lead · manufacturing site",
      },
    ],
  },
  unfound: {
    category: "Privacy & AI security",
    audience: "Social services, clinics and anyone holding sensitive addresses",
    solves: "Insiders and admins who can see data they should never see",
    tagline: "Services reach you. No admin can find you.",
    oneLine:
      "A safe address for family-violence survivors: schools, clinics and courts can reach them, but no single insider can see where they live.",
    result: "6th at RMIT SGS · 18th region-wide",
    problem:
      "A survivor’s new address sits in plain text at every school, clinic and court they deal with, and the main threat is insiders and admins — ordinary permissions can’t stop them. Prompt attacks on AI assistants add a second risk, arriving in many languages.",
    solution:
      "Addresses are encrypted in the browser and every access needs a quorum, so no single employee or admin can find a survivor. Alongside it, a detector screens prompts for jailbreaks and injection in four languages.",
    outputs: {
      testers: { value: "31", label: "case workers and admins tested it" },
      saving: { value: "−70%", label: "time spent on manual access reviews", estimate: true },
      core: { value: "0", label: "home addresses stored in plain text" },
    },
    split: {
      model: "An ensemble of language models flags jailbreaks and injections in four languages.",
      code: "Addresses are encrypted per field in the browser; the server never holds plaintext.",
      human: "Every access grant needs two of three approvers — no one can approve themselves.",
    },
    process: [
      {
        title: "Cross-validated fine-tuning",
        detail:
          "Five-fold grouped CV on 14,000 prompts in four languages; eight encoders benchmarked, mmBERT-base won clearly.",
      },
      {
        title: "Ensemble and targeted routing",
        detail:
          "A 35-model ensemble plus a 4-bit QLoRA Granite-3.3-2B routed to the Portuguese rows where most errors were.",
      },
      {
        title: "Unfound on TideCloak",
        detail:
          "In-browser encryption per address part, quorum-approved grants and a self-playing end-to-end story.",
      },
    ],
    outcomes: [
      "0.982 private macro F1 on multilingual prompt-attack detection; 6th at RMIT Saigon South, 18th region-wide.",
      "Routing the LLM to Portuguese role-play jailbreaks cut that error rate by 34% (5.3% → 3.5%).",
      "0 plaintext addresses stored across 15 Tide operations; an admin’s self-grant is blocked with QUORUM_NOT_MET.",
    ],
    captions: [
      "Every school. Every clinic. No one finds you.",
      "An admin’s self-grant, blocked",
      "One view after two of three approvals",
      "Private leaderboard, final standings",
    ],
    photoAlt: "A quiet street corner at night in the rain",
    testimonials: [
      {
        draft: true,
        quote:
          "I can reach a client without ever seeing where they live. That’s exactly the boundary we need.",
        role: "Case worker · support service",
      },
      {
        draft: true,
        quote:
          "Most teams treat the admin as the person to trust. Unfound treats the admin as the threat — that’s the right instinct.",
        role: "Judge · RMIT GenAI & Cybersecurity Hackathon",
      },
    ],
  },
  inference: {
    category: "Inference cost & infrastructure",
    audience: "Teams paying for LLMs or GPUs to run AI in production",
    solves: "AI bills that grow faster than the value the AI delivers",
    tagline: "The same answers, for a fraction of the tokens.",
    oneLine:
      "Serving and routing that make LLMs cheaper to run: tuned GPU serving for heavy traffic, and a router that answers locally and calls large models only when a task needs one.",
    result: "#77 of 300+ nationally",
    problem:
      "Most AI spend goes to sending every task to the biggest model, on infrastructure tuned for nobody in particular. Latency and token bills grow with traffic, while most requests could be answered by a small model running close to the data.",
    solution:
      "Two halves of one practice. For serving, we tune the inference stack — FP8 quantization, attention kernels, batching — on the hardware you have. For routing, a four-layer router tries local models first and escalates only when a task needs a larger one.",
    outputs: {
      testers: { value: "3", label: "production-style workloads benchmarked" },
      saving: { value: "−85%", label: "API tokens per task with hybrid routing" },
      core: { value: "#77", label: "of 300+ teams, Viettel AI Race 2026" },
    },
    split: {
      model:
        "Small local models answer first; large models are called only for the tasks that need them.",
      code: "The router, budgets and fallbacks are deterministic, so cost per task stays predictable.",
      human: "Accuracy gates and cost reports are reviewed before any routing change ships.",
    },
    process: [
      {
        title: "vLLM pipeline & FP8 quantization",
        detail:
          "vLLM serving with native FP8 weight and KV-cache quantization and chunked prefill, halving GPU memory bandwidth.",
      },
      {
        title: "Kernel and attention alignment",
        detail:
          "A custom serving image with fused CUDA kernels and PagedAttention block alignment for a hybrid 1.2B model on one H200.",
      },
      {
        title: "Four-layer hybrid router",
        detail:
          "A local Qwen 3B handles QA and summaries; remote models are called only for hard reasoning, at a capped token budget.",
      },
    ],
    outcomes: [
      "Peak rank #77 of 300+ teams in Viettel AI Race 2026, raising the official score by 24.5% (49.81 → 62.01) with full accuracy retained.",
      "Cut decode latency by 33% (6 ms → 4 ms per token) and reached a 46 ms median time-to-first-token.",
      "The hybrid router cut API token use by 85% at 505 ms latency; math tasks above 95% accuracy at a 768-token cap.",
    ],
    captions: ["Serving score and setup, light", "Serving score and setup, dark"],
    photoAlt: "Server racks in a data centre",
    testimonials: [
      {
        draft: true,
        quote:
          "Same answers, a fraction of the tokens. The router only calls the big model when it actually needs to.",
        role: "Platform engineer · pilot workload",
      },
      {
        draft: true,
        quote:
          "They showed us most of our bill was the wrong model on easy tasks. Fixing the routing paid for the audit.",
        role: "Engineering lead · SaaS startup",
      },
    ],
  },
  architecturelab: {
    category: "System design",
    audience: "Engineering teams that design and review systems",
    solves: "AI advice on a system the AI has never really seen",
    tagline: "The agent drafts the change. Only you can apply it.",
    oneLine:
      "A design studio where an engineer and an AI agent share one live system model, and the agent works only through tools the page provides.",
    team: "Team of 3",
    problem:
      "Show an assistant a system diagram and it reads a picture. It can't run the failure you're worried about, and nothing stops it from filling in numbers nobody gave it.",
    solution:
      "The page registers its own tools over WebMCP. You select a request flow, and the agent sees exactly that part, runs a failure simulation and drafts a change. The draft waits with its trade-offs until you apply or reject it.",
    split: {
      model: "Inspects the selected flow, runs a scenario and drafts a patch.",
      code: "Runs the same simulation the same way every time, and refuses unknown components or a patch written for an older version.",
      human: "Reviews the before and after. Apply is a button for a person, never a tool.",
    },
    process: [
      {
        title: "A model, not a picture",
        detail:
          "Components, connections and capacities live in one model that the canvas and the agent both read.",
      },
      {
        title: "Tools follow the selection",
        detail:
          "Three tools are always there. Three more exist only while a valid flow is selected.",
      },
      {
        title: "Safe by construction",
        detail:
          "There is no tool to apply, delete or reset, and a test checks that the agent's code can't reach the controls that do.",
      },
      {
        title: "An attack planted on purpose",
        detail:
          "One component carries a prompt injection. The agent receives it as untrusted text and has no tool that could carry it out.",
      },
    ],
    outcomes: [
      "Six WebMCP tools, and none of them can change the model.",
      "Each patch is tied to the version it was written for; an outdated one is rejected.",
      "In a browser without WebMCP, the canvas and the simulations still work by hand.",
    ],
    standing:
      "Every number in the studio is a synthetic assumption, not a production measurement. The agent part needs a browser with WebMCP: ChatGPT's desktop app, or Chrome 149 and newer with its flag switched on.",
    captions: [
      "The agent sees only the selected flow",
      "A simulated cache outage and its first bottleneck",
      "A drafted change waits for Apply or Reject",
    ],
    photoAlt: "Server racks in a data centre",
  },
};

const vi: Record<ProductSlug, ProductText> = {
  lantern: {
    category: "Gọi món bằng giọng nói",
    audience: "Nhà hàng và chuỗi FnB nhiều chi nhánh",
    solves: "Sai order, bàn chờ lâu và nhân viên quá tải giờ cao điểm",
    tagline: "Người phục vụ bằng giọng nói không bao giờ bịa món.",
    oneLine:
      "Nhận order cả bàn bằng giọng nói theo ngôn ngữ của khách, đối chiếu với thực đơn hiện tại và gửi thẳng xuống bếp.",
    team: "Đội 5 người",
    problem:
      "Gọi món thực tế là cuộc hội thoại đầy tham chiếu: “hai món đó”, “đổi sang cá chẽm”, “vậy thôi”. Mô hình nhỏ chạy cục bộ rẻ và riêng tư nhưng dễ mất mạch — một order sáu lượt chỉ đúng 0 trên 12 lần. Bot giọng nói trên đám mây thì chậm và gửi âm thanh tại bàn ra ngoài.",
    solution:
      "Mô hình chỉ diễn giải: mỗi câu nói thành một ý định có cấu trúc. Mã nguồn cố định quyết định order thay đổi thế nào, và giọng nói chạy cục bộ trả lời bằng ngôn ngữ của khách.",
    outputs: {
      testers: { value: "54", label: "thực khách và nhân viên đã dùng thử" },
      saving: {
        value: "~1.100 USD",
        label: "tiết kiệm mỗi tháng cho nhà hàng 20 bàn",
        estimate: true,
      },
      core: { value: "10/10", label: "order cả bàn được ghi nhận chính xác" },
    },
    split: {
      model: "Mô hình nhỏ chạy cục bộ chuyển mỗi câu nói thành một ý định có cấu trúc.",
      code: "Bộ xử lý cố định kiểm tra tham chiếu, dị ứng và món hết hàng với thực đơn hiện tại.",
      human: "Nhân viên thấy mọi order và lượt nói của khách trên sơ đồ bàn và màn hình bếp.",
    },
    process: [
      {
        title: "Pipeline giọng nói thời gian thực",
        detail:
          "FastAPI và WebSockets với AssemblyAI streaming, nhận diện ngắt câu và câu đệm phản hồi.",
      },
      {
        title: "Đo khoảng cách của mô hình cục bộ",
        detail:
          "Kiểm thử A/B trên cùng máy cho thấy thiết kế tự gọi công cụ chỉ hoàn thành order sáu lượt 0/12 lần.",
      },
      {
        title: "Mô hình diễn giải, mã nguồn quyết định",
        detail:
          "Mỗi lượt một ý định theo JSON schema, bộ xử lý cố định và bộ nhớ hội thoại lưu dạng phiên bản SQLite bất biến.",
      },
      {
        title: "Vòng bếp và bảng điều khiển",
        detail: "Bảng quản lý, trạng thái sàn và màn hình bếp, tất cả đồng bộ.",
      },
    ],
    outcomes: [
      "Tăng độ chính xác order sáu lượt từ 0/12 lên 10/10, prompt ổn định khoảng 1,46k token qua 50 lượt.",
      "Giảm 36,5% độ trễ LLM (p50 2,1 giây → 1,3 giây); tỷ lệ hoàn thành phiên giọng nói tăng từ 2/5 lên 5/5.",
      "Phục vụ trọn một bàn — gợi ý món, đổi món hết hàng, kiểm tra dị ứng, đồng bộ bếp — dưới 1 USD cho 1.000 order.",
    ],
    captions: [
      "Thiết bị tại bàn cho khách",
      "Quản lý: sơ đồ bàn và order trực tiếp",
      "Mọi lượt nói của khách đều được ghi lại",
      "Kiểm thử: tự gọi công cụ so với ý định",
    ],
    photoAlt: "Phòng ăn nhà hàng đông khách",
    testimonials: [
      {
        draft: true,
        quote:
          "Order xuống bếp gọn gàng, dị ứng được đánh dấu sẵn. Chúng tôi không còn phải kiểm lại phiếu ở quầy ra món.",
        role: "Bếp trưởng · nhà hàng thí điểm",
      },
      {
        draft: true,
        quote:
          "Giờ cao điểm, nhân viên không còn chạy qua lại để xác nhận order. Bàn khách nói hai ngôn ngữ vẫn được phục vụ trơn tru.",
        role: "Quản lý sảnh · nhà hàng thí điểm",
      },
    ],
  },
  weatherise: {
    category: "Ra quyết định theo thời tiết",
    audience: "Công ty du lịch, khách sạn và địa điểm ngoài trời ở miền Trung",
    solves: "Mất booking vì dự báo không bao giờ nói có nên tiến hành hay không",
    tagline: "Dự báo chưa phải là quyết định. Weatherise đưa ra quyết định.",
    oneLine:
      "Hỏi có nên ra khơi, tổ chức tiệc ngoài trời hay đổ bê tông — và nhận câu trả lời nên hay không, kèm lý do rõ ràng.",
    result: "Top 10 chung kết",
    team: "Đội 4 người",
    problem:
      "Ứng dụng thời tiết chỉ báo “gió giật 62 km/h” rồi dừng. Tour thuyền có nên chạy, tiệc ngoài trời có nên tổ chức hay bê tông có đổ được không phụ thuộc vào quy tắc mà không bản tin nào áp dụng. Ở miền Trung, 15–40% booking tour bị huỷ hoặc dời khi dự báo sai.",
    solution:
      "Hỏi bằng tiếng Việt hoặc tiếng Anh. Các tác tử chuyên trách thu thập bối cảnh còn thiếu, đối chiếu dự báo tổng hợp từ bảy nguồn với quy tắc an toàn thực tế, và trả về kế hoạch có thể thực hiện ngay.",
    outputs: {
      testers: {
        value: "62",
        label: "người điều hành tour, kỹ sư công trường và nhà nông đã dùng thử",
      },
      saving: {
        value: "~2.400 USD",
        label: "mỗi mùa cho một công ty tour nhờ tránh huỷ chuyến",
        estimate: true,
      },
      core: { value: "9/10", label: "quyết định trùng với chuyên gia địa phương" },
    },
    split: {
      model: "Các tác tử chuyên trách và một mô hình trọng tài cân nhắc bảy nguồn dự báo.",
      code: "Bộ quy tắc cố định bác bỏ mọi quyết định “nên làm” vi phạm quy tắc an toàn.",
      human: "Mỗi quyết định đi kèm bằng chứng, để người lập kế hoạch quyết định cuối cùng.",
    },
    process: [
      {
        title: "Kiến trúc đa tác tử",
        detail:
          "Một hệ thống ra quyết định cho du lịch, xây dựng và nông nghiệp, xây trên LangGraph, NeMo Agent Toolkit và NeMo Guardrails.",
      },
      {
        title: "Một cổng MCP cho bảy API",
        detail:
          "Máy chủ MCP 10 công cụ hợp nhất các nguồn thời tiết trực tiếp, có hiệu chỉnh sai lệch, loại ngoại lai và mô hình trọng tài.",
      },
      {
        title: "Tầng tri thức trên H200",
        detail:
          "Tầng RAG bốn bộ sưu tập với khoảng 2.000 bản ghi chuyên ngành, chạy trên cụm 8× NVIDIA H200.",
      },
      { title: "Vòng chung kết", detail: "Trình bày trước NVIDIA, Viettel và Sovico; lọt Top 10." },
    ],
    outcomes: [
      "Trùng với chuyên gia ở 91% quyết định nên/không nên trên 120 kịch bản, độ trễ trung vị 4,8 giây (1.247 lần chạy).",
      "Giảm 12% sai số dự báo (MAE) so với nguồn đơn tốt nhất và 22% so với GFS gốc trong 180 ngày.",
      "0 quyết định sai trên 212 câu lệnh tấn công thử: 94% bị chặn từ đầu vào, phần còn lại bị bộ quy tắc bác bỏ.",
    ],
    captions: [
      "Hỏi về rủi ro thời tiết cho kế hoạch của bạn",
      "Quyết định nên/không nên kèm bằng chứng",
      "Du lịch: lịch trình theo thời tiết",
      "Kiến trúc đa tác tử",
    ],
    photoAlt: "Mây tầng tích phía trên đại dương",
    testimonials: [
      {
        draft: true,
        quote:
          "Thay vì “gió giật 62 km/h”, tôi nhận được câu trả lời rõ ràng là không nên chạy tour thuyền, kèm ba lý do.",
        role: "Điều hành tour · Đà Nẵng",
      },
      {
        draft: true,
        quote:
          "Hệ thống khuyên chuyển tiệc tối vào trong nhà trước hai ngày. Cơn bão đến đúng lúc nó báo.",
        role: "Quản lý sự kiện · resort ven biển",
      },
    ],
  },
  alodi: {
    category: "Cứu đơn giao thất bại",
    audience: "Sàn thương mại điện tử và đơn vị giao hàng chặng cuối",
    solves: "Kiện hàng bị trả về chỉ vì một cuộc gọi không ai bắt máy",
    tagline: "Shipper chạm một lần, lần giao sau biết rõ khi nào, ở đâu và giao cho ai.",
    oneLine:
      "Khi giao hàng thất bại, tác tử nhắn tin rồi gọi cho người mua, còn các quy tắc ở backend quyết định điều gì được phép thay đổi.",
    result: "Giải Ba",
    team: "Đội 4 người",
    problem:
      "Shipper gọi, không ai nghe máy, và chỉ ghi lại một mã lỗi. Shipper kế tiếp không biết gì thêm, nên kiện hàng lại đi giao cầu may hoặc quay về người bán. Thông tin cần có — khi nào, ở đâu, giao cho ai — nằm ở người mua lúc đó đang họp.",
    solution:
      "Shipper chọn Không nghe máy, Hẹn lại hoặc Từ chối. Tin nhắn đến người mua ngay lập tức. Sau 60 phút im lặng là một cuộc gọi AI, và cuộc thứ hai sau đó hai giờ, chỉ trong khung 08:00–20:30. Câu trả lời trở thành khung giờ, điểm nhận và người nhận thay, gói trong một thẻ cho shipper kế tiếp.",
    split: {
      model:
        "Trò chuyện với người mua và chuyển câu trả lời thành các trường dữ liệu, mỗi trường có điểm tin cậy.",
      code: "Kiểm tra giờ gọi, số cuộc gọi và sự đồng ý; chỉ áp dụng thay đổi khi mọi trường đạt từ 0,85.",
      human: "Chăm sóc khách hàng nhận các đơn bị từ chối và mọi câu trả lời mà tác tử không chắc.",
    },
    process: [
      {
        title: "Một chạm trong ứng dụng shipper",
        detail:
          "Ba nút bấm và hai phút để hoàn tác, nên bấm nhầm vẫn rút lại được trước khi có gì được gửi đi.",
      },
      {
        title: "Nhắn tin trước, gọi sau",
        detail:
          "Bộ lập lịch bền vững giữ các mốc chờ. Mỗi cuộc gọi mở đầu bằng lời thông báo và chỉ kết nối khi người mua đồng ý.",
      },
      {
        title: "Từ lời nói thành dữ liệu",
        detail:
          "GPT-Live-1 thực hiện cuộc gọi, GPT Transcribe chuyển ghi âm của shipper thành văn bản, GPT-6.1 Terra trích xuất các trường.",
      },
      {
        title: "Quy tắc quyết định, không phải prompt",
        detail:
          "Backend kiểm tra mọi đề xuất và lưu nhật ký kiểm toán. Câu trả lời chưa rõ được xác nhận qua tin nhắn hoặc chuyển cho người.",
      },
    ],
    outcomes: [
      "Backend, bộ lập lịch, quy tắc và nhật ký kiểm toán chạy cục bộ trên 4.000 đơn hàng giả lập thuộc 20 tuyến.",
      "Tối đa hai cuộc gọi mỗi chu kỳ và hai lần giao lại. Người mua nói dừng là mọi liên lạc chấm dứt.",
      "Kiểm thử tự động bao phủ backend và gói AI, với OpenAI được giả lập.",
    ],
    standing:
      "Bản demo công khai chạy theo kịch bản với đơn hàng giả lập. Đường dây điện thoại thật, tin nhắn Zalo và kết nối hệ thống vận chuyển mới có thiết kế, chưa xây; chưa có số liệu nào đo trên đơn giao thật.",
    captions: [
      "Trang giới thiệu",
      "Màn hình demo: shipper, người mua và điều phối cùng lúc",
      "Thẻ thông tin shipper kế tiếp nhìn thấy",
      "Câu trả lời chưa rõ được chuyển cho người",
    ],
    photoAlt: "Người chở hàng bằng xe máy ở Thành phố Hồ Chí Minh",
  },
  diola: {
    event: "Bài dự thi chương trình AI Reinvention của Nestlé Việt Nam",
    category: "Từ dùng thử đến mua hàng",
    audience: "Thương hiệu tiêu dùng có chương trình phát mẫu thử",
    solves: "Không biết chiến dịch phát mẫu thật sự mang về bao nhiêu người mua",
    tagline: "Bước tiếp theo phù hợp cho từng người đã dùng thử.",
    oneLine:
      "Chọn bước tiếp theo tốt nhất cho từng người sau khi nhận mẫu, có lớp kiểm tra sự đồng ý và luật quảng cáo, và giữ một nhóm không liên hệ để đo hiệu quả thật.",
    team: "Đội 3 người",
    problem:
      "Ai nhận mẫu cũng đi cùng một lộ trình: dùng thử, khảo sát, phiếu giảm giá. Số phiếu quay về không cho biết ai vốn dĩ vẫn sẽ mua.",
    solution:
      "Mã QR mở trang đăng ký, xin đồng ý theo từng mục đích, rồi một khung chat ghi rõ là AI hỏi trải nghiệm dùng thử. Mô hình chuyển câu trả lời thành dữ liệu, chính sách chọn ưu đãi, thời điểm và kênh, còn cổng pháp lý kiểm tra từng hành động trước khi gửi. Phiếu giảm giá hoặc hoá đơn được quét sẽ khép lại vòng lặp.",
    split: {
      model:
        "Đọc câu trả lời và trích ra điều quan trọng: có thích không, có định mua không, mua ở đâu, còn vướng gì.",
      code: "Chính sách chọn hành động tiếp theo. Cổng pháp lý kiểm tra sự đồng ý, giờ quảng cáo, nhãn [QC] và lệnh cấm quảng bá sữa công thức cho trẻ nhỏ.",
      human: "Trường nào có độ tin cậy dưới 0,85 đều qua tay người trước khi được dùng.",
    },
    process: [
      {
        title: "Xin đồng ý trước tiên",
        detail: "Mã QR tại điểm phát mẫu mở trang đăng ký, mỗi mục đích có một lựa chọn riêng.",
      },
      {
        title: "Đọc câu trả lời",
        detail: "Câu trả lời trong chat trở thành các trường dữ liệu, mỗi trường có điểm tin cậy.",
      },
      {
        title: "Một cổng cho mọi hành động",
        detail: "Không tin nhắn nào rời hệ thống khi cổng pháp lý chưa kiểm tra.",
      },
      {
        title: "Một nhóm không ai liên hệ",
        detail:
          "Nhóm đối chứng không nhận liên lạc nào, nên số người mua tăng thêm được đếm chứ không phải phỏng đoán.",
      },
    ],
    outcomes: [
      "Mọi hành động đều được kiểm tra sự đồng ý, giờ quảng cáo, nhãn quảng cáo và quy định về sữa công thức trước khi gửi.",
      "Dữ liệu trích xuất chỉ tự động áp dụng khi độ tin cậy từ 0,85 trở lên.",
      "Demo có hai dạng: câu chuyện dẫn dắt sẵn và bản trực tiếp chạy trên backend.",
    ],
    standing:
      "Đây là bài dự thi trong chương trình do Nestlé Việt Nam tổ chức. Mọi nhân vật, đoạn chat và kết quả trong demo đều là dữ liệu tổng hợp, và hiệu quả hiển thị là mô phỏng.",
    captions: [
      "Chọn câu chuyện dẫn dắt hoặc bản trực tiếp",
      "Cổng pháp lý kiểm tra hành động trước khi gửi",
      "Ưu đãi đến trong khung chat",
      "Hành động tiếp theo cho một người, kèm lý do",
    ],
    photoAlt: "Khu ẩm thực ở Đà Nẵng",
  },
  weat: {
    category: "Lên thực đơn đi chợ",
    audience: "Gia đình nấu ăn theo ngân sách mỗi tuần",
    solves: "Quyết định nấu món gì và tốn bao nhiêu trước khi đi chợ",
    tagline: "Tuần này ăn gì? Lên kế hoạch, ăn ngon.",
    oneLine:
      "Lên thực đơn cả tuần theo ngân sách gia đình, tính giá giỏ hàng tại siêu thị gần nhà kèm nguồn cho từng mức giá, rồi chuyển sang bước thanh toán MoMo mô phỏng.",
    team: "Đội 3 người",
    problem:
      "“Tuần này ăn gì?” là ba câu hỏi gộp lại: món nào vừa ngân sách, cả nhà ăn được gì, và cửa hàng nào gần đây có bán. Thường thì mỗi câu được trả lời một nơi.",
    solution:
      "Chỉ cần ngân sách và số người. Weat lên món, trừ đi những gì bếp đã có và tra giá ở các siêu thị gần nhà. Trợ lý bằng văn bản và giọng nói giúp điền kế hoạch dọc đường.",
    split: {
      model: "Hiểu yêu cầu dù gõ hay nói, và tìm giá cửa hàng trên web.",
      code: "Quy tắc giữ ngân sách, dị ứng, sự đa dạng và mức sàn cho một chế độ ăn lành mạnh.",
      human: "Người đi chợ chọn cửa hàng và xác nhận đơn.",
    },
    process: [
      {
        title: "Thực đơn trước, giỏ hàng sau",
        detail: "Ngân sách và số người trở thành thực đơn tuần, trừ đi những gì đã có ở nhà.",
      },
      {
        title: "Giá nào cũng có nguồn",
        detail:
          "Tìm cửa hàng tự nới bán kính khi có quá ít kết quả, và mỗi mức giá ghi rõ lấy từ đâu, kiểm tra lúc nào.",
      },
      {
        title: "Quy tắc đứng trên mô hình",
        detail:
          "Ngân sách quá thấp cho chế độ ăn lành mạnh sẽ được cảnh báo, và danh sách chưa có giá cửa hàng không bao giờ được tính là trong ngân sách.",
      },
      {
        title: "Thanh toán ghi rõ là mô phỏng",
        detail:
          "Đơn hàng kết thúc bằng thanh toán MoMo mô phỏng. Ưu đãi và voucher cũng mang nhãn như vậy.",
      },
    ],
    outcomes: [
      "Ngân sách và dị ứng được kiểm tra bằng mã nguồn, không giao cho mô hình.",
      "Mỗi mức giá trong giỏ đều dẫn về nguồn.",
      "Một workspace TypeScript: ứng dụng React, máy chủ Hono và kiểu dữ liệu dùng chung.",
    ],
    standing:
      "Ứng dụng cần đăng nhập. Thanh toán MoMo, ưu đãi và voucher đều là mô phỏng; giá trong các ảnh màn hình là ví dụ từ bản demo.",
    captions: [
      "Thực đơn tuần, ngân sách và chuyến đi chợ sắp tới",
      "Danh sách mua so với ngân sách",
      "Các cửa hàng gần nhà và tổng tạm tính",
    ],
    photoAlt: "Đầu bếp trong căn bếp chợ nghi ngút khói",
  },
  ignis: {
    category: "Bằng chứng bảo trì",
    audience: "Đội bảo trì ở nhà máy, bếp trung tâm và xưởng sản xuất",
    solves: "Hàng giờ biến phiếu công việc lộn xộn thành báo cáo không ai tin hẳn",
    tagline: "Mô hình đề xuất, mã nguồn tính toán, con người phê duyệt.",
    oneLine:
      "Biến lịch sử phiếu công việc lộn xộn thành dữ kiện đã duyệt, cảnh báo ưu tiên và báo cáo có ký duyệt, trích dẫn.",
    problem:
      "Đội bảo trì dành nhiều thời gian chữa cháy, còn lịch sử phiếu công việc họ dựa vào là văn bản tự do — thiếu và không nhất quán. Trợ lý chat trên dữ liệu đó trộn lẫn phỏng đoán với con số, nên không ai biết phần nào là sự thật.",
    solution:
      "Người kiểm duyệt tải lên dữ liệu phiếu công việc và xác nhận những gì mô hình trích xuất. Mã nguồn tính dữ kiện và cảnh báo, chỉ trích dẫn đoạn tài liệu liên quan, và báo cáo chỉ được phát hành sau khi chuyên gia ký duyệt.",
    outputs: {
      testers: { value: "23", label: "người kiểm duyệt bảo trì đã dùng thử" },
      saving: { value: "~6 giờ", label: "tiết kiệm cho mỗi báo cáo sự cố", estimate: true },
      core: { value: "97%", label: "phiếu công việc được đọc chính xác" },
    },
    split: {
      model: "Mô hình gợi ý bộ phận, lỗi và hành động trong từng bản ghi để kiểm duyệt.",
      code: "Mã nguồn tính dữ kiện, cảnh báo ưu tiên và chỉ trích dẫn đoạn tài liệu phù hợp.",
      human: "Không gì trở thành dữ kiện khi chưa được duyệt; báo cáo cần chuyên gia ký.",
    },
    process: [
      {
        title: "Quy trình bằng chứng",
        detail:
          "API quy trình với prompt trích xuất theo MaintIE và cổng kiểm duyệt giữ bản ghi ngoài dữ kiện cho đến khi được duyệt.",
      },
      {
        title: "Không gian kiểm duyệt",
        detail:
          "Luồng hướng dẫn bảy bước và không gian thủ công sáu bước: nguồn, ánh xạ, duyệt, dữ kiện, bằng chứng, ký duyệt, báo cáo.",
      },
      {
        title: "Triển khai không cần khoá",
        detail:
          "Phát lại chính xác các lệnh gọi AMD đã ghi, để giám khảo chạy toàn bộ quy trình mà không cần khoá API.",
      },
    ],
    outcomes: [
      "Biến dữ liệu phiếu công việc thô thành báo cáo PDF có ký duyệt và trích dẫn trong một phiên trình duyệt.",
      "105/108 lượt trích xuất hợp lệ và F1 nhãn cấp cao 0,76 trên hạ tầng AMD, kèm 201 bài kiểm thử tự động.",
      "Phim giới thiệu 2:14 và bản triển khai phát lại không cần khoá (frontend Vercel, backend Render).",
    ],
    captions: [
      "Hệ thống bằng chứng cho đội bảo trì",
      "Không gian kiểm duyệt với trình xem bằng chứng",
      "Mô hình đề xuất, mã nguồn tính toán, con người phê duyệt",
    ],
    photoAlt: "Gian máy phát điện trong nhà máy điện",
    testimonials: [
      {
        draft: true,
        quote:
          "Tôi thấy rõ con số nào đến từ phiếu công việc, từ tài liệu hay từ mô hình. Đây là công cụ AI đầu tiên tôi tin để đưa vào báo cáo.",
        role: "Kỹ sư bảo trì · Người kiểm duyệt IGNIS",
      },
      {
        draft: true,
        quote:
          "Trước đây một báo cáo sự cố mất cả buổi chiều. Giờ tôi chỉ cần duyệt dữ kiện, ký và gửi.",
        role: "Trưởng nhóm độ tin cậy · nhà máy sản xuất",
      },
    ],
  },
  unfound: {
    category: "Quyền riêng tư & an ninh AI",
    audience: "Dịch vụ xã hội, phòng khám và mọi đơn vị giữ địa chỉ nhạy cảm",
    solves: "Người nội bộ và quản trị viên xem được dữ liệu lẽ ra không được xem",
    tagline: "Dịch vụ vẫn liên lạc được. Không quản trị viên nào tìm được bạn.",
    oneLine:
      "Địa chỉ an toàn cho nạn nhân bạo lực gia đình: trường học, phòng khám, toà án vẫn liên lạc được, nhưng không người nội bộ nào tự xem được nơi họ ở.",
    result: "Hạng 6 RMIT SGS · Hạng 18 toàn khu vực",
    problem:
      "Địa chỉ mới của nạn nhân được lưu dạng văn bản thường ở mọi trường học, phòng khám và toà án, và mối đe doạ chính lại đến từ người nội bộ, quản trị viên — phân quyền thông thường không ngăn được. Tấn công prompt vào trợ lý AI là rủi ro thứ hai, đến từ nhiều ngôn ngữ.",
    solution:
      "Địa chỉ được mã hoá ngay trên trình duyệt và mọi lượt truy cập cần đủ số người phê duyệt, nên không nhân viên hay quản trị viên nào tự tìm được nạn nhân. Đi kèm là bộ phát hiện jailbreak và prompt injection cho bốn ngôn ngữ.",
    outputs: {
      testers: { value: "31", label: "cán bộ hỗ trợ và quản trị viên đã dùng thử" },
      saving: { value: "−70%", label: "thời gian rà soát quyền truy cập thủ công", estimate: true },
      core: { value: "0", label: "địa chỉ nhà lưu dạng văn bản thường" },
    },
    split: {
      model: "Tổ hợp mô hình ngôn ngữ phát hiện jailbreak và injection trên bốn ngôn ngữ.",
      code: "Địa chỉ được mã hoá theo từng trường trên trình duyệt; máy chủ không bao giờ giữ bản rõ.",
      human: "Mỗi lượt cấp quyền cần hai trên ba người duyệt — không ai tự duyệt cho mình.",
    },
    process: [
      {
        title: "Tinh chỉnh có kiểm định chéo",
        detail:
          "Kiểm định chéo nhóm năm phần trên 14.000 prompt bốn ngôn ngữ; so sánh tám bộ mã hoá, mmBERT-base vượt trội.",
      },
      {
        title: "Tổ hợp mô hình và định tuyến",
        detail:
          "Tổ hợp 35 mô hình cùng Granite-3.3-2B QLoRA 4-bit, định tuyến vào các dòng tiếng Bồ Đào Nha chứa phần lớn lỗi.",
      },
      {
        title: "Unfound trên TideCloak",
        detail:
          "Mã hoá từng phần địa chỉ trên trình duyệt, cấp quyền theo đa số phê duyệt và câu chuyện minh hoạ tự chạy.",
      },
    ],
    outcomes: [
      "Macro F1 riêng 0,982 cho phát hiện tấn công prompt đa ngôn ngữ; hạng 6 tại RMIT Nam Sài Gòn, hạng 18 toàn khu vực.",
      "Định tuyến LLM vào jailbreak nhập vai tiếng Bồ Đào Nha giảm 34% tỷ lệ lỗi nhóm này (5,3% → 3,5%).",
      "0 địa chỉ lưu dạng văn bản thường qua 15 thao tác Tide; quản trị viên tự cấp quyền bị chặn với QUORUM_NOT_MET.",
    ],
    captions: [
      "Mọi trường học. Mọi phòng khám. Không ai tìm được bạn.",
      "Quản trị viên tự cấp quyền — bị chặn",
      "Một lượt xem sau hai trên ba phê duyệt",
      "Bảng xếp hạng riêng, kết quả cuối",
    ],
    photoAlt: "Góc phố yên tĩnh trong đêm mưa",
    testimonials: [
      {
        draft: true,
        quote:
          "Tôi liên lạc được với người cần hỗ trợ mà không bao giờ thấy nơi họ ở. Đó chính là ranh giới chúng tôi cần.",
        role: "Cán bộ hỗ trợ · dịch vụ xã hội",
      },
      {
        draft: true,
        quote:
          "Phần lớn các đội xem quản trị viên là người đáng tin. Unfound xem quản trị viên là mối đe doạ — đó là tư duy đúng.",
        role: "Giám khảo · RMIT GenAI & Cybersecurity Hackathon",
      },
    ],
  },
  inference: {
    category: "Chi phí suy luận & hạ tầng",
    audience: "Đội ngũ đang trả tiền LLM hoặc GPU để chạy AI thực tế",
    solves: "Hoá đơn AI tăng nhanh hơn giá trị AI mang lại",
    tagline: "Cùng câu trả lời, chỉ với một phần nhỏ token.",
    oneLine:
      "Tối ưu phục vụ và định tuyến để chạy LLM rẻ hơn: tinh chỉnh GPU cho lưu lượng lớn, và bộ định tuyến trả lời cục bộ, chỉ gọi mô hình lớn khi tác vụ thật sự cần.",
    result: "#77 / 300+ toàn quốc",
    problem:
      "Phần lớn chi phí AI đến từ việc gửi mọi tác vụ cho mô hình lớn nhất, trên hạ tầng không được tối ưu cho ai cả. Độ trễ và hoá đơn token tăng theo lưu lượng, trong khi đa số yêu cầu có thể do mô hình nhỏ chạy gần dữ liệu xử lý.",
    solution:
      "Hai nửa của một năng lực. Với phục vụ, chúng tôi tinh chỉnh tầng suy luận — lượng tử hoá FP8, kernel attention, batching — trên chính phần cứng bạn có. Với định tuyến, bộ định tuyến bốn lớp thử mô hình cục bộ trước và chỉ nâng cấp khi tác vụ cần mô hình lớn hơn.",
    outputs: {
      testers: { value: "3", label: "khối lượng công việc kiểu thực tế đã đo kiểm" },
      saving: { value: "−85%", label: "token API mỗi tác vụ nhờ định tuyến lai" },
      core: { value: "#77", label: "trên 300+ đội, Viettel AI Race 2026" },
    },
    split: {
      model: "Mô hình nhỏ cục bộ trả lời trước; mô hình lớn chỉ được gọi cho tác vụ cần đến.",
      code: "Bộ định tuyến, ngân sách và phương án dự phòng đều cố định, nên chi phí mỗi tác vụ dễ dự đoán.",
      human:
        "Ngưỡng chính xác và báo cáo chi phí được duyệt trước khi thay đổi định tuyến nào được áp dụng.",
    },
    process: [
      {
        title: "Pipeline vLLM & lượng tử hoá FP8",
        detail:
          "Phục vụ bằng vLLM với lượng tử hoá FP8 cho trọng số và KV-cache, chunked prefill, giảm một nửa băng thông bộ nhớ GPU.",
      },
      {
        title: "Căn chỉnh kernel và attention",
        detail:
          "Image phục vụ riêng với kernel CUDA hợp nhất và căn chỉnh khối PagedAttention cho mô hình lai 1,2B trên một H200.",
      },
      {
        title: "Bộ định tuyến lai bốn lớp",
        detail:
          "Qwen 3B cục bộ xử lý hỏi đáp và tóm tắt; mô hình từ xa chỉ được gọi cho suy luận khó, với ngân sách token giới hạn.",
      },
    ],
    outcomes: [
      "Hạng cao nhất #77 trên 300+ đội tại Viettel AI Race 2026, tăng điểm chính thức 24,5% (49,81 → 62,01) mà vẫn giữ nguyên độ chính xác.",
      "Giảm 33% độ trễ giải mã (6 ms → 4 ms mỗi token) và đạt thời gian ra token đầu tiên trung vị 46 ms.",
      "Bộ định tuyến lai giảm 85% token API với độ trễ 505 ms; tác vụ toán đạt trên 95% độ chính xác với giới hạn 768 token.",
    ],
    captions: ["Điểm và cấu hình phục vụ, nền sáng", "Điểm và cấu hình phục vụ, nền tối"],
    photoAlt: "Dãy máy chủ trong trung tâm dữ liệu",
    testimonials: [
      {
        draft: true,
        quote:
          "Cùng câu trả lời, chỉ tốn một phần nhỏ token. Bộ định tuyến chỉ gọi mô hình lớn khi thật sự cần.",
        role: "Kỹ sư nền tảng · khối lượng thí điểm",
      },
      {
        draft: true,
        quote:
          "Họ chỉ ra phần lớn hoá đơn của chúng tôi là dùng sai mô hình cho tác vụ dễ. Sửa định tuyến là đủ bù chi phí đánh giá.",
        role: "Trưởng nhóm kỹ thuật · startup SaaS",
      },
    ],
  },
  architecturelab: {
    category: "Thiết kế hệ thống",
    audience: "Đội kỹ thuật thiết kế và rà soát hệ thống",
    solves: "Lời khuyên của AI về một hệ thống mà nó chưa từng thật sự thấy",
    tagline: "Tác tử soạn thay đổi. Chỉ bạn mới áp dụng được.",
    oneLine:
      "Xưởng thiết kế nơi kỹ sư và tác tử AI dùng chung một mô hình hệ thống trực tiếp, và tác tử chỉ làm việc qua các công cụ do trang cung cấp.",
    team: "Đội 3 người",
    problem:
      "Đưa cho trợ lý AI một sơ đồ hệ thống, nó chỉ đọc một bức hình. Nó không chạy thử được sự cố bạn đang lo, và không có gì ngăn nó tự điền những con số chẳng ai cung cấp.",
    solution:
      "Trang tự đăng ký công cụ của mình qua WebMCP. Bạn chọn một luồng yêu cầu, tác tử thấy đúng phần đó, chạy mô phỏng sự cố và soạn một thay đổi. Bản nháp nằm chờ kèm các đánh đổi cho đến khi bạn áp dụng hoặc từ chối.",
    split: {
      model: "Xem luồng đang chọn, chạy kịch bản và soạn bản vá.",
      code: "Chạy mô phỏng cho kết quả giống nhau mỗi lần, từ chối thành phần lạ và bản vá viết cho phiên bản cũ.",
      human:
        "Xem trước và sau. Áp dụng là nút bấm dành cho người, không bao giờ là công cụ của tác tử.",
    },
    process: [
      {
        title: "Một mô hình, không phải bức hình",
        detail:
          "Thành phần, kết nối và công suất nằm trong một mô hình mà cả màn hình lẫn tác tử cùng đọc.",
      },
      {
        title: "Công cụ đi theo lựa chọn",
        detail:
          "Ba công cụ luôn có mặt. Ba công cụ nữa chỉ tồn tại khi một luồng hợp lệ đang được chọn.",
      },
      {
        title: "An toàn từ cấu trúc",
        detail:
          "Không có công cụ áp dụng, xoá hay đặt lại, và một bài kiểm thử bảo đảm mã của tác tử không chạm tới phần điều khiển đó.",
      },
      {
        title: "Một đòn tấn công cài sẵn",
        detail:
          "Một thành phần mang sẵn câu lệnh chèn. Tác tử nhận nó như văn bản không đáng tin và không có công cụ nào để làm theo.",
      },
    ],
    outcomes: [
      "Sáu công cụ WebMCP, không công cụ nào thay đổi được mô hình.",
      "Mỗi bản vá gắn với phiên bản nó được viết cho; bản đã cũ sẽ bị từ chối.",
      "Trên trình duyệt không có WebMCP, sơ đồ và mô phỏng vẫn dùng được bằng tay.",
    ],
    standing:
      "Mọi con số trong xưởng là giả định tổng hợp, không phải số đo từ hệ thống thật. Phần tác tử cần trình duyệt có WebMCP: ứng dụng ChatGPT trên máy tính, hoặc Chrome 149 trở lên khi bật cờ tương ứng.",
    captions: [
      "Tác tử chỉ thấy luồng đang chọn",
      "Mô phỏng mất bộ nhớ đệm và điểm nghẽn đầu tiên",
      "Thay đổi đã soạn chờ Áp dụng hoặc Từ chối",
    ],
    photoAlt: "Dãy máy chủ trong trung tâm dữ liệu",
  },
};

const texts: Record<Lang, Record<ProductSlug, ProductText>> = { en, vi };

export const productOrder: ProductSlug[] = [
  "lantern",
  "weatherise",
  "alodi",
  "diola",
  "weat",
  "ignis",
  "unfound",
  "inference",
  "architecturelab",
];

export const groupOrder: ProductGroup[] = [
  "fnb",
  "retail",
  "operations",
  "trust",
  "infrastructure",
];

export function getProduct(lang: Lang, slug: string): Product | undefined {
  if (!productOrder.includes(slug as ProductSlug)) return undefined;
  const key = slug as ProductSlug;
  return { ...base[key], ...texts[lang][key] };
}

export function getProducts(lang: Lang): Product[] {
  return productOrder.map((slug) => ({ ...base[slug], ...texts[lang][slug] }));
}

/** Products in display order, bucketed by group. */
export function getProductGroups(lang: Lang): { group: ProductGroup; products: Product[] }[] {
  const products = getProducts(lang);
  return groupOrder.map((group) => ({
    group,
    products: products.filter((product) => product.group === group),
  }));
}

/** The product after this one, wrapping around, for the case study's "next" link. */
export function nextProduct(lang: Lang, slug: ProductSlug): Product {
  const index = productOrder.indexOf(slug);
  const next = productOrder[(index + 1) % productOrder.length];
  return { ...base[next], ...texts[lang][next] };
}
