export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const projectFaqs: Record<string, FaqItem[]> = {
  devcontext: [
    {
      question: "What is DevContext and what problem does it solve for software engineers?",
      answer: "DevContext is an evidence-grounded code intelligence engine that transforms GitHub repositories into clear architectural explanations, interactive node topologies, and targeted interview questions. It solves code amnesia and recruiter communication gaps by inspecting source code directly rather than relying on abstract high-level summaries.",
      category: "About the Project"
    },
    {
      question: "How is DevContext different from generic AI code assistants like ChatGPT or Copilot?",
      answer: "Generic LLMs frequently hallucinate dependencies, misquote line numbers, and guess architecture from top-level file names. DevContext enforces strict AST grounding using Tree-sitter parsers. Every architectural claim, component relationship, and interview question is verified against concrete import paths and function signatures in your repository. If a claim cannot point to verified lines of code, the system strips it.",
      category: "Benefits & Differentiation"
    },
    {
      question: "What can developers and technical teams accomplish with DevContext?",
      answer: "Developers use DevContext to prepare for system design and technical portfolio interviews, generate accurate architecture diagrams for pull requests, and audit unfamiliar codebases. Engineering managers and recruiters use it to verify whether candidate repositories contain authentic engineering depth or copy-pasted boilerplate templates.",
      category: "Features & Use Cases"
    },
    {
      question: "How does DevContext analyze codebases behind the scenes?",
      answer: "When you submit a GitHub URL, an asynchronous ingestion worker clones the repository and builds an AST Context Map using language-agnostic Tree-sitter grammars. Specialized Lambda workers analyze architecture, concurrency locks, and database query paths in parallel. A reducer agent verifies all citations against the AST map before streaming results to the browser in under 30 seconds.",
      category: "How It Works"
    },
    {
      question: "Which programming languages and repository structures does DevContext support?",
      answer: "DevContext natively parses Go, TypeScript, JavaScript, Python, Rust, and Java. It isolates user-written logic from vendor dependencies (such as node_modules, /dist, and standard framework scaffolding) across mono-repos and multi-tier architectures.",
      category: "How It Works"
    },
    {
      question: "Does DevContext upload or train foundation models on private source code?",
      answer: "No. Repository cloning, AST parsing, and context generation run in isolated stateless environments. For public repositories, analysis occurs with zero data retention. For private enterprise environments, DevContext supports local-first inference using Ollama or private VPC endpoints, ensuring zero external model training.",
      category: "Trust & Security"
    },
    {
      question: "What are the known technical limitations of DevContext?",
      answer: "DevContext analyzes static syntax trees, configuration manifests, and dependency graphs. It does not execute dynamic binaries or conduct live runtime profiling. Repositories exceeding 500,000 lines of code are chunked across top-level modules to remain within token and memory quotas.",
      category: "Trust & Security"
    },
    {
      question: "Is DevContext a commercial SaaS product or an engineering showcase?",
      answer: "DevContext is an engineering showcase created by Rounak Neema to demonstrate AST-grounded repository intelligence, multi-model Bedrock routing, and serverless agent pipelines. It is not a turnkey consumer SaaS with paid monthly subscriptions.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can teams commission custom code analysis engines or technical recruiting tools?",
      answer: "Yes. Rounak Neema consults for organizations needing custom code intelligence pipelines, technical recruiting evaluation tooling, and hallucination-free AST verification engines. You can submit your email below or reach out via rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Who benefits most from using DevContext?",
      answer: "Software engineers preparing for technical interviews, engineering leaders evaluating candidate codebases, and consulting teams conducting rapid architectural due diligence on client repositories.",
      category: "Target Audience"
    }
  ],

  revealr: [
    {
      question: "What is Revealr and what makes it faster than conventional port scanners?",
      answer: "Revealr is a high-speed network reconnaissance and attack surface detection engine written in Go. It utilizes non-blocking raw socket probes and bounded goroutine worker pools to scan networks at over 50,000 ports per minute, completing full 65,535-port scans in approximately 0.8 seconds under optimal LAN conditions.",
      category: "About the Project"
    },
    {
      question: "How does Revealr solve scanner amnesia compared to standard CLI scanners?",
      answer: "Traditional scanners discard historical state after each run, forcing security engineers to manually compare text outputs to spot changes. Revealr persists every scan snapshot in an embedded SQLite database. Subsequent scans automatically compute state diffs, instantly flagging unauthorized port openings, decommissioned services, and altered banners.",
      category: "Benefits & Differentiation"
    },
    {
      question: "What attack surface metrics and anomalies does Revealr detect?",
      answer: "Revealr identifies open TCP and UDP ports, fingerprints service daemon versions, flags unauthenticated administrative panels, detects TLS certificate expiry, and pinpoints unauthorized configuration drift between recurring audit cycles.",
      category: "Features & Use Cases"
    },
    {
      question: "How do raw sockets and the token-bucket rate limiter operate in Revealr?",
      answer: "Revealr bypasses the standard operating system TCP stack by generating raw SYN packets directly in Go. A dual token-bucket rate limiter regulates probe throughput and injects pseudorandom micro-delays between packets, preventing firewalls and intrusion detection systems (IDS) from triggering automated IP blocks.",
      category: "How It Works"
    },
    {
      question: "Can security teams write custom vulnerability plugins for Revealr?",
      answer: "Yes. Revealr features a modular Python plugin bridge over standard IPC. Security teams can write custom vulnerability checks, CVE signature probes, and service banner analyzers that execute against detected open ports without recompiling the core Go binary.",
      category: "How It Works"
    },
    {
      question: "Does Revealr require internet access or phone home to cloud servers?",
      answer: "No. Revealr compiles into a self-contained static binary with zero external dependencies. It operates entirely offline in air-gapped security environments, transmitting zero telemetry or reconnaissance data outside your local perimeter.",
      category: "Trust & Security"
    },
    {
      question: "How does Revealr handle packet drop and false positive detection on congested networks?",
      answer: "Revealr uses an adaptive round-trip time (RTT) estimator with bounded retransmission queues. When packet loss exceeds 2%, the engine dynamically throttles probe concurrency and re-verifies ambiguous port states with secondary TCP handshakes.",
      category: "Trust & Security"
    },
    {
      question: "Is Revealr a commercial network scanner or an engineering showcase?",
      answer: "Revealr is an engineering showcase designed by Rounak Neema to demonstrate high-concurrency Go networking, kernel-level socket manipulation, and stateful drift detection. It is not a commercial SaaS scanner sold via monthly subscription tiers.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we hire Rounak Neema to build custom network security tooling or attack surface engines?",
      answer: "Yes. Rounak Neema designs bespoke network reconnaissance tools, air-gapped security audit engines, and high-concurrency Go systems for enterprise clients. Submit your email below or contact rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Which organizations and security roles should use Revealr?",
      answer: "DevSecOps teams monitoring cloud infrastructure drift, red teamers conducting authorized attack surface assessments, and security compliance auditors working in air-gapped data centers.",
      category: "Target Audience"
    }
  ],

  metromind: [
    {
      question: "What is MetroMind and how does it process municipal and enterprise documents?",
      answer: "MetroMind is an enterprise document intelligence and semantic search platform. It ingests complex municipal documents, scanned transit agreements, architectural PDFs, and engineering diagrams, parsing raw images into structured text, tabular data, and vector embeddings for instant semantic lookup.",
      category: "About the Project"
    },
    {
      question: "How is MetroMind different from standard desktop PDF search tools?",
      answer: "Standard search tools rely on basic keyword matching that fails on scanned physical paperwork, skewed images, or multi-column layouts. MetroMind combines Tesseract OCR, layout bounding-box segmentation, and dense vector embeddings, allowing users to find concepts and clauses even when search queries use different vocabulary from the source text.",
      category: "Benefits & Differentiation"
    },
    {
      question: "What document formats and data structures can MetroMind extract?",
      answer: "MetroMind processes multi-page PDFs, high-resolution TIFF scans, JPEG/PNG images, Word documents (.docx), and Excel spreadsheets (.xlsx). It reconstructs nested tables, extracts key-value form pairs, and maps bounding box coordinates to each text chunk.",
      category: "Features & Use Cases"
    },
    {
      question: "How does the asynchronous RabbitMQ OCR ingestion pipeline prevent bottlenecks?",
      answer: "Incoming files are assigned a unique cryptographic document ID and published to a RabbitMQ message bus. A distributed fleet of Python workers pulls jobs asynchronously to perform layout analysis, OCR extraction, chunking, and embedding. This architecture insulates the Go API gateway from memory spikes during massive batch uploads.",
      category: "How It Works"
    },
    {
      question: "What vector databases does MetroMind integrate with for semantic retrieval?",
      answer: "MetroMind natively connects to Milvus, ChromaDB, and pgvector. High-dimensional vector indices support sub-80ms semantic similarity queries across millions of indexed document chunks with role-based pre-filtering.",
      category: "How It Works"
    },
    {
      question: "How does MetroMind prevent hallucinations in compliance and legal search?",
      answer: "MetroMind enforces strict citation guardrails. Every answer generated by the platform must include verifiable source document IDs, exact page numbers, and bounding-box coordinate highlights. If an answer cannot be grounded in source text, the engine rejects the response with an audit flag.",
      category: "Trust & Security"
    },
    {
      question: "Can MetroMind be deployed in air-gapped or on-premises municipal environments?",
      answer: "Yes. MetroMind is architected as containerized microservices (Docker and Kubernetes Helm charts) that run completely offline without external cloud dependencies, satisfying municipal data sovereignty and air-gapped compliance mandates.",
      category: "Trust & Security"
    },
    {
      question: "Is MetroMind a commercial SaaS product or an engineering showcase?",
      answer: "MetroMind is an engineering showcase created by Rounak Neema to demonstrate high-volume OCR ingestion pipelines, distributed message queuing, and citation-grounded vector search. It is not a retail commercial product.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we commission Rounak Neema to build custom document intelligence or enterprise search platforms?",
      answer: "Yes. Rounak Neema consults for organizations needing custom OCR pipelines, grounded RAG search engines, and enterprise document workflows. Submit your email below or reach out directly at rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Which industries and teams benefit most from MetroMind?",
      answer: "Municipal transit authorities, legal compliance departments, insurance underwriters, and enterprise organizations managing decades of scanned physical paperwork.",
      category: "Target Audience"
    }
  ],

  sortmail: [
    {
      question: "What is SortMail and how does it resolve email overload?",
      answer: "SortMail is an email intelligence engine that converts overflowing inboxes into prioritized, actionable briefings. It runs background synchronization, strips conversational noise and signature clutter, extracts verified commitments and deadlines, indexes attached documents, and prepares contextual draft replies.",
      category: "About the Project"
    },
    {
      question: "How does SortMail load inboxes in under 50 milliseconds compared to traditional webmail clients?",
      answer: "Traditional webmail clients make synchronous, blocking HTTP calls to mail servers when you open an inbox. SortMail employs a Database-First architecture. Metadata, pre-computed urgency rankings, and summaries are cached locally in PostgreSQL. A lightweight daemon uses Gmail historyId delta cursors to fetch only new events in the background.",
      category: "Benefits & Differentiation"
    },
    {
      question: "How does SortMail extract actionable deadlines and tasks from email threads?",
      answer: "SortMail uses structured JSON extraction prompts with Gemini 2.0 Flash to detect explicit and implicit commitments ('send draft by 3 PM Thursday', 'review attached contract'). It normalizes relative dates into validated ISO-8601 UTC timestamps and prioritizes tasks by business urgency.",
      category: "Features & Use Cases"
    },
    {
      question: "Why does SortMail use a single-pass prompt architecture instead of multi-agent recursive loops?",
      answer: "Multi-agent recursive loops introduce unpredictably high latency (often 8 to 20 seconds) and compounding token billing costs. SortMail processes entire thread contexts in a single structured prompt, achieving sub-850ms response times for approximately ₹0.25 per email while extracting summary, deadlines, sentiment, and threat scores together.",
      category: "How It Works"
    },
    {
      question: "How does SortMail search through attached PDFs, spreadsheets, and contracts?",
      answer: "Inbound attachments are parsed in the background into 500-token chunks with 50-token overlap, embedded, and stored in ChromaDB. Users can ask natural language questions about contract clauses or invoice amounts directly from the inbox view without downloading files.",
      category: "How It Works"
    },
    {
      question: "How does the Attachment Guard protect users from deceptive malware payloads?",
      answer: "Before any attachment icon or preview is rendered, SortMail inspects the binary magic bytes (%PDF-, PK, MZ) and validates them against declared MIME headers. Executable binaries disguised with fraudulent extensions (like invoice.pdf.exe) are quarantined immediately.",
      category: "Trust & Security"
    },
    {
      question: "Does SortMail store, monetize, or train models on private email conversations?",
      answer: "No. SortMail stores data strictly in your isolated local or self-hosted database instance. Your email content is never sold, shared with third parties, or used to train public foundation models. All drafts require explicit human review before sending.",
      category: "Trust & Security"
    },
    {
      question: "Is SortMail a commercial SaaS product or an engineering showcase?",
      answer: "SortMail is an engineering showcase designed by Rounak Neema to demonstrate high-throughput database-first mail synchronization, single-pass LLM extraction, and secure document ingestion. It is not a retail commercial subscription product.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we commission Rounak Neema to build custom email automation or LLM workflow engines?",
      answer: "Yes. Rounak Neema builds bespoke email intelligence pipelines, FastAPI LLM backends, and automated workflow integrations for consulting clients. Submit your email below or reach out via rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Who benefits most from SortMail?",
      answer: "Founders, engineering leaders, and operations executives who manage 200+ emails daily and require high-speed prioritization without sacrificing privacy.",
      category: "Target Audience"
    }
  ],

  pipelineforge: [
    {
      question: "What is PipelineForge and what DevOps challenges does it solve?",
      answer: "PipelineForge is an automated GitOps DevSecOps pipeline that eliminates container bloat, automates security vulnerability gates, and enables zero-downtime rolling updates to Kubernetes clusters using GitHub Actions, Distroless Docker images, Trivy, and Helm 3.",
      category: "About the Project"
    },
    {
      question: "How does PipelineForge reduce container image sizes from 1.1GB to 8.4MB?",
      answer: "PipelineForge employs a multi-stage Docker build. A heavy golang:1.21-alpine container compiles a statically linked Go binary with stripped debug symbols (-ldflags='-w -s'). The compiled binary is copied into gcr.io/distroless/static-debian11, leaving behind compilers, package managers, and shells for a 99.3% reduction in image size.",
      category: "Benefits & Differentiation"
    },
    {
      question: "What is a Distroless container image and why does it drastically improve security?",
      answer: "Distroless images contain only the compiled application binary and minimal runtime data (like CA certificates and timezone definitions). They contain no package managers (apt, apk), no shells (/bin/sh, /bin/bash), and run under non-root UID 65532, preventing attackers from launching reverse shells or downloading malware even if an application vulnerability exists.",
      category: "Features & Use Cases"
    },
    {
      question: "How does the automated Trivy security gate prevent vulnerable images from deploying?",
      answer: "Immediately following container packaging, Trivy scans image layers for OS and dependency CVEs. If any High or Critical vulnerabilities are detected, the workflow exits with status code 1, automatically halting the deployment pipeline and exporting a SARIF report directly to GitHub Security.",
      category: "How It Works"
    },
    {
      question: "How does PipelineForge achieve zero-downtime rolling updates on Kubernetes?",
      answer: "Deployments use Helm templates configured with maxSurge: 25% and maxUnavailable: 0. Dual liveness (/healthz) and readiness (/ready) probes verify new pods are fully functional before Kubernetes terminates older replicas or shifts live customer traffic.",
      category: "How It Works"
    },
    {
      question: "What load testing was conducted with k6 and what were the performance metrics?",
      answer: "Automated k6 load tests simulated 500 concurrent virtual users against the cluster ingress. The pipeline enforced assertions requiring P95 latency under 5 milliseconds and an error rate under 0.01%. Under load, Kubernetes HorizontalPodAutoscalers dynamically scaled replicas from 2 to 8.",
      category: "Trust & Security"
    },
    {
      question: "How does GitOps automate deployments using Helm and GitHub Actions?",
      answer: "Every infrastructure modification follows Git-driven automation. Pushes to main trigger semantic version tagging, container publishing to GitHub Container Registry (ghcr.io), and Helm release packaging with environment-specific values files (values-staging.yaml, values-prod.yaml).",
      category: "Trust & Security"
    },
    {
      question: "Is PipelineForge a commercial software product or an engineering showcase?",
      answer: "PipelineForge is an engineering showcase designed by Rounak Neema to demonstrate production-grade DevSecOps automation, container attack surface reduction, and high-concurrency resilience. It is not a retail commercial product for sale.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we hire Rounak Neema to build custom DevSecOps pipelines or container minimization?",
      answer: "Yes. Rounak Neema consults for organizations needing to harden container security, implement automated CVE gates, and streamline Kubernetes GitOps delivery. Contact via the email intake below or email rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Who benefits most from PipelineForge?",
      answer: "Cloud platform engineers, SREs, and security teams looking to shrink container attack surfaces, enforce automated vulnerability gates, and automate Kubernetes releases.",
      category: "Target Audience"
    }
  ],

  osa: [
    {
      question: "What is OSA and how does it audit security logs in air-gapped environments?",
      answer: "OSA (Offline Security Auditor) is a zero-dependency security tool that inspects system logs, container events, and authentication traces entirely offline. It identifies credential leaks, anomalous access patterns, and compliance violations without sending a single byte to cloud servers.",
      category: "About the Project"
    },
    {
      question: "How does OSA detect behavioral anomalies without an active network connection or cloud SIEM?",
      answer: "OSA calculates statistical Z-scores and utilizes Markov sequence modeling locally across rolling time windows. It establishes a dynamic behavioral baseline from historic log records and flags statistically improbable authentication bursts or privilege escalations in under 200 milliseconds.",
      category: "Benefits & Differentiation"
    },
    {
      question: "What log formats and data sources does OSA ingest?",
      answer: "OSA natively ingests Linux auth.log, syslog, Nginx/Apache access logs, Docker container logs, Kubernetes audit streams, and Windows Event Logs with zero third-party agent dependencies.",
      category: "Features & Use Cases"
    },
    {
      question: "How does OSA identify hardcoded secrets and credentials in log streams?",
      answer: "OSA scans log streams using high-entropy regex patterns and Shannon entropy scoring to flag leaked API keys, JWT tokens, private SSH keys, and database passwords before log archives are stored or transmitted.",
      category: "How It Works"
    },
    {
      question: "What algorithms does OSA use to baseline normal user activity?",
      answer: "OSA builds first-order Markov transition matrices across system call sequences and login event graphs. When a process transitions from a standard web daemon into a privilege escalation shell, the transition probability drops below threshold, triggering an immediate anomaly alert.",
      category: "How It Works"
    },
    {
      question: "Does OSA require internet access, telemetry keys, or external licenses?",
      answer: "No. OSA is completely air-gapped by design. It requires zero network connectivity, no cloud API tokens, and makes zero outbound HTTP requests, ensuring complete confidentiality for classified or sensitive audit data.",
      category: "Trust & Security"
    },
    {
      question: "What are the system requirements and memory footprint of OSA?",
      answer: "OSA is compiled into a lightweight, self-contained binary that executes with under 45MB of RAM and processes over 100,000 log lines per second on standard commodity hardware.",
      category: "Trust & Security"
    },
    {
      question: "Is OSA a commercial software product or an engineering showcase?",
      answer: "OSA is an engineering showcase project created by Rounak Neema to demonstrate local-first statistical anomaly detection and high-speed forensic log analysis. It is not a retail commercial software product.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we hire Rounak Neema for custom security auditing or forensic tooling?",
      answer: "Yes. Rounak Neema builds bespoke security audit tools, air-gapped forensic analyzers, and compliance automation software. Inquire via the email intake below or email rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Who benefits most from using OSA?",
      answer: "Defense contractors, banking infrastructure auditors, compliance officers, and security teams managing isolated, air-gapped server environments.",
      category: "Target Audience"
    },
    {
      question: "How does OSA deploy inside Kubernetes without modifying application code?",
      answer: "OSA uses a Mutating Admission Webhook that watches namespaces labeled with logshield.io/enabled=true. When a Pod is created, the controller injects the LogShield sidecar and shared log volumes automatically, sanitizing application logs before Fluent Bit or Loki ships them.",
      category: "Features & Use Cases"
    },
    {
      question: "What is the Secret Confidence Score (SCS) and how does it avoid false positives?",
      answer: "SCS combines an O(N) Aho-Corasick pre-filter, contextual proximity analysis (weighing terms like password= against safe identifiers like trace_id=), 600+ regex patterns, and Shannon entropy scoring into a 0-100 confidence score. Only tokens scoring 80 or above are redacted.",
      category: "How It Works"
    },
    {
      question: "How does SecretLineage track leaked credentials without exposing plaintext?",
      answer: "When OSA redacts a secret, it computes a keyed HMAC fingerprint and stores the encrypted original in a local SQLite vault (SecureReveal). Every occurrence of that secret across services receives the same fingerprint so teams can map blast radius without viewing plaintext.",
      category: "Trust & Security"
    }
  ],

  axiomos: [
    {
      question: "What is AXIOM OS and what does a local-first personal AI operating system do?",
      answer: "AXIOM OS is an offline personal AI operating system designed to monitor desktop activity, evaluate goal alignment, and enforce focus policies entirely on the local machine without cloud telemetry.",
      category: "About the Project"
    },
    {
      question: "How is AXIOM OS different from cloud-based productivity assistants and trackers?",
      answer: "Cloud productivity tools upload window titles, activity logs, and keystroke metadata to external servers, creating privacy risks. AXIOM OS runs 100% locally. The background Specter daemon and Ollama inference models execute on your local CPU and GPU, ensuring that personal activity never leaves your hardware.",
      category: "Benefits & Differentiation"
    },
    {
      question: "How does AXIOM OS track focus and evaluate goal alignment?",
      answer: "A lightweight background daemon (Specter) measures active application windows, terminal commands, and document focus locally. It compares active windows against declared user goals using an in-memory policy engine, alerting you when activity drifts into distraction loops.",
      category: "Features & Use Cases"
    },
    {
      question: "How does the local Ollama inference engine operate on standard hardware?",
      answer: "All natural language classification and task alignment reasoning execute via local Ollama models in quantized 4-bit mode. The daemon consumes under 25MB of RAM and less than 1% CPU, allowing smooth background operation on standard laptops with 8GB or more of RAM.",
      category: "How It Works"
    },
    {
      question: "What is the Specter daemon and how does it interface with OS window managers?",
      answer: "Specter is a native Go background service that queries the operating system window manager using low-overhead platform APIs. It aggregates focus sessions into an embedded SQLite database, generating daily alignment scores and intervention triggers.",
      category: "How It Works"
    },
    {
      question: "Does AXIOM OS collect telemetry, audio, or send network packets?",
      answer: "Zero network packets are transmitted. AXIOM OS is built with a strict Zero-Cloud Invariant. Audio, text, window metadata, and inference results are stored exclusively in your local database with optional encryption at rest.",
      category: "Trust & Security"
    },
    {
      question: "What are the technical limitations of running AXIOM OS locally?",
      answer: "Because inference runs locally, response times depend on available hardware. On Apple Silicon or machines with dedicated GPUs, policy checks execute in under 400 milliseconds; on older dual-core CPUs, quantized evaluation may take up to 1.2 seconds.",
      category: "Trust & Security"
    },
    {
      question: "Is AXIOM OS a commercial software product or an engineering showcase?",
      answer: "AXIOM OS is an engineering showcase project created by Rounak Neema demonstrating local-first operating system agents and private ambient intelligence. It is not a turnkey consumer SaaS with paid subscriptions.",
      category: "Access & Showcase Status"
    },
    {
      question: "Can we hire Rounak Neema to build custom local-first AI applications or OS daemons?",
      answer: "Yes. Rounak Neema builds native background daemons, local-first inference workflows, and privacy-focused software systems. Submit your email below or contact directly at rounakneema414@gmail.com.",
      category: "Access & Showcase Status"
    },
    {
      question: "Who benefits most from AXIOM OS?",
      answer: "Deep-work professionals, software engineers, writers, and privacy-conscious users who want automated daily focus tracking without transmitting personal activity to cloud servers.",
      category: "Target Audience"
    }
  ],

  dizzy: [
    {
      question: "What is Dizzy?",
      answer: "Dizzy is a standalone AI design editor in development by Rounak Neema. Work directly on its canvas or ask for focused changes by voice or text, then review the proposed edits before accepting them.",
      category: "About Dizzy"
    },
    {
      question: "Do I have to use a microphone, or can I type my edits?",
      answer: "You can type the instruction instead of speaking it. Use the same kind of prompt either way: name the layer, describe what should change, and say what to keep. Typing does not require a microphone. Dizzy is still in development.",
      category: "Voice, text and edits"
    },
    {
      question: "Can I use Dizzy today?",
      answer: "Not yet. Dizzy is not publicly available as a self-serve product. The website shows concept examples, and the waitlist is open for early-access updates. No release date has been announced.",
      category: "Early access"
    },
    {
      question: "Is the Dizzy waitlist free?",
      answer: "Yes. Anyone can join the free waitlist without a payment card or invite code. Joining does not commit you to a paid plan. Product pricing has not been announced.",
      category: "Early access"
    },
    {
      question: "What does voice editing in Dizzy mean?",
      answer: "It means describing a revision out loud and reviewing a proposed change on the Dizzy canvas. For example, say “shorten this headline, keep the font and layout,” then review the wording before applying it.",
      category: "Voice, text and edits"
    },
    {
      question: "How is Dizzy different from an AI UI generator?",
      answer: "Dizzy is being built as a workspace for creating and editing designs. The goal is to make a requested revision without replacing unrelated work, and leave the result editable.",
      category: "About Dizzy"
    },
    {
      question: "Can I design from scratch in Dizzy?",
      answer: "That is the plan. Dizzy is being built around its own canvas, with editable layers, frames, and text. The complete feature list and release date have not been announced.",
      category: "Voice, text and edits"
    },
    {
      question: "How should I write or say a Dizzy prompt?",
      answer: "Name the target, say what to change, and mention anything that must stay. For example: “On the desktop checkout, change the button label to Review order. Keep the existing button style.”",
      category: "Voice, text and edits"
    },
    {
      question: "Can I review a proposed edit before applying it?",
      answer: "That is the planned workflow. You should be able to see the intended change and decide whether to apply it. The site examples are not a live demonstration.",
      category: "Voice, text and edits"
    },
    {
      question: "What if an instruction could refer to two layers?",
      answer: "The intended behavior is to ask you to pick the target rather than guess. For example, if desktop and mobile frames both contain a pricing header, a request about “the header” should not edit both.",
      category: "Voice, text and edits"
    },
    {
      question: "Will Dizzy understand follow-up requests like “make it shorter”?",
      answer: "We are testing whether the current selection and recent edit can resolve a follow-up. Context across sessions has not been confirmed.",
      category: "Voice, text and edits"
    },
    {
      question: "What kinds of revisions is Dizzy starting with?",
      answer: "The first examples focus on single, reviewable edits to existing dashboard UI, such as changing headline text or targeting an existing component. Batch editing and a complete list of supported actions have not been announced.",
      category: "Voice, text and edits"
    },
    {
      question: "Will the output be editable in Figma?",
      answer: "Editable export to Figma is an optional handoff goal. We still need to verify that imported text and objects stay independently editable in real Figma files. Supported export formats have not been announced.",
      category: "Voice, text and edits"
    },
    {
      question: "What happens if longer text changes the layout?",
      answer: "Text can wrap or move adjacent elements even when spacing settings stay the same. The goal is to surface that impact in review rather than silently resize unrelated layers. Responsive behavior still needs testing.",
      category: "Design systems"
    },
    {
      question: "Can Dizzy use our typography and named text styles?",
      answer: "Reusing existing text styles is part of the design. The goal is to change the words while keeping the selected type style, and to flag unsupported formatting rather than silently swap fonts. Mixed styles and library compatibility are not yet confirmed.",
      category: "Design systems"
    },
    {
      question: "Can Dizzy reuse design tokens instead of hard-coded colours?",
      answer: "Reusing tokens in a Dizzy document is a design goal. Keeping a token link is different from copying a matching colour value. Compatibility with imported or exported Figma variables has not been confirmed.",
      category: "Design systems"
    },
    {
      question: "Will a button stay attached to our shared component?",
      answer: "That is a design goal. For a label change, the preferred approach is to update the existing instance or its exposed property, not draw a lookalike. Supported component and variant operations are not yet confirmed.",
      category: "Design systems"
    },
    {
      question: "Can I give Dizzy brand guidelines or design inspiration?",
      answer: "We are exploring how to use the current file together with approved references for tone, colour and typography. An inspiration image should inform the decision, not override the team's existing styles and components. Supported reference formats have not been announced.",
      category: "Design systems"
    },
    {
      question: "How is Dizzy different from Figma Make?",
      answer: "Figma Make focuses on generating functional prototypes and apps. Dizzy is being built as an independent design editor where manual edits and reviewable AI changes share a document. This is a difference in product direction, not a benchmark.",
      category: "About Dizzy"
    },
    {
      question: "Is Dizzy the same as Figma’s MCP server?",
      answer: "No. Dizzy is an independent editor being built around its own canvas. A production integration with Figma’s MCP server has not been announced.",
      category: "Integration"
    },
    {
      question: "Will I need Figma or a plugin to use Dizzy?",
      answer: "The planned Dizzy editor does not depend on Figma Desktop, a Figma account, or a Figma plugin for its core workflow. Figma is an optional export destination under evaluation.",
      category: "Integration"
    },
    {
      question: "Will Dizzy work in the browser or on mobile?",
      answer: "The editor is in development. Supported browsers, devices, and mobile editing capabilities have not been announced.",
      category: "Integration"
    },
    {
      question: "Does Dizzy publish a website or generate production code?",
      answer: "Dizzy is being built for interface design and editing. Exporting an editable design does not publish a website or create a deployable app.",
      category: "About Dizzy"
    },
    {
      question: "Who is Dizzy for?",
      answer: "It is intended for product designers, design-system teams, and builders who create and refine interfaces and want to keep the parts that already work.",
      category: "About Dizzy"
    },
    {
      question: "Can a team join the waitlist?",
      answer: "Anyone on a team can join the free waitlist and optionally describe their use case. A shared team plan, seat model and admin controls have not been announced.",
      category: "Early access"
    },
    {
      question: "What does the waitlist collect?",
      answer: "It asks for your email address, consent to receive early-access and launch updates, and an optional use case. FormSubmit processes the signup. You do not need to share a Figma file or enable your microphone to join.",
      category: "Privacy"
    },
    {
      question: "Does Dizzy send design files or voice recordings to an AI provider?",
      answer: "Joining the waitlist does not send a design file or voice recording. Processing, retention, and provider policies for the eventual editing product have not been finalized. The current site does not claim offline processing or zero retention.",
      category: "Privacy"
    },
    {
      question: "How can I remove my email from the waitlist?",
      answer: "Use the contact link beneath the signup form to ask for removal. You do not need to send a design file or give access to your Figma account.",
      category: "Privacy"
    },
    {
      question: "What is on the Dizzy roadmap?",
      answer: "The goal is a professional editor with canvas tools, typography, responsive layout, components, design tokens, and prototyping. Collaboration, version history, and developer handoff are longer-term goals. This is product direction, not a list of shipped features.",
      category: "About Dizzy"
    }
  ]
};
