export interface KnowledgeChunk {
  id: string;
  section: string;
  title: string;
  snippet: string;
  href?: string;
}

export const knowledgeChunks: KnowledgeChunk[] = [
  {
    id: "profile-bio",
    section: "About Me",
    title: "Pranav Pant Bio",
    snippet: "Pranav Pant is an AI & ML Engineer based in Arizona. He builds reliable AI systems across NLP, retrieval, and agentic workflows, with a strong focus on grounded outputs, evaluation, and production-minded engineering. He is currently open to ML, AI platform, and applied research roles.",
    href: "mailto:pantpranav3@gmail.com"
  },
  {
    id: "profile-relocation",
    section: "About Me",
    title: "Relocation & Remote Work",
    snippet: "Pranav Pant is open to remote work and is open to relocation as well for ML, AI platform, and applied research engineering roles.",
  },
  {
    id: "profile-hobbies",
    section: "About Me",
    title: "Hobbies & Sports",
    snippet: "Outside of technology, Pranav is an active badminton player (a 2-time intramural winner at Arizona State University / ASU) and a golfer with an impressive handicap of 3.",
  },
  {
    id: "profile-contact",
    section: "Contact Info",
    title: "Contact Details & Form",
    snippet: "You can reach Pranav via email at pantpranav3@gmail.com, find his professional profile on LinkedIn at https://www.linkedin.com/in/pranav-pant-ds, or see his code on GitHub at https://github.com/PranavDS-codes. You can also send him a message directly using the interactive contact form on the left sidebar of this site.",
    href: "mailto:pantpranav3@gmail.com"
  },
  {
    id: "experience-jhf",
    section: "Experience",
    title: "Brown Heart Assistant at Joshi Health Foundation",
    snippet: "Pranav has worked as an AI/Data Engineer at Joshi Health Foundation / Brown Heart since June 2026. He built and runs the Brown Heart Assistant (BHAI), a citation-grounded cardiovascular health assistant for an NGO serving 1,000+ users. It answers only from about 6,000 curated chunks across five sources (FAQ, MASALA Study publications, Instagram, YouTube and the Brown Heart film) using router-orchestrated multi-agent RAG, and streams cited answers.",
    href: "https://bhai.thebrownheart.com/"
  },
  {
    id: "experience-jhf-tech",
    section: "Experience",
    title: "Brown Heart Technical Stack",
    snippet: "For the Brown Heart Assistant, Pranav implemented hybrid retrieval using BM25 and a pgvector HNSW index on Azure PostgreSQL, fused with reciprocal rank fusion and reranked with Cohere, with Azure OpenAI for streamed answers. Auto mode runs one planner call, parallel retrieval, one global rerank and one synthesis call with a citation validator. Safety: an emergency pre-check before any retrieval, 'unsupported' or 'partial' answers when evidence is weak, and a clinician note on patient-specific questions. It has 863 backend, 140 Vitest and 65 Playwright tests, GitHub Actions CI, signed sessions, rate limits, and LangSmith tracing with a background LLM judge.",
    href: "https://bhai.thebrownheart.com/"
  },
  {
    id: "experience-jhf-production-extras",
    section: "Experience",
    title: "Brown Heart: Pipeline, Companion Products, Analytics",
    snippet: "Around the Brown Heart Assistant, Pranav built the data pipeline (888 tests) with a manual review and publish step for the curated FAQ corpus of 343 Q&As; a MASALA Study Assistant site; a FAQ dashboard rebuilt daily from the same database; a WhatsApp bot in limited rollout; a /service/chat API with per-caller keys and rate limits; and an event-based analytics layer with Tableau dashboards.",
    href: "https://faq.thebrownheart.com/"
  },
  {
    id: "experience-rocket-lawyer",
    section: "Experience",
    title: "Rocket Lawyer Data Engineering",
    snippet: "Pranav was an AI/Data Engineering Intern (ML/NLP Focus) at Rocket Lawyer in San Francisco, CA (Remote). He built a modular NLP data-quality pipeline for Rocket Lawyer's 'Ask a Lawyer' dataset, processing 3,000+ Q&A pairs through PII anonymization, semantic deduplication, and LLM-based validation to feed Rocket Copilot. He fine-tuned a BERT-based NER model for PII anonymization across 600K+ tagged samples, reduced data redundancy by 59.5% with embedding-based deduplication, and improved compliance/content assessment accuracy by 31% with a two-layer LLM-as-a-judge validation framework using Google Cloud and Vertex AI.",
    href: "/#experience"
  },
  {
    id: "experience-ongc",
    section: "Experience",
    title: "Oil and Natural Gas Corporation (ONGC)",
    snippet: "Pranav worked as a Summer Intern at ONGC in Uttarakhand, India. He designed CNN and Spark-based intrusion detection workflows, including a CNN-based malware detector achieving 95%+ accuracy, and built a semi-supervised lithofacies classification system using Bayesian optimization over well-log data. He also developed scalable feature-engineering workflows for packet-stream and well-log data. His research outcomes on security ML and facies classification were published across conference and journal venues.",
    href: "/#experience"
  },
  {
    id: "profile-education",
    section: "Education",
    title: "Education",
    snippet: "Pranav Pant completed an M.S. in Data Science at Arizona State University (Aug 2024 - May 2026, Tempe, AZ) with a 4.00/4.00 GPA. He holds a B.Tech in Computer Science & Engineering from Kalinga Institute of Industrial Technology (Aug 2020 - Apr 2024, Odisha, India) with a 9.52/10.00 GPA.",
    href: "/#education"
  },
  {
    id: "publication-summary",
    section: "Publications",
    title: "Publication Count and Awards",
    snippet: "Pranav has 8 published works and 2 Best Paper awards: one for 'From Pixels to Insights' (OCIT 2023) and one, awarded by ONGC, for the categorical boosting well-log paper. Conference papers (4): Comparative Study of Deep Learning for Network Intrusion Detection; Image Datasets for AI/ML in Software-Defined Networking; Categorical Boosting on Well Logs; Well Log Analysis with Apache PySpark. Journal articles (2): Hybrid Ensemble Intrusion Detection (Cluster Computing); Demystifying Intrusion Detection (Utkal University Journal). Book chapters (2): Empowering Software Security; Secure Information and Data Centres.",
    href: "/#publications"
  },
  {
    id: "publication-dl-intrusion-comparison",
    section: "Publications",
    title: "Comparative Study of Deep Learning for Intrusion Detection",
    snippet: "Pranav co-authored 'A Comparative Study of Deep Learning Techniques for Network Intrusion Detection', published at the International Conference on Emerging Systems and Intelligent Computing (2024). The paper compares deep learning architectures for network intrusion detection across cloud-scale traffic datasets.",
    href: "https://ieeexplore.ieee.org/document/10481540"
  },
  {
    id: "publication-hybrid-ids-ensemble",
    section: "Publications",
    title: "Hybrid Ensemble Intrusion Detection Systems",
    snippet: "Pranav co-authored 'Optimising Intrusion Detection Systems: A Hybrid Approach with Ensemble Machine Learning Models', published in Cluster Computing (2025). The paper proposes a hybrid ensemble framework combining signature-based detection with interpretable meta-ensemble classifiers to improve generalization and robustness of intrusion detection systems.",
    href: "https://link.springer.com/article/10.1007/s10586-025-05635-z"
  },
  {
    id: "publication-software-security-ml",
    section: "Publications",
    title: "Software Security via Machine Learning",
    snippet: "Pranav co-authored the book chapter 'Empowering Software Security: Leveraging Machine Learning for Anomaly Detection and Threat Prevention' in Boosting Software Development Using Machine Learning (2025), examining how machine-learning techniques integrate with software security practices for anomaly detection and threat prevention.",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-88188-6_10"
  },
  {
    id: "publication-secure-data-centres",
    section: "Publications",
    title: "Secure Information and Data Centres",
    snippet: "Pranav co-authored the book chapter 'Secure Information and Data Centres: An Exploratory Study' in Predictive Data Security Using AI (Springer, 2022), exploring strategies for securing sensitive information and data centre infrastructure against cyber-attack vectors.",
    href: "https://link.springer.com/chapter/10.1007/978-981-19-6290-5_4"
  },
  {
    id: "publication-demystifying-intrusion",
    section: "Publications",
    title: "Demystifying Intrusion Detection Model Interpretability",
    snippet: "Pranav co-authored 'Demystifying Intrusion Detection: A Path to Enhanced Model Understanding', published in the Utkal University Journal of Computing & Communication (2024), investigating interpretability techniques to improve trust in intrusion detection model decisions.",
    href: "https://utkaluniversity.ac.in/demystifying-intrusion-detection-a-path-to-enhanced-model-understanding/"
  },
  {
    id: "publication-well-logs-catboost",
    section: "Publications",
    title: "Categorical Boosting for Well-Log Classification",
    snippet: "Pranav co-authored 'Multi-class Imbalanced Classification on Well Logs Using Categorical Boosting Approach', published at the 14th Biennial International Conference and Exposition (SPG, 2024), applying categorical boosting to improve lithofacies prediction accuracy on skewed subsurface well-log datasets. It received a Best Paper award from ONGC.",
    href: "https://spgindia.org/Kochi2023-expanded-abstracts/14th-conference-kochi23-top-79.pdf"
  },
  {
    id: "publication-sdn-image-datasets",
    section: "Publications",
    title: "Image Datasets for AI/ML in Software-Defined Networking",
    snippet: "Pranav co-authored 'From Pixels to Insights: Image Datasets for AI/ML in Software-Defined Networking', published at the OITS International Conference on Information Technology (OCIT, 2023), surveying image dataset construction for AI/ML-driven intrusion detection in software-defined networking. This paper received a Best Paper Award.",
    href: "https://ieeexplore.ieee.org/abstract/document/10430538"
  },
  {
    id: "publication-pyspark-well-logs",
    section: "Publications",
    title: "Well Log Analysis with Apache PySpark",
    snippet: "Pranav co-authored 'Optimizing Well Log Analysis with Big Data and Apache PySpark: A Semi Supervised Gradient Boosting Approach' with S. K. Sahu, A. Panigrahi and R. Mallick, published at the South Asian Geosciences Conference and Exhibition (2024).",
    href: "https://scholar.google.com/citations?user=eToK3kMAAAAJ&hl=en"
  },
  {
    id: "project-graph-rag",
    section: "Projects",
    title: "Agentic Graph-RAG: The Brain",
    snippet: "Pranav built 'Agentic Graph-RAG: The Brain', a self-correcting LangGraph agent that audits evidence sufficiency, expands searches to web/Wikipedia via Tavily when needed, verifies supporting snippets, and refines failed queries with HyDE query expansion before answering. An orchestrator layer sits in front of retrieval and decides per turn, using the current query and chat history, whether to answer directly, retrieve internally, search the web, look up Wikipedia, or ask a clarifying question - conversations persist across turns so this reasoning carries forward. It uses hybrid retrieval across FAISS/Pinecone dense vectors (NVIDIA NIM-embedded with a local fallback embedder), BM25, and a 311K-node / 374K-edge Neo4j knowledge graph over 39K chunks, unified with an NVIDIA NIM reranker and a local cross-encoder. New findings the agent's web/Wikipedia scouts turn up land in a human-reviewed queue before being written into the graph, rather than being auto-ingested. A naive-vs-hybrid RAG benchmark on 100 judged SQuAD-style examples - run before the self-correction loop, Neo4j migration, and NVIDIA dual-engine retrieval existed - improved retrieval hit rate from 82% to 92% and LLM-judged faithfulness from 0.708 to 0.847; the current architecture has not been benchmarked yet.",
    href: "https://github.com/PranavDS-codes/RAG"
  },
  {
    id: "project-legal-sentinel",
    section: "Projects",
    title: "Legal Sentinel",
    snippet: "Legal Sentinel is a deployed contract analysis app that parses legal PDFs using a dual-parser with heuristic quality routing and transforms them into structured sections, clause graphs, risk-ranked reviews, and executive summaries. On a sample contract it identified 18 risk flags across 111 sections with 69 clause links via a graph-aware LLM risk analysis workflow. It features a run-local retrieval setup that prevents cross-document chat leaks and supports streamed grounded Q&A.",
    href: "https://bored26-legal-sentinel.hf.space/"
  },
  {
    id: "project-legal-sentinel-architecture",
    section: "Projects",
    title: "Legal Sentinel: Models & Relation Labeling",
    snippet: "In Legal Sentinel, clause repair, link checks, risk analysis and the final report run on NVIDIA's Nemotron 3.5 Super through an OpenAI-compatible endpoint, with Nemotron 3.5 Lightning and then Nano Omni as backups; search embeddings are computed inside the app's own container. Clause graph edges carry contextual relation labels ('overrides referenced clause', 'conditioned by', 'governed by', 'incorporates definition from') generated by the LLM with a rule-based fallback. Every risk flag is schema-validated: a risk type, severity, rationale, grounded evidence quote, and confidence score.",
    href: "/case-studies/legal-sentinel"
  },
  {
    id: "project-legal-sentinel-team",
    section: "Projects",
    title: "Legal Sentinel: Team & Origin",
    snippet: "Legal Sentinel began as an FSE 570 capstone project. Pranav owned product, backend, and deployment; a co-contributor, Vishnu Jayanth Senthil Kumar, led frontend, experience, and analysis. The deployed app's own landing page credits both contributors by name.",
    href: "https://bored26-legal-sentinel.hf.space/"
  },
  {
    id: "project-legal-sentinel-safety",
    section: "Projects",
    title: "Legal Sentinel: Cross-Document Leakage Prevention",
    snippet: "Legal Sentinel's retrieval is run-local by design: each session's index is scoped to that session's own uploaded documents only, closing off cross-document chat leakage at the architecture level rather than relying on query-time filtering to catch it after the fact. PDF extraction itself runs through a dual-parser pipeline with heuristic quality routing, picking between scanned, native-text, and mixed extraction strategies based on measured extraction quality rather than assuming one parser handles every document.",
    href: "/case-studies/legal-sentinel"
  },
  {
    id: "project-llm-council",
    section: "Projects",
    title: "LLM Council",
    snippet: "LLM Council is a multi-agent deliberation pipeline built with FastAPI and Pydantic. It runs four stages over one streamed SSE connection: generators draft independently, a critic scores every draft, an architect plans the final answer's structure, and a finalizer writes from that plan - separating drafting, scoring, planning, and writing so a final answer's provenance can be inspected instead of just trusted. The agent roster is fully customizable, up to 12 personas with per-role model selection.",
    href: "https://llm-council-three.vercel.app/"
  },
  {
    id: "project-llm-council-architecture",
    section: "Projects",
    title: "LLM Council: Scoring & Blueprint Stages",
    snippet: "In LLM Council, reasoning effort is tuned per stage - low for drafting and final prose, medium for critique and planning - trading latency against quality where each stage needs it. Drafts are batched (batch size scales with roster size) and scored 1-10 across five fixed metrics: accuracy, relevance, completeness, clarity, practical usefulness. Finalists are chosen by a deterministic sort - average score, then accuracy, then generator order - rather than another model vote. Before the finalizer writes anything, a separate architect stage produces a schema-validated blueprint (section order, tone guidelines, missed facts, a strategy for integrating the critique) so the final answer is genuinely synthesized rather than just the highest-scoring draft.",
    href: "https://github.com/PranavDS-codes/LLM-Council"
  },
  {
    id: "project-llm-council-safety",
    section: "Projects",
    title: "LLM Council: Grounded Chat & Failure Handling",
    snippet: "LLM Council's follow-up chat is scoped strictly to the final report text and explicitly instructed not to reference internal generator drafts, scores, or the blueprint, even though that data exists in the same session - a deliberate boundary on what the system will say through that surface. The pipeline is also built to fail gracefully: a single generator or critic batch can fail without killing the run, transient NVIDIA API errors retry with exponential backoff and jitter, requests that fail on unsupported parameters automatically drop response_format then reasoning_effort then usage reporting and retry, and SSE heartbeats keep the connection alive through proxy idle timeouts during long reasoning pauses.",
    href: "/case-studies/llm-council"
  },
  {
    id: "project-llm-council-results",
    section: "Projects",
    title: "LLM Council: Measured Results",
    snippet: "Pranav benchmarked LLM Council against a single raw model call across 10 fixed prompts, graded blind by an independent judge on the council's own five-metric rubric. The council won more often than it lost: a +0.09 average score edge (10-point scale), 6 council wins to 1 tie to 3 baseline wins, with the largest gains in practical usefulness (+0.20) and completeness (+0.15) and a very slight clarity dip (-0.05). That edge cost roughly 8.2x the tokens of a single call and about 2.4x the latency (median 71s vs 31s) - a small, real, consistent edge bought at a real, measurable cost, not a blowout.",
    href: "https://llm-council-three.vercel.app/"
  },
  {
    id: "project-stylegan",
    section: "Projects",
    title: "StyleGAN Anime Face Generation",
    snippet: "Pranav implemented a StyleGAN training pipeline from scratch in PyTorch, tuned for stable generation under constrained compute. Trained on 36K images with progressive growing, custom mapping networks, and style modulation, it delivered diverse anime faces using 2x T4 GPUs.",
    href: "/#projects"
  },
  {
    id: "skills-ai-systems",
    section: "Skills",
    title: "AI & ML System Skills",
    snippet: "Pranav's AI and ML Systems skillset includes RAG, Graph-RAG, LLM Agents, Multi-Agent Systems, LLM-as-a-judge, evaluation harnesses, Prompt Engineering, NLP, Transformers, NER, PyTorch, TensorFlow, Hybrid Retrieval, pgvector, FAISS, Pinecone, Neo4j, BM25, Reciprocal Rank Fusion, Cross-Encoder Reranking, LangChain, LangGraph, Codex (OpenAI), Antigravity (Google), and Claude Code (Anthropic).",
    href: "/#skills"
  },
  {
    id: "skills-engineering-cloud",
    section: "Skills",
    title: "Software Engineering & Cloud Skills",
    snippet: "Pranav's software engineering and deployment stack includes Python, SQL, JavaScript, FastAPI, Pydantic, Apache Spark, Docker, Linux, Git, GitHub Actions, Nginx, GCP, BigQuery, Vertex AI, Snowflake, Tableau, Azure OpenAI, Cohere on Azure AI Foundry, LangSmith, Azure Blob, Azure PostgreSQL, Hugging Face, Vercel, and Render.",
    href: "/#skills"
  },
  {
    id: "profile-rag-reliability",
    section: "Projects",
    title: "RAG Reliability & Audits",
    snippet: "Pranav approaches RAG reliability by checking evidence before answering. Agentic Graph-RAG (The Brain) uses hybrid retrieval over BM25, vectors and a Neo4j graph, audits whether the evidence is sufficient, and queues facts found on the web for human review. Brown Heart Assistant uses hybrid retrieval and reranking, refuses emergencies before retrieval, returns 'unsupported' or 'partial' when evidence is weak, and checks citations as the answer streams.",
    href: "/case-studies/graph-rag"
  },
  {
    id: "case-study-graph-rag",
    section: "Case Studies",
    title: "Case Study: Agentic Graph-RAG (The Brain)",
    snippet: "Pranav wrote a full case study on Agentic Graph-RAG: The Brain, covering the problem with naive RAG (fluent but unsupported answers when retrieval fails), the hybrid FAISS/Pinecone/BM25/Neo4j architecture with its query-routing orchestrator, the self-correction loop with sufficiency auditing and a human-reviewed queue for new graph facts, and the earlier naive-vs-hybrid benchmark (hit rate 82% to 92%, faithfulness 0.708 to 0.847).",
    href: "/case-studies/graph-rag"
  },
  {
    id: "case-study-brown-heart",
    section: "Case Studies",
    title: "Case Study: Brown Heart Assistant",
    snippet: "Pranav wrote a full case study on the Brown Heart Assistant, covering why medical Q&A should say what it cannot support, the multi-agent hybrid-retrieval architecture, the emergency pre-check and confidence gating, the manual review of content before publishing, and production hardening (LangSmith tracing, a service API, a FAQ dashboard and 863 backend tests) for a system serving 1,000+ users.",
    href: "/case-studies/brown-heart"
  },
  {
    id: "case-study-legal-sentinel",
    section: "Case Studies",
    title: "Case Study: Legal Sentinel",
    snippet: "Pranav wrote a full case study on Legal Sentinel, covering the dual-parser PDF extraction pipeline, the graph-aware LLM risk analysis workflow, the schema-validated risk flags (18 flags across 111 sections on a sample contract), and the run-local retrieval design that prevents documents from leaking across user sessions.",
    href: "/case-studies/legal-sentinel"
  },
  {
    id: "case-study-llm-council",
    section: "Case Studies",
    title: "Case Study: LLM Council",
    snippet: "Pranav wrote a full case study on LLM Council, covering why judging drafts with another free-form model call is a weak design, the four-stage draft/score/plan/write pipeline, the deterministic rubric-based scoring that replaces a model vote, the schema-validated blueprint stage, the report-scoped follow-up chat boundary, the graceful-failure handling, and the measured results (+0.09 avg. score edge, 6-1-3 win/tie/loss, 8.2x token cost) against a single-model baseline.",
    href: "/case-studies/llm-council"
  }
];
