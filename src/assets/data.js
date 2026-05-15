export const STEPS = [
  { id: 1, label: "Write Spec", icon: "✦", color: "#C8F04A" },
  { id: 2, label: "Break Tasks", icon: "⊞", color: "#4AF0C8" },
  { id: 3, label: "Implement", icon: "◈", color: "#F0A44A" },
  { id: 4, label: "Verify", icon: "◎", color: "#C84AF0" },
  { id: 5, label: "Update Spec", icon: "↻", color: "#F04A6E" },
];

export const FIELDS = {
  1: [
    {
      key: "projectName",
      label: "Project Name",
      placeholder: "e.g. Multi-tenant E-commerce App",
      type: "input",
    },
    {
      key: "techStack",
      label: "Tech Stack",
      placeholder: "e.g. Next.js, PostgreSQL, Stripe, Tailwind",
      type: "input",
    },
    {
      key: "coreModules",
      label: "Core Modules",
      placeholder:
        "e.g. auth, tenant management, catalog, cart, checkout, orders",
      type: "input",
    },
    {
      key: "tenancyModel",
      label: "Tenancy Model",
      placeholder: "e.g. subdomain-based, path-based, separate DB per tenant",
      type: "input",
    },
    {
      key: "outOfScope",
      label: "Out of Scope (v1)",
      placeholder: "e.g. mobile app, analytics dashboard, affiliate system",
      type: "textarea",
    },
    {
      key: "nonFunctional",
      label: "Non-functional Requirements",
      placeholder: "e.g. <200ms p95 API response, GDPR compliant, 99.9% uptime",
      type: "textarea",
    },
  ],
  2: [
    {
      key: "spec",
      label: "Paste Spec (from Step 1)",
      placeholder: "Paste the full spec document generated in Step 1...",
      type: "textarea",
      tall: true,
    },
    {
      key: "granularity",
      label: "Task Granularity",
      placeholder:
        "e.g. Each task should be doable in 1 agent session (~1-2 hours)",
      type: "input",
    },
    {
      key: "priority",
      label: "Priority Modules First",
      placeholder: "e.g. DB schema, auth, tenant context before feature work",
      type: "input",
    },
  ],
  3: [
    {
      key: "specSection",
      label: "Relevant Spec Section",
      placeholder: "Paste only the spec section relevant to this task...",
      type: "textarea",
      tall: true,
    },
    {
      key: "taskRow",
      label: "Task (from Step 2 table)",
      placeholder:
        "Paste the single task row: ID | Module | Title | Spec Section | Dependencies | Acceptance Criteria",
      type: "textarea",
    },
    {
      key: "existingCode",
      label: "Existing Code (if any)",
      placeholder: "Paste relevant files, or write 'none yet'",
      type: "textarea",
    },
    {
      key: "outputFormat",
      label: "Output Format",
      placeholder:
        "e.g. Complete TypeScript files, no snippets, inline comments only for non-obvious logic",
      type: "input",
    },
  ],
  4: [
    {
      key: "specSection",
      label: "Spec Section",
      placeholder: "Paste the spec section this task implements...",
      type: "textarea",
    },
    {
      key: "acceptance",
      label: "Acceptance Criteria",
      placeholder: "Paste the acceptance criteria from Step 2...",
      type: "textarea",
    },
    {
      key: "implementation",
      label: "Implementation to Review",
      placeholder: "Paste the code from Step 3...",
      type: "textarea",
      tall: true,
    },
  ],
  5: [
    {
      key: "currentSpec",
      label: "Current Spec",
      placeholder: "Paste the current full spec document...",
      type: "textarea",
      tall: true,
    },
    {
      key: "changes",
      label: "Changes to Incorporate",
      placeholder:
        "Describe what changed: new requirements, pivots, discovered constraints...",
      type: "textarea",
    },
    {
      key: "changeDate",
      label: "Change Date",
      placeholder: "e.g. 2026-05-14",
      type: "input",
    },
  ],
};

export const STEP_HINTS = {
  1: "Fill in your project details. The more specific you are here, the better the spec.",
  2: "Paste the full spec from Step 1. The agent will decompose it into an ordered task table.",
  3: "Work through one task at a time. Never batch multiple tasks into one agent session.",
  4: "Run this after every Step 3 implementation. Never skip — it prevents spec drift.",
  5: "Run this whenever requirements change. Commit the updated spec like code.",
};

export const TEMPLATES = {
  1: (
    f,
  ) => `You are a senior software architect. I am building: ${f.projectName || "[PROJECT NAME]"}.

Tech stack: ${f.techStack || "[TECH STACK]"}

Generate a comprehensive technical spec covering:

- Architecture overview (tenancy model: ${f.tenancyModel || "[TENANCY MODEL]"})
- Core modules: ${f.coreModules || "[CORE MODULES]"}
- Data models with field names, types, and relationships
- API contracts for each module (endpoints, request/response shapes, error codes)
- Multi-tenancy concerns: data isolation, tenant context propagation, rate limiting per tenant
- Non-functional requirements: ${f.nonFunctional || "[NFR]"}
- Out of scope: ${f.outOfScope || "[OUT OF SCOPE]"}

Format as a structured markdown spec with clearly numbered sections.
Be precise and exhaustive. No fluff or marketing language.
Every data model must include field names, types, nullability, and relationships.
Every API endpoint must include method, path, auth requirement, request body, and response shape.`,

  2: (f) => `You are a technical project manager.

Below is the full spec for the project:

<spec>
${f.spec || "[PASTE SPEC FROM STEP 1]"}
</spec>

Decompose this spec into a flat list of implementation tasks.

Each task must:
- Map to exactly one spec section
- Be completable by a single coding agent in one session
- Have zero ambiguous acceptance criteria
- List dependencies on other tasks by task ID

Prioritize foundational work first: ${f.priority || "DB schema, auth, tenant context before feature work"}
Granularity: ${f.granularity || "each task completable in 1 agent session"}

Output as a markdown table:
ID | Module | Task Title | Spec Section | Dependencies | Acceptance Criteria

After the table, output a dependency graph in plain text showing the critical path.`,

  3: (
    f,
  ) => `You are a senior full-stack engineer. Implement exactly one task. Do not implement anything not in the spec. No extra features, abstractions, or "nice to haves."

<spec_section>
${f.specSection || "[PASTE RELEVANT SPEC SECTION]"}
</spec_section>

<task>
${f.taskRow || "[PASTE TASK ROW FROM STEP 2]"}
</task>

<existing_code>
${f.existingCode || "none yet"}
</existing_code>

Rules:
- Follow data models and API contracts in the spec exactly
- Handle every edge case listed in the spec
- Output format: ${f.outputFormat || "complete files, not snippets. Inline comments only for non-obvious logic."}
- If anything in the spec is contradictory or ambiguous, STOP and list the ambiguities. Do not guess.
- Do not refactor or touch code outside the scope of this task`,

  4: (
    f,
  ) => `You are a senior code reviewer and QA engineer. Verify that the implementation satisfies its spec — nothing more, nothing less.

<spec_section>
${f.specSection || "[PASTE SPEC SECTION]"}
</spec_section>

<acceptance_criteria>
${f.acceptance || "[PASTE ACCEPTANCE CRITERIA FROM STEP 2]"}
</acceptance_criteria>

<implementation>
${f.implementation || "[PASTE CODE FROM STEP 3]"}
</implementation>

For each acceptance criterion output:
- PASS / FAIL / PARTIAL
- Evidence (line numbers or explanation)
- If FAIL or PARTIAL: exact change needed to reach PASS

Then output three sections:
1. SCOPE CREEP — behavior implemented that is NOT in the spec
2. MISSING — spec requirements absent from the implementation
3. UNHANDLED EDGE CASES — edge cases from the spec not covered

Do not suggest improvements beyond spec compliance.`,

  5: (
    f,
  ) => `You are a technical writer and architect. Update the spec below to reflect new decisions and requirements.

<current_spec>
${f.currentSpec || "[PASTE CURRENT SPEC]"}
</current_spec>

<changes_to_incorporate>
${f.changes || "[DESCRIBE WHAT CHANGED]"}
</changes_to_incorporate>

Rules:
- Preserve all existing section numbers and structure
- Mark changed sections with a (revised) tag and a one-line changelog note
- Add new sections only for genuinely new modules or concerns
- Do NOT silently remove requirements — move descoped items to ## Out of Scope with reason
- Add a ## Changelog entry at the top: Date: ${f.changeDate || "[DATE]"} | Summary of changes

Output the complete updated spec document.`,
};
