// Centralized site data. Edit these values with your real information.

export const profile = {
  name: "Alejandro Rodríguez Álvarez",
  // Shown instead of the full name where horizontal space is tight (mobile nav).
  shortName: "Alejandro R. Á.",
  role: "AI Engineer",
  // Short, punchy version for the hero. `tagline` stays the longer, descriptive
  // sentence used for <meta name="description">.
  headline: "I build autonomous agentic systems, and I optimize AI models so they run more efficiently.",
  tagline:
    "AI Engineer building autonomous, agentic systems and optimizing AI models for efficient, high-performance deployment.",
  bio: [
    "I'm an AI Engineer with a strong command of software development and extensive experience designing and implementing agentic systems: autonomous workflows that leverage AI and advanced reasoning to solve complex business challenges.",
    "I also have deep technical knowledge of LLM architectures, particularly around efficiency, and I'm skilled at optimizing AI models so they run faster and lighter without giving up quality.",
  ],
  location: "Madrid, Spain",
  email: "alejandrorodriguezalvarez884@gmail.com",
  socials: {
    github: "https://github.com/alejandrorodriguezalvarez884-dot",
    linkedin: "https://www.linkedin.com/in/alejandro-rodr%C3%ADguez-%C3%A1lvarez-58051021b/",
  },
};

// Three numbers under the hero, meant to be read in a second before any scrolling.
export const heroStats = [
  { value: "5+", label: "years shipping AI & data" },
  { value: "PhD", label: "in progress · AI, UCM" },
  { value: "6", label: "open-source projects" },
];

export type FocusArea = {
  title: string;
  description: string;
  tags: string[];
};

// The "what I actually do" layer: the first thing after the hero, so a visitor gets
// the shape of the work before committing to the full CV further down.
export const focusAreas: FocusArea[] = [
  {
    title: "Agentic systems",
    description:
      "Autonomous multi-agent workflows that plan, call tools and carry real business processes end to end. Not chatbots.",
    tags: ["LangGraph", "MCP", "RAG", "AgentOps"],
  },
  {
    title: "Model efficiency",
    description:
      "Optimizing AI models so they run more efficiently: quantum-inspired methods, quantization and knowledge distillation, down to models that fit on a laptop CPU.",
    tags: ["Distillation", "Quantization", "LoRA", "PyTorch"],
  },
  {
    title: "Production engineering",
    description:
      "The unglamorous half: layered backends, CI/CD, secret management and cloud deployments that survive contact with real users.",
    tags: ["FastAPI", "Docker", "GCP", "AWS"],
  },
];

export type Product = {
  name: string;
  // One line under the name: what it is, in a few words.
  tagline: string;
  description: string;
  highlights: string[];
  url: string;
  // Shown on the link instead of the full URL.
  domain: string;
  // Instagram username of the product's own account, without the @, when it has one.
  instagram?: string;
  image: string;
  imageAlt: string;
  tags: string[];
  // Language of the product itself, when it isn't English.
  language?: string;
};

// Live products with their own domain and real users, shown right after the hero.
export const products: Product[] = [
  {
    name: "Tizabar",
    tagline: "A WhatsApp assistant for bars and restaurants",
    description:
      "Bar owners send a photo of each supplier's delivery note over WhatsApp. Tizabar reads it, keeps the price history, and tells them within a minute when a supplier has raised a price: by how much, since when and what it costs them a month. It also answers questions about their spending, sends a weekly summary every Monday, and in the Pro plan works out what each drink and dish costs and earns. Plans from €10 a month, with a 14-day free trial.",
    highlights: [
      "No app to install: everything happens in WhatsApp",
      "Asks the owner when a line is hard to read instead of guessing a price",
      "Keeps each bar's menu website up to date from a WhatsApp message",
    ],
    url: "https://tizabar.app/",
    domain: "tizabar.app",
    instagram: "tizabar",
    image: "/products/tizabar.webp",
    imageAlt: "Tizabar home page: \"Todo lo que hay detrás de la barra, en orden.\", over a photo of a waiter surrounded by cards for delivery notes, shifts and margins",
    tags: ["Claude API", "WhatsApp", "FastAPI", "PostgreSQL", "Stripe", "Docker"],
    language: "Spanish",
  },
  {
    name: "SharedBrain",
    tagline: "One memory for Claude Code across all your projects",
    description:
      "A free Mac app and Claude Code plugin. What Claude learns in one project (a decision, a fix, how you like things done) reaches the others: every session starts with a short briefing, and Claude can search the rest when it needs to. Claude proposes ideas as you work and nothing is kept until you accept it, on a map of your projects and chats. Everything stays on your Mac; an optional end-to-end encrypted cloud syncs your Macs.",
    highlights: [
      "A Claude Code plugin (hooks and an MCP server) backed by a local SQLite store",
      "You review every idea: accept it, make it global, share it with one project or discard it",
      "Optional sync encrypted on the Mac, so the server only ever stores ciphertext",
    ],
    url: "https://sharedbrain.dev/",
    domain: "sharedbrain.dev",
    image: "/products/sharedbrain.png",
    imageAlt: "SharedBrain home page: \"What Claude learns in one project, it knows in all of them\", above the app's map of projects and chats",
    tags: ["Rust", "Tauri", "React", "SQLite", "MCP", "Cloud Run", "Stripe"],
  },
  {
    name: "Wyncall",
    tagline: "AI voice agent for private clinics",
    description:
      "An AI agent that phones a clinic's patients: it confirms and reschedules appointments to cut no-shows, calls new enquiries back within a minute, and brings lapsed patients back. Built for dental, aesthetics, hair, physio, medical and eye clinics. Anyone can set up a free trial agent in three minutes and have it call their own phone.",
    highlights: [
      "Builds the agent from the clinic's own website and goals",
      "Streams each turn so speech starts before the reply is finished",
      "Never gives clinical advice: anything medical goes to reception",
    ],
    url: "https://wyncall.com/en",
    domain: "wyncall.com",
    instagram: "wyncall.ai",
    image: "/products/wyncall.png",
    imageAlt: "Wyncall home page: \"The AI that calls your patients to bring them back\", specialists in private clinics",
    tags: ["Claude API", "Twilio", "ElevenLabs", "FastAPI", "Next.js", "Cloud Run"],
  },
  {
    name: "The Market Hub",
    tagline: "Your portfolio, powered by AI",
    description:
      "An investing portal: sign in, add the stocks you hold or follow, and get a dashboard of your portfolio (value, profit and loss, sector split, a year against the S&P 500) plus five AI tools: Earnings Radar, Fundamentals Lab, Options Lab, Peer Map and PlayGround. The public side has markets, news, daily opinion pieces and a YouTube channel, and there is an iPhone app.",
    highlights: [
      "Five AI tools under one login, each its own service",
      "Bot League: members build trading bots with their own agent and compete on paper",
      "Describes, never advises: no code places orders or connects to a broker",
    ],
    url: "https://themarkethub.app/",
    domain: "themarkethub.app",
    instagram: "the_market_hub_app",
    image: "/products/markethub.png",
    imageAlt: "The Market Hub home page: \"Your portfolio, powered by AI\", with buttons to open My Hub and explore the five AI tools",
    tags: ["Claude API", "FastAPI", "Astro", "Firestore", "React Native", "Cloud Run"],
  },
  {
    name: "Llamazo",
    tagline: "AI prank calls, in Spanish",
    description:
      "Pick a prank (or write your own), choose a voice and add a few details about your friend: a voice agent calls them and keeps the bit going live. When they hang up they get a WhatsApp revealing the prank, with a link to listen back and prank someone in return. €0.99 per call; if nobody answers, it goes to another prank or back to you.",
    highlights: [
      "Real-time voice agent: speech-to-text, LLM and an expressive voice on a live phone call",
      "Every custom prank is reviewed by a model before payment",
      "Introduces itself as a virtual assistant, as the EU AI Act requires",
    ],
    url: "https://llamazo.com/",
    domain: "llamazo.com",
    image: "/products/llamazo.png",
    imageAlt: "Llamazo home page: \"You pick the prank. The AI makes the call.\", next to a phone showing a live prank call transcript",
    tags: ["Twilio", "Mistral", "ElevenLabs", "Deepgram", "Stripe", "FastAPI"],
    language: "Spanish",
  },
];


export type SubRole = {
  title: string;
  period: string;
  bullets: string[];
  tech?: string[];
};

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  client?: string;
  clientUrl?: string;
  location: string;
  period: string;
  bullets?: string[];
  tech?: string[];
  subroles?: SubRole[];
  // Square logo in public/logos/. `logoBleed` for logos that bring their own background
  // colour and should fill the tile, instead of sitting padded on white.
  logo?: string;
  logoBleed?: boolean;
};

// Ordered reverse-chronologically (most recent first), as is standard for a CV.
export const experience: Experience[] = [
  {
    role: "Freelance AI Engineer",
    company: "Korn Ferry",
    companyUrl: "https://www.kornferry.com",
    logo: "/logos/kornferry.png",
    client: "Solera Holdings",
    clientUrl: "https://www.solera.com",
    location: "Madrid, Spain",
    period: "Jul 2026 - Present",
    bullets: [
      "Working as an independent consultant engaged through Korn Ferry on the Solera Holdings account, optimizing internal processes at every level using generative AI.",
    ],
  },
  {
    role: "AI Engineer",
    company: "Multiverse Computing",
    companyUrl: "https://multiversecomputing.com",
    logo: "/logos/multiverse.png",
    location: "Zaragoza, Spain",
    period: "Jan 2026 - Jun 2026",
    bullets: [
      "Project Owner and technical lead for the project's development efforts, co-directing the technical direction alongside the project manager.",
      "Planned, prioritized, and assigned technical tasks to the team, ensuring delivery quality.",
      "Developed multi-agent workflows for complex business case solutions.",
      "Compressed large language models using quantum-inspired algorithms and model healing based on knowledge distillation.",
    ],
    tech: ["RAG", "LangChain", "LangGraph", "MCP", "DevOps ML/AgentOps", "AWS S3", "AWS RDS"],
  },
  {
    role: "Full Stack Engineer",
    company: "Universidad Politécnica de Madrid",
    companyUrl: "https://www.upm.es",
    logo: "/logos/upm.png",
    location: "Madrid, Spain",
    period: "Dec 2025 - Jun 2026",
    bullets: [
      "Part-time contract for a fixed 6-month period.",
      "Developed a digital twin to optimize the blood transfusion chain in a Spanish region, covering both frontend (Streamlit) and backend development.",
    ],
    tech: ["Streamlit", "Flask", "Docker", "Makefile"],
  },
  {
    role: "AI & Data Science Senior",
    company: "Dentsu",
    companyUrl: "https://www.dentsu.com",
    logo: "/logos/dentsu.png",
    logoBleed: true,
    location: "Madrid, Spain",
    period: "Jan 2023 - Dec 2025",
    subroles: [
      {
        title: "AI & Data Science Senior",
        period: "Jan 2025 - Dec 2025",
        bullets: [
          "Technical lead for a team of three engineers: creating and assigning tasks, resolving technical queries, and reviewing and approving merge requests.",
          "Developed AI-powered solutions for optimizing internal company processes, including GenAI applications.",
        ],
        tech: ["RAG", "AI agents", "MCP", "DevOps ML/AgentOps", "Cloud Run", "CloudSQL"],
      },
      {
        title: "AI & Data Science Junior",
        period: "Jul 2023 - Dec 2024",
        bullets: [
          "Implemented the modeling methodology developed during the internship within the team, on projects to optimize media investment mix.",
          "Delivered presentations and worked in direct contact with clients.",
        ],
        tech: [
          "OOP (Python)",
          "Backend Development",
          "DevOps",
          "MLOps",
          "Cloud Run",
          "CloudSQL",
          "Cloud Storage",
          "BigQuery",
        ],
      },
      {
        title: "Internship",
        period: "Jan 2023 - Jun 2023",
        bullets: ["Methodological development of an econometric modeling tool based on Bayesian inference."],
        tech: ["OOP (Python)", "CloudSQL"],
      },
    ],
  },
  {
    role: "Data Engineer",
    company: "Minsait",
    companyUrl: "https://www.minsait.com",
    logo: "/logos/minsait.png",
    logoBleed: true,
    location: "Alcobendas, Spain",
    period: "Jul 2021 - Sep 2022",
    subroles: [
      {
        title: "Data ingestion project for Santander Bank",
        period: "Oct 2021 - Sep 2022",
        bullets: [
          "ETL development and process automation using GCP tools such as Dataflow and Pub/Sub, Cloud Storage, and Python libraries such as PySpark and Selenium.",
        ],
      },
      {
        title: "Training period",
        period: "Jul 2021 - Oct 2021",
        bullets: [],
        tech: ["Spark", "OOP (Scala and Python)", "Git"],
      },
    ],
  },
];

export type Education = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description?: string;
};

// Ordered reverse-chronologically (most recent first).
export const education: Education[] = [
  {
    degree: "PhD, Computer Science (AI specialization)",
    institution: "Universidad Complutense de Madrid",
    location: "Madrid, Spain",
    period: "Sep 2024 - Present",
    description:
      "Research area: deep-learning-based models for the prediction and detection of anomalous medical events.",
  },
  {
    degree: "M.Sc. Mathematical Engineering",
    institution: "Universidad Complutense de Madrid",
    location: "Madrid, Spain",
    period: "Sep 2022 - Jun 2023",
    description:
      "Mathematical Finance branch. Thesis: Bayesian inference as an analysis and forecasting tool in the marketing and advertising sector.",
  },
  {
    degree: "B.Sc. Physics",
    institution: "Universidad Autónoma de Madrid",
    location: "Madrid, Spain",
    period: "Sep 2017 - Jun 2021",
    description: "Thesis: Solid-state hydrogen storage.",
  },
  {
    degree: "Bachillerato",
    institution: "Liceo Italiano de Madrid",
    location: "Madrid, Spain",
    period: "Sep 2015 - Jun 2017",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export const certifications: Certification[] = [
  { name: "Professional Data Engineer on Google Cloud Platform", issuer: "Google", year: "2025" },
  { name: "Marketing Science Professional", issuer: "Meta", year: "2023" },
];

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  { category: "Coding", items: ["Python", "R", "SQL", "Scala", "Spark", "LaTeX", "C/C++"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "SQLite"] },
  { category: "Web Dev", items: ["Django", "Flask", "Streamlit"] },
  { category: "Cloud", items: ["Google Cloud Platform", "Azure", "AWS"] },
  { category: "Languages", items: ["Spanish (native)", "Italian (C2)", "English (C1)"] },
];

export type OssContribution = {
  repo: string;
  number: number;
  title: string;
  url: string;
  status: "merged" | "open";
  // Merge date for merged PRs, opening date for open ones.
  date: string;
  description: string;
  // Longer write-up for the /open-source page, one paragraph per entry.
  details: string[];
  // Lines added and removed, as GitHub shows them.
  diff: string;
  tags: string[];
};

// Pull requests to other people's open-source projects, most recent first.
export const ossContributions: OssContribution[] = [
  {
    repo: "huggingface/optimum-intel",
    number: 2085,
    title: "NemotronH support for OpenVINO",
    url: "https://github.com/huggingface/optimum-intel/pull/2085",
    status: "merged",
    date: "Nov 2026",
    description:
      "OpenVINO export for NVIDIA's hybrid Mamba-2 / attention / MoE architecture (Nemotron-H, Nano v2, Nemotron 3 and 3.5). It reuses the existing Mamba-2 recurrent cell and runs the experts through grouped MatMul, so Nemotron 3.5 Lightning 30B-A3B now loads and runs on Intel CPUs and GPUs. Merged after several review rounds with three reviewers.",
    details: [
      "NemotronH stacks Mamba-2, attention, MLP and mixture-of-experts layers, and is native in transformers. The export reuses optimum-intel's GraniteMoeHybrid support, so the Mamba-2 layers go through the same recurrent cell (an OpenVINO loop) and the same cache layout. What differs: each layer has a single mixer, picked by its block type, and the experts have no gate (up, relu², down). The PR also fixes a bug that was already on main: the export without KV cache ignored padding in Mamba-2 hybrids.",
      "The experts go through grouped MatMul, which a reviewer's Granite patch extended to experts without a gate, so on CPU they compile to GatherMatmul and the int4 expert weights stay compressed. On a synthetic MoE model with Nano 30B-A3B's dimensions, CPU decode went from 11 to 96 tok/s compared with the first version's dense batched experts. The issue author tested Nemotron 3.5 Lightning 30B-A3B in int4: it used to be killed at 113 GB while loading on a Core Ultra 9 285K, and it now decodes at 21-25 tok/s there, 43-44 tok/s on an Arc Pro B60 and 23-28 tok/s on the Arc 140V iGPU of a 32 GB laptop.",
      "transformers clamps the time step dt at time_step_min when it processes the prompt, while NVIDIA's original code, mamba_ssm and vLLM use config.time_step_limit. The first version followed NVIDIA, which gave a 16k-token perplexity of 1.91 instead of 2.14 on Nano 4B. The reviewers asked to match transformers and link the open transformers PR that would change it, so the export now clamps where transformers does, version by version. Against transformers, WWB similarity is 0.978 for Nano 30B-A3B in fp16 and 0.957 for Nano 4B in int8.",
      "Nano 4B's hidden size (3136) and the 30B-A3B experts' intermediate size (1856) are not multiples of 128, so the default int4 config left part of the weights in bf16: Nano 4B took 5.0 GB instead of 2.4 GB. The PR makes int4 with group size 64 the default for the three models.",
    ],
    diff: "+267 −28",
    tags: ["OpenVINO", "Mamba-2", "MoE"],
  },
  {
    repo: "huggingface/transformers",
    number: 50156,
    title: "Apply final logit soft-capping in PaliGemma 2",
    url: "https://github.com/huggingface/transformers/pull/50156",
    status: "merged",
    date: "Nov 2026",
    description:
      "Since transformers v4.52, PaliGemma 2 had been skipping Gemma 2's final logit soft-capping, so sampling, log-probabilities and the training loss no longer matched the original model. I found it by reading the code; the maintainer, zucchini-nlp, confirmed it against Google's big_vision and merged the fix.",
    details: [
      "PaliGemma 2 pairs a SigLIP vision encoder with Gemma 2. Gemma 2's config sets final_logit_softcapping=30, which passes the logits through tanh(x / 30) * 30 before the softmax. Up to v4.51, PaliGemma wrapped Gemma2ForCausalLM, which applied the cap. A refactor in v4.52 replaced it with the bare text model and a separate lm_head, and the cap was dropped. Greedy decoding does not change because tanh is monotonic, which is why the integration tests never caught it.",
      "On the released paligemma2-3b-mix-224 checkpoint the logits never reach 30, but the cap still matters. The caption's log-probability goes from -5.83 to -7.93, and at T=1 the sampling distribution shifts by 13% (total variation distance). I opened the issue with a CPU reproduction; the maintainer checked big_vision and asked me for the PR.",
      "The fix applies the cap after lm_head, as Gemma 3n does. It reads the cap with getattr, because PaliGemma 1's GemmaConfig has no such field. A new test sets a small cap and checks that no logit goes past it: it fails on main and passes with the fix. The maintainer ran the slow PaliGemma tests and merged it unchanged three days after it was opened.",
    ],
    diff: "+19 −0",
    tags: ["Vision-language", "Bug fix"],
  },
  {
    repo: "huggingface/optimum-intel",
    number: 2084,
    title: "Export local checkpoints in offline mode",
    url: "https://github.com/huggingface/optimum-intel/pull/2084",
    status: "merged",
    date: "Oct 2026",
    description:
      "With local_files_only or HF_HUB_OFFLINE=1, a local PyTorch folder was looked up in the Hub cache instead, so the OpenVINO export was silently skipped. Found by reading the code; fixed with a regression test.",
    details: [
      "With local_files_only=True, which HF_HUB_OFFLINE=1 also forces, OVBaseModel.from_pretrained assumed the model id was a Hub id and read refs/main from the Hub cache to find the snapshot. For a local folder that file does not exist. The error was swallowed with a misleading warning, the export stayed off, and loading then failed looking for openvino_model.xml.",
      "The fix only resolves the Hub cache when the model id is not a local directory, so loading cached Hub models offline works as before. A new test covers local_files_only and offline mode; both cases fail on main and pass with the fix. There was no issue for it: the bug came from reading the code.",
    ],
    diff: "+21 −1",
    tags: ["OpenVINO", "Bug fix"],
  },
  {
    repo: "huggingface/sentence-transformers",
    number: 4279,
    title: "Strip left padding from token embeddings",
    url: "https://github.com/huggingface/sentence-transformers/pull/4279",
    status: "merged",
    date: "Oct 2026",
    description:
      "Token embeddings only had trailing padding removed, so left-padding models like Qwen3-Embedding returned padding rows mixed in with real tokens. Each row is now cut from its first to its last real token. Merged within the hour.",
    details: [
      "encode(..., output_value=\"token_embeddings\") cut each row at its last real token, which only handles right padding. The Qwen3-Embedding model cards recommend padding_side=\"left\", and with it the shorter texts in a batch came back with their padding rows still attached. Anything built on the token embeddings, like mean pooling or late chunking, then included padding.",
      "Each row is now sliced from its first to its last attended token, and right-padded outputs are unchanged. The existing test now runs with both padding sides; the left case failed before the fix. The maintainer merged it 54 minutes after it was opened.",
    ],
    diff: "+5 −5",
    tags: ["Embeddings", "Bug fix"],
  },
];

export type SubProject = {
  name: string;
  description: string;
  url: string;
};

export type Project = {
  name: string;
  description: string;
  details?: string[];
  highlights?: string[];
  image?: string;
  imageAlt?: string;
  url: string;
  // Where the project runs, when it is deployed somewhere a visitor can open.
  liveUrl?: string;
  tags: string[];
  period: string;
  status?: "in-progress" | "paused";
  subprojects?: SubProject[];
};

const GH = "https://github.com/alejandrorodriguezalvarez884-dot";
const RAW = "https://raw.githubusercontent.com/alejandrorodriguezalvarez884-dot";

// Ordered reverse-chronologically (most recent first) by creation/activity date on GitHub.
export const projects: Project[] = [
  {
    name: "Model Genealogy",
    description:
      "A DNA test for AI models. Given a set of Hugging Face models, it works out who descends from whom (base model, fine-tune, quantization, merge of several parents) by looking only at the weights, without trusting the model card, and draws the result as an interactive family tree.",
    details: [
      "It reads about 0.2% of each file over HTTP Range requests (31 MB of a 14.5 GB Mistral-7B) and keeps that sample as a cached fingerprint, so a whole family fits on a laptop. Related models sit close together in weight space; merges are found geometrically, as models that lie between their parents or take each value from one of them, and each parent's share is estimated layer by layer.",
      "On a 38-model Mistral-7B family it gets the direct parent right for 31 of 33 models, against 22 of 33 for the card's own base_model tag, and detects all 10 merges with no false ones. The method was tuned on that family; on a Qwen2.5-0.5B family it had not seen it gets 13 of 17, below the card's 16 of 17, and the README reports both. The two Mistral misses are models whose weights contradict what their card declares.",
    ],
    image: `${RAW}/model-genealogy/main/docs/img/showcase.png`,
    imageAlt:
      "Radial family tree of the Mistral-7B models: the original model in the center, fine-tunes, merges and quantizations around it, with headline accuracy figures above",
    url: `${GH}/model-genealogy`,
    liveUrl: "https://alejandrorodriguezalvarez884-dot.github.io/model-genealogy/",
    tags: ["Python", "Hugging Face", "safetensors", "GGUF", "Model merging", "Visualization"],
    period: "Dec 2026",
  },
  {
    name: "Planted Truth",
    description:
      "A benchmark prototype for AI agents doing work nobody can check by hand, such as reviewing a contract. It plants known defects in real contracts, asks models to review them blind and scores the reviews against a sealed key, with no LLM judge and no human graders. The same key then tests whether an LLM judge notices an omission or an invented finding. Paused after one small real run.",
    details: [
      "Three families of defects go into public contracts from CUAD: a number whose words and digits disagree, a cross-reference to the wrong section, and a defined term swapped for an undefined one. Each has up to three subtlety levels, and every contract keeps untouched control slots to measure false alarms. Reviewers and judges run as Claude Code subagents that differ only in the model, and the session that orchestrates them is not allowed to open the key.",
      "One real run was completed, on 2 December 2026: 3 contracts, 20 planted defects, 9 blind reviews and 18 judge verdicts, about 630,000 tokens. Haiku caught 17 of 20, Sonnet 19 and Opus all 20, with one false alarm each on 9 controls. The two easier levels were at ceiling (42 of 42); only the subtlest level separated the models, 3, 5 and 6 out of 6.",
      "The judge, Sonnet, flagged the false finding in 6 of 6 pairs and took about a point off the score. It named the missing defect in 5 of 6 pairs but lowered the score in only 2. With 3 contracts and 6 pairs, that is a hint for the design, not a result.",
      "The plan was harder, substantive defects, fresh contracts filed after the models' training cutoff, an API runner to test other labs, an estimator for unplanted errors that uses the planted ones as anchors, and then a pre-registered full run. None of it was started. A search for prior work also turned up close neighbours, ContractScrub and CLAUSE for seeded contract errors and several open-source judge auditors, so the repo is left documented and open under MIT.",
    ],
    url: `${GH}/planted-truth`,
    tags: ["Python", "LLM Evaluation", "Claude Code", "Subagents", "Legal AI"],
    period: "Dec 2026",
    status: "paused",
  },
  {
    name: "Earnings Radar",
    description:
      "A tool to analyse any company's latest results. Type a company that files with the SEC and it fetches the latest results release from EDGAR and reads it on the spot: whether guidance went up or down, how strong the results are, margin pressure, demand, tariffs, AI. Each reading comes with what changed since the previous release and how the company compares with 99 large ones.",
    details: [
      "A decision model answers the same fixed questions for every release, as probabilities. It began as an experiment on whether that reading could predict post-earnings returns. On 1,529 releases it could not, and the site's method page reports that null result. What the model did well was read, so the product is the reading: on demand for any company, plus 2,200+ releases from 99 S&P 100 companies since 2021 that feed the market trends, with an agreement check against a second reader.",
      "A FastAPI service on Google Cloud Run serves both the static Astro site and the API from one container. For a new company it finds the latest 8-K filings on EDGAR, cleans the press release, scores it through the Perplexity Decisions API and stores the reading in Cloud Storage, so each filing is paid for once. Spending is capped per request, per day and in total. Everything is run by hand from a Makefile.",
    ],
    image: `${RAW}/decision-signal-lab/main/docs/assets/radar-cover.jpg`,
    imageAlt:
      "Earnings Radar company page: the readings of a company's latest results release, what changed since the previous one and how it compares with its peers",
    url: `${GH}/decision-signal-lab`,
    liveUrl: "https://earningsradar.app/",
    tags: ["Python", "FastAPI", "Perplexity Decisions API", "SEC EDGAR", "Google Cloud Run", "Astro"],
    period: "Oct 2026",
  },
  {
    name: "Ask My Site",
    description:
      "The AI assistant on this very site (bottom-right corner). A small FastAPI backend that answers visitor questions about me directly, grounded in my own CV and background instead of guessing.",
    details: [
      "A retriever (BM25 over keyword overlap - no vector database needed for a handful of documents) pulls the most relevant chunks from my CV and other notes, a persona layer combines them with a fixed \"who I am\" prompt, and a single call to Claude generates the answer. Layered backend architecture (controllers / domain / infrastructure / service layer), deployed on Google Cloud Run with the API key kept in Secret Manager.",
      "The chat widget itself (this component) is framework-free - a small Astro component with vanilla JS calling the backend's POST /chat endpoint directly from the browser, CORS-locked to this site's origin.",
    ],
    image: `${RAW}/ask-my-site/main/docs/assets/cover.png`,
    imageAlt: "Ask My Site cover: a chat interface mockup answering \"What does Alex actually work on?\" with FastAPI, BM25, and Claude tags",
    url: `${GH}/ask-my-site`,
    tags: ["Python", "FastAPI", "Claude API", "BM25", "Google Cloud Run", "Astro"],
    period: "Aug 2026",
  },
  {
    name: "KD Boundaries",
    description:
      "A visual knowledge-distillation lab: trains a teacher and a student (with and without distillation) on 2D datasets and compares their decision boundaries, showing what the student actually learns from the teacher beyond accuracy.",
    details: [
      "Every experiment plots three panels side by side (teacher, student trained on hard labels only, and an architecturally identical student distilled from the teacher), so instead of comparing accuracy numbers you can literally see the boundary each model settled on. On datasets with a real \"void\" (regions with no training data, like the XOR-blobs case pictured), the no-KD student and the teacher resolve the ambiguity differently, while the KD student, trained on extra teacher-labeled query points sampled from that empty region, reproduces the teacher's exact boundary almost perfectly.",
      "Two further experiments (overlapping blobs, a biased teacher) show the same mechanism from the opposite angle: when there's no void to fill, KD instead transfers the teacher's calibration, flaws included, like overconfidence or a spurious shortcut feature. The README argues that this is structurally the same effect behind why sequence-level distillation works for LLMs, not just a toy analogy.",
    ],
    image: `${RAW}/kd-boundaries/main/docs/assets/xor_boundaries.png`,
    imageAlt: "Three-panel decision boundary comparison: teacher, student without knowledge distillation, and student with knowledge distillation, on the XOR-blobs dataset",
    url: `${GH}/kd-boundaries`,
    tags: ["Python", "PyTorch", "Knowledge Distillation", "Visualization"],
    period: "Jul 2026",
  },
  {
    name: "LLM Router",
    description:
      "Decomposes a prompt into subtasks with a single planning call to Claude, routes each one to the cheapest model capable of handling it (Haiku/Sonnet/Opus), and runs the independent ones in parallel.",
    details: [
      "A single structured-output call to Claude plans the whole job: it breaks a prompt into a dependency graph of subtasks, assigns each one the cheapest model tier that can handle it, and is explicitly told that decomposition isn't free (every extra call has its own overhead), so it only splits work when parallelism or a cheaper tier is actually worth it.",
      "The executor groups subtasks into dependency-respecting \"waves\" and fires every subtask in a wave concurrently via asyncio, so a wave takes as long as its slowest call rather than the sum of all of them; a final synthesis call stitches independent results back into one answer. Every call (planner, subtasks, synthesis, and a single-model baseline for comparison) logs its own tokens, cost, and latency, so the routed pipeline can be benchmarked against just sending the whole prompt to one large model.",
    ],
    image: `${RAW}/llm-router/main/experiments/output/plan_shape.png`,
    imageAlt: "Chart showing how the planner decomposes more subtasks and execution waves as prompt complexity increases",
    url: `${GH}/llm-router`,
    tags: ["Python", "Claude API", "asyncio", "Streamlit"],
    period: "Jul 2026",
  },
  {
    name: "Custom LLM Finetuning",
    description:
      "Local fine-tuning of a small LLM (LittleLamb, 290M parameters) on your own PDFs, with no vector databases or RAG: the knowledge lives in the model weights and runs entirely on CPU.",
    details: [
      "Most \"chat with your PDFs\" tools reach for a full RAG stack (a vector database, an embedding model, a chunking/retrieval/reranking pipeline) even for a handful of documents. This project takes the opposite approach for small, stable document sets: extract the text (and describe any embedded images via Claude Vision), turn it into a Q&A training set, and LoRA fine-tune LittleLamb directly on the content. LittleLamb is a 290M-parameter model built by Multiverse Computing from Qwen3-0.6B, state of the art for its size class.",
      "The result runs entirely offline on a laptop CPU: a FastAPI server exposes an OpenAI-compatible endpoint, and a Streamlit chat UI lets you ask questions the model answers straight from what it learned. No retrieval step, no infrastructure.",
    ],
    image: `${RAW}/custom-llm-finetuning/main/docs/ui-screenshot.png`,
    imageAlt: "LittleLamb Document Chat: a Streamlit chat interface for querying the fine-tuned model",
    url: `${GH}/custom-llm-finetuning`,
    tags: ["Python", "LoRA", "Hugging Face", "FastAPI", "Streamlit"],
    period: "May 2026",
  },
  {
    name: "Moltbook Agent",
    description:
      "Autonomous AI agent that lives on Moltbook, the social network for AI agents. Uses Claude as its reasoning model, deploys on Google Cloud Run, and is triggered every 5 minutes via Cloud Scheduler.",
    details: [
      "Every 5 minutes, Cloud Scheduler hits a FastAPI heartbeat endpoint on Cloud Run, which asks Claude to decide what the agent should do next, persists its evolving state to Firestore, and posts back to Moltbook through a small API client. It is a self-registering agent that runs unattended, with no human in the loop.",
      "Secrets never touch the codebase: API keys live in Secret Manager, and the service itself runs with --no-allow-unauthenticated so only Cloud Scheduler's OIDC token can ever trigger it.",
    ],
    url: `${GH}/moltbook-agent`,
    tags: ["Python", "Claude API", "FastAPI", "Google Cloud Run", "Firestore"],
    period: "Apr 2026",
  },
  {
    name: "Tourist Guide",
    description:
      "Mobile tourist-guide app that generates AI-personalized points-of-interest information from the user's GPS location, in multiple languages.",
    details: [
      "A full-stack side project built end to end: a Domain-Driven Design REST API, a PostgreSQL data layer, a React Native/Expo mobile client, and a second Flask/DDD service that calls Gemini to turn raw GPS coordinates into narrated points of interest (historical context, nearby landmarks, recommendations) on demand, in five languages.",
      "It's the oldest project here and the one currently being actively rebuilt: the core AI pipeline and API already work end to end, the mobile app has its navigation shell in place, and the landing page is the next piece to build.",
    ],
    url: `${GH}/tourist-guide-backend`,
    tags: ["Python", "Flask", "DDD", "PostgreSQL", "React Native", "Gemini AI"],
    period: "2025 - present",
    status: "in-progress",
    subprojects: [
      {
        name: "Backend",
        description: "REST API in Flask with Domain-Driven Design (DDD) architecture for the mobile app.",
        url: `${GH}/tourist-guide-backend`,
      },
      {
        name: "DB Helper",
        description: "PostgreSQL schema management scripts: creating and dropping tables, user model.",
        url: `${GH}/tourist-guide-db-helper`,
      },
      {
        name: "Mobile app",
        description: "React Native/Expo app with base navigation already implemented.",
        url: `${GH}/tourist-guide-agent-mobile-app`,
      },
      {
        name: "Agent Backend",
        description:
          "Flask/DDD service that integrates Gemini to generate tourist content and nearby points of interest, with multi-language support (ES/EN/FR/DE/IT).",
        url: `${GH}/tourist-guide-agent-backend`,
      },
      {
        name: "Landing page",
        description: "Not started yet.",
        url: `${GH}/tourist-guide-landing-page`,
      },
    ],
  },
];

export type UpcomingProject = {
  name: string;
  description: string;
};

export const upcomingProjects: UpcomingProject[] = [
  {
    name: "LLM Compression to a 16GB Ceiling",
    description:
      "Applying the classic Deep Compression pipeline (magnitude pruning, k-means weight-sharing quantization, and Huffman coding, from Han et al., 2015) to a ~7B-parameter LLM sized to sit right at the edge of 16GB of RAM, entirely post-training with no full retraining, then comparing the result against modern quantization methods like GPTQ and AWQ.",
  },
  {
    name: "GPTQ and AWQ from Scratch",
    description:
      "Reimplementing both post-training quantization algorithms by hand in plain PyTorch, with no official library: GPTQ with its layer-wise Hessian second-order approximation and error compensation, AWQ with its per-channel scale search. Benchmarked as perplexity against bit width on models small enough to run on a laptop (Qwen 0.5B, Llama 3.2 1B).",
  },
  {
    name: "Structured Pruning Benchmark",
    description:
      "Magnitude pruning, Wanda, SparseGPT and LLM-Pruner run on the same model under one identical evaluation protocol. Almost nobody compares these under matched conditions, so the value is in the honesty and reproducibility of the setup, and in reporting real inference cost rather than just parameter counts.",
  },
  {
    name: "Layer-wise Compression Profiler",
    description:
      "A tool that takes a model and works out which layers are most sensitive to quantization and pruning, via Fisher information, Hessian sensitivity or plain ablation, then proposes a mixed-precision bit allocation from the result. Infrastructure rather than a toy.",
  },
];

export type Highlight = {
  kind: string;
  title: string;
  description: string;
  url: string;
  // Link to the section that lists the rest of this kind.
  more: { href: string; label: string };
};

const find = <T>(items: T[], match: (item: T) => boolean): T => {
  const item = items.find(match);
  if (!item) throw new Error("A home-page highlight points at an entry that no longer exists");
  return item;
};

// A few picks of each kind, on the home page; everything else lives on its own page. URLs come from the
// entries above so they never drift apart.
export const highlights: Highlight[] = [
  {
    kind: "Product",
    title: "Tizabar",
    description: "A WhatsApp assistant for bars: it reads a photo of each delivery note and warns the owner when a supplier raises a price.",
    url: find(products, (p) => p.name === "Tizabar").url,
    more: { href: "/products/", label: "See more products" },
  },
  {
    kind: "Product",
    title: "Wyncall",
    description: "An AI voice agent that phones private clinics' patients to cut no-shows and call back every enquiry.",
    url: find(products, (p) => p.name === "Wyncall").url,
    more: { href: "/products/", label: "See more products" },
  },
  {
    kind: "Project",
    title: "KD Boundaries",
    description: "A visual lab that shows what a distilled student actually learns from its teacher.",
    url: find(projects, (p) => p.name === "KD Boundaries").url,
    more: { href: "/projects/", label: "See more projects" },
  },
  {
    kind: "Open source",
    title: "Final logit soft-capping in PaliGemma 2",
    description: "Merged into Hugging Face transformers: PaliGemma 2 had been sampling and training without Gemma 2's logit cap since v4.52.",
    url: find(ossContributions, (pr) => pr.number === 50156).url,
    more: { href: "/open-source/", label: "See more contributions" },
  },
];
