/**
 * READING LOG DATA
 * Edit this file to update your reading list.
 *
 * status values: "queued" | "reading" | "read" | "reproducing" | "reproduced"
 *   - queued:      on the list, not started
 *   - reading:     currently reading
 *   - read:        finished
 *   - reproducing: working through the code / replicating results
 *   - reproduced:  done, with a repo or write-up linked in my_work
 *
 * Fields:
 *   title      - paper title
 *   authors    - author string
 *   arxiv      - arXiv ID (e.g. "2310.09144"), or null
 *   url        - direct URL if no arXiv, or null
 *   venue      - conference / journal note, or null
 *   thread     - which Exploring thread this belongs to (for grouping)
 *   status     - see above
 *   note       - one line in your voice, once you've read it. null until then.
 *   my_work    - URL to your repo or write-up if you reproduced it. null otherwise.
 */
window.READING_DATA = [

  /* ── Thread 1: Goodhart ───────────────────────────────────────── */
  {
    title:    "Categorizing Variants of Goodhart's Law",
    authors:  "Manheim & Garrabrant",
    arxiv:    null,
    url:      null,
    venue:    null,
    thread:   "goodhart",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Defining and Characterizing Reward Hacking",
    authors:  "Skalse et al.",
    arxiv:    null,
    url:      null,
    venue:    "2022",
    thread:   "goodhart",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Goodhart's Law in Reinforcement Learning",
    authors:  null,
    arxiv:    "2310.09144",
    url:      null,
    venue:    null,
    thread:   "goodhart",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Scaling Laws for Reward Model Overoptimization",
    authors:  "Gao et al.",
    arxiv:    null,
    url:      null,
    venue:    null,
    thread:   "goodhart",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Correlated Proxies: A New Definition and Improved Mitigation for Reward Hacking",
    authors:  "Laidlaw et al.",
    arxiv:    null,
    url:      null,
    venue:    "ICLR 2025",
    thread:   "goodhart",
    status:   "queued",
    note:     null,
    my_work:  null
  },

  /* ── Thread 2: Who an AI really works for ────────────────────── */
  {
    title:    "AIs with Secret Loyalties are a Serious but Addressable Threat",
    authors:  "Davidson et al.",
    arxiv:    null,
    url:      null,
    venue:    null,
    thread:   "loyalties",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Narrow Secret Loyalty Dodges Black-Box Audits",
    authors:  "Lamerton & Roger",
    arxiv:    "2605.06846",
    url:      null,
    venue:    null,
    thread:   "loyalties",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Sleeper Agents",
    authors:  "Hubinger et al.",
    arxiv:    null,
    url:      null,
    venue:    "2024",
    thread:   "loyalties",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Making deals with early schemers",
    authors:  "Redwood Research",
    arxiv:    null,
    url:      null,
    venue:    null,
    thread:   "loyalties",
    status:   "queued",
    note:     null,
    my_work:  null
  },

  /* ── Thread 3: When the test is synthetic ────────────────────── */
  {
    title:    "Synthetic data, real errors: how (not) to publish and use synthetic data",
    authors:  "van Breugel et al.",
    arxiv:    "2305.09235",
    url:      null,
    venue:    null,
    thread:   "synthetic-eval",
    status:   "queued",
    note:     null,
    my_work:  null
  },

  /* ── Also circling ───────────────────────────────────────────── */
  {
    title:    "Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs",
    authors:  "Schlatter, Weinstein-Raun & Ladish",
    arxiv:    "2509.14260",
    url:      null,
    venue:    null,
    thread:   "also-circling",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Test-Time Training Undermines Safety Guardrails",
    authors:  "Antonelli et al.",
    arxiv:    "2605.22984",
    url:      null,
    venue:    null,
    thread:   "also-circling",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "When AI Systems Learn During Deployment, Our Safety Evaluations Break",
    authors:  "Oxford AIGI",
    arxiv:    null,
    url:      null,
    venue:    null,
    thread:   "also-circling",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety",
    authors:  "Korbak et al.",
    arxiv:    "2507.11473",
    url:      null,
    venue:    null,
    thread:   "also-circling",
    status:   "queued",
    note:     null,
    my_work:  null
  },
  {
    title:    "Secret Collusion among AI Agents: Multi-Agent Deception via Steganography",
    authors:  "Motwani et al.",
    arxiv:    null,
    url:      null,
    venue:    "NeurIPS 2024",
    thread:   "also-circling",
    status:   "queued",
    note:     null,
    my_work:  null
  }

];
