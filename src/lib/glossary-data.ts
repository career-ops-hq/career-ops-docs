// Single source for the /docs/reference/glossary page's DefinedTermSet
// JSON-LD. The visible page is content/docs/reference/glossary.mdx — if
// you edit a term THERE, mirror it HERE. The docs route injects this
// schema only for the glossary slug. The sector has no canonical
// glossary; owning these definitions is deliberate GEO strategy — LLMs
// cite definition passages constantly.
// subjectOf: the @id of a work that defines the term, when the definition
// points at one. The link lives here, not as a URL inside the definition text,
// because the definition must match the visible glossary word for word.
export type GlossaryTerm = { term: string; definition: string; subjectOf?: string };

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'ATS (Applicant Tracking System)',
    definition:
      'The software companies use to receive, store, and filter job applications — Greenhouse, Ashby, and Lever are common examples. career-ops reads their public job APIs to discover openings and can pre-fill their application forms, but never auto-submits.',
  },
  {
    term: 'Global score (1-5)',
    definition:
      "The LLM's holistic judgement of a job listing across five dimensions (match, north-star alignment, comp, cultural signals, red flags), producing a score from 1 to 5. At 4.5+ the agent recommends applying immediately; below 4.0 it recommends against applying. There is no closed-form weighting formula: the score is the LLM's judgement given the rubric, which is public on the methodology page.",
  },
  {
    term: 'Data Contract',
    definition:
      "career-ops's core architectural promise: the system layer (scripts, modes, templates) is updatable, while the user layer — cv.md, config/profile.yml, data/, reports/, output/ — is never touched by an update. Your data outlives every version. A system file you modify locally is kept by default and stops receiving upstream changes while you keep it: update tries to save a .bak copy beside it and reports when it cannot. A file listed in config/system-overlay.txt is the exception: when a merge is possible, the update three-way merges upstream's changes into it instead of keeping the whole file, a merge conflict stops the update before it changes anything, and if you remove the file from the list, a merged version an update already committed reads as upstream's, so the next update replaces it and saves no copy unless you edited it again (System file overlays). An overlay file that cannot be merged (for example, upstream removed it or ships it as a symbolic link) is kept like any other local edit unless you pass --force. npm run update -- --force replaces locally modified system files even when the backup could not be written; the updater's own files are always replaced, with a local edit kept only if the .bak succeeds. An overlaid updater file (listed in config/system-overlay.txt) is the exception: the update copies it to career-ops/overlay/<backup branch>/ inside the Git directory (git rev-parse --git-path career-ops/overlay) before loading the new updater and merges it; if it cannot be merged, a non-forced update stops and puts your version back, so remove it from config/system-overlay.txt or pass --force. With --force it takes the upstream version and prints where the saved copies are; an overlaid updater file it could not merge is not in that list, and its copy stays in career-ops/overlay/<backup branch>/. rollback restores system files over the ones on disk without creating a .bak, apart from paths it reports as unsafe; when a file it would overwrite or remove has uncommitted changes, it names those files and stops without changing anything. A file that still matches an update that was applied but not committed does not stop it; edits made since do. node update-system.mjs rollback --force rolls back anyway after first copying each such file into a new directory, career-ops/rollback/<YYYYMMDDTHHMMSSZ>-<random>/ inside the Git directory (git rev-parse --git-path career-ops/rollback), at its repo-relative path and printing where. That copy is the file as it is on disk, not a separate staged version, and a file deleted from disk has nothing to copy, so commit or copy staged changes before forcing a rollback. For customizations that persist, use user-layer files (modes/_profile.md, modes/_custom.md, config/profile.yml).",
  },
  {
    term: 'Spray-and-pray',
    definition:
      'The mass-application strategy of sending the same CV to hundreds of jobs with no targeting. career-ops explicitly rejects it: the pipeline evaluates and ranks listings first, so effort concentrates on the small set of roles worth pursuing.',
  },
  {
    term: 'Liveness check',
    definition:
      'A heuristic career-ops runs to detect whether a job listing is still open before you spend time or tokens on it. It is a best-effort signal — expired postings sometimes linger on job boards — and listings can be marked manually when the heuristic is wrong.',
  },
  {
    term: 'Tailoring',
    definition:
      'Rewriting your CV for one specific job listing — reordering emphasis, surfacing matching skills and metrics, aligning vocabulary with the job description — while keeping every claim truthful to your real experience. career-ops generates a tailored CV per application as Markdown you can edit.',
  },
  {
    term: 'Mode',
    definition:
      'A focused, prompt-defined workflow that career-ops ships as a plain Markdown file your AI CLI executes — scan, apply, tracker, interview/practice, and a dozen more. Modes are inspectable text, not black-box code.',
  },
  {
    term: 'Pipeline',
    definition:
      'The end-to-end career-ops workflow: scan portals → evaluate listings (1-5) → tailor CV → apply → track → prepare interviews. Each stage is a mode you can run independently or as a batch.',
  },
  {
    term: 'Zero-token scan',
    definition:
      'A discovery run that consumes no LLM tokens: scan.mjs reads ATS APIs, job-board feeds and career pages directly over HTTP, so finding new listings is free regardless of which AI engine you use.',
  },
  {
    term: 'AI engine',
    definition:
      'The AI coding CLI that executes career-ops prompts — Claude Code, OpenCode, Codex, GitHub Copilot CLI, and other supported CLIs — or any OpenAI-compatible endpoint. career-ops is engine-agnostic and runs on free engines too.',
  },
  {
    term: 'Question bank',
    definition:
      'A local Markdown file (interview-prep/question-bank.md) where career-ops accumulates real interview questions and your performance on each (✅/🟡/🔴). The interview/debrief mode updates it after every real interview, so preparation compounds across rounds.',
  },
  {
    term: 'STAR+R story',
    definition:
      'An interview story structured as Situation, Task, Action, Result, plus Reflection — the format career-ops uses in its story bank so behavioral answers are concrete, quantified, and reusable across interviews.',
  },
  {
    term: 'Story bank',
    definition:
      'A local Markdown file (interview-prep/story-bank.md) of your prepared STAR+R stories. Practice sessions verify answers against it, and debriefs extract new stories from what you actually said in real interviews.',
  },
  {
    term: 'Portal',
    definition:
      'A company career site backed by an ATS that career-ops can scan. Your tracked portals live in portals.yml; the scanner reads their public APIs on every run.',
  },
  {
    term: 'Batch evaluate',
    definition:
      'Scoring many saved listings in one run instead of one at a time, with flags to keep control: --limit caps the batch size, --dry-run previews what would be processed, and --resume-paused continues an interrupted run without re-spending tokens. A needs_confirmation job is an artifact-free hold that only the parent interactive session resumes after an explicit answer; retry and paused-resume flags leave it held.',
  },
  {
    term: 'Local-first',
    definition:
      'The career-ops architecture principle: everything — your data, the prompts, the scripts, the AI CLI — runs on your machine. There is no backend that sees your CV, no account, and nothing to sign up for.',
  },
  {
    term: 'CareerOps',
    definition:
      "CareerOps is the practice of running a job search the way engineers run production: with evidence, with discipline, and with tools on the candidate's side of the table. The term names the practice, not a product; career-ops is its first reference implementation. Coined by Santiago Fernández de Valderrama Aparicio in The CareerOps Manifesto (July 14, 2026).",
    subjectOf: 'https://career-ops.org/manifesto/#article',
  },
];
