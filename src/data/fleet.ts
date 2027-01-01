export type Phase = {
  name: string;
  doing: string;
  how: string;
};

export type Bot = {
  id: string;
  /** Exact name on the Grok schedule. */
  name: string;
  role: string;
  aim: string;
  /** Stagger so the six arms are not on the same step. */
  offset: number;
  cadenceKind: "window" | "daily" | "hourly";
  /** Minutes from midnight, America/New_York. */
  start: number;
  /** Exclusive end. Omitted for an hourly schedule with no stop time. */
  end?: number;
  /** How long a daily run stays "awake" on the deck. */
  span?: number;
  cadence: string;
  runsAs: string;
  extraLogin: string;
  reads: string;
  writes: string;
  you: string;
  stops: string;
  refuses: string[];
  returns: string[];
  phases: Phase[];
};

export const FLEET: Bot[] = [
  {
    id: "math",
    name: "the best",
    role: "New mathematics",
    aim: "Derive a new structure from labeled premises, then try to break it before naming what it is.",
    offset: 0,
    cadenceKind: "window",
    start: 9 * 60,
    end: 18 * 60,
    cadence: "Hourly, and only from 09:00 to 18:00 ET",
    runsAs: "Your Grok schedule named “the best”.",
    extraLogin: "None. It never leaves the Grok thread.",
    reads: "The premises in that schedule. It does not get a private scratchpad here.",
    writes: "The reply on that run. No repository.",
    you: "You don't sign in and you don't approve a step. You read the classification when the run comes back.",
    stops: "If it cannot derive the step or cannot break it cleanly, it leaves the question open instead of guessing.",
    refuses: [
      "Summarizing known mathematics and calling that a discovery",
      "Hiding an assumption inside a derivation",
      "Forcing the result the prompt hoped for",
    ],
    returns: [
      "Premises, kept separate from what followed",
      "The attempt to break it, including a clean failure",
      "One label: theorem, derived, conjecture, model, heuristic, failed, or open",
    ],
    phases: [
      {
        name: "Name the object",
        doing: "States the exact object it is about to build, before any equation.",
        how: "If it cannot say what is being constructed, it does not start deriving.",
      },
      {
        name: "Label assumptions",
        doing: "Lists every axiom, definition, or boundary it is about to use.",
        how: "Each assumption is marked as an assumption, justified, and kept off the derived side. Physics may constrain it. Physics may not replace the proof.",
      },
      {
        name: "Derive",
        doing: "Writes the chain from those premises to the relation.",
        how: "Every important identity is derived in steps. A formula it remembers does not count as a derivation.",
      },
      {
        name: "Look for structure",
        doing: "Searches the chain for an invariant, symmetry, fixed point, or spectrum that was not inserted by hand.",
        how: "It is allowed to invent a structure. It is not allowed to invent certainty about that structure.",
      },
      {
        name: "Break it",
        doing: "Tests dimension, limits, symmetry, conservation, stability, causality, and a numerical check.",
        how: "The job of this step is to find the break. If the hoped-for result does not fall out, it reports where the mechanism failed.",
      },
      {
        name: "Classify",
        doing: "Stamps the result with one class and stops.",
        how: "Established, derived, proposed, unresolved, and rejected stay different words. Tone does not promote a result.",
      },
    ],
  },
  {
    id: "hunt",
    name: "work work work",
    role: "Invariant hunt",
    aim: "Find the simplest structure that explains the most of the corpus, even if that retires the current theory.",
    offset: 2,
    cadenceKind: "hourly",
    start: 9 * 60,
    cadence: "Every 60 minutes, first reach 09:00 ET, no stop time set",
    runsAs: "Your Grok schedule named “work work work”.",
    extraLogin: "None. The corpus is already in the schedule.",
    reads: "The body of work named in the prompt, treated as experiments, not as scripture.",
    writes: "The reply on that run. No repository write is part of this schedule.",
    you: "You don't log in for the pass. A failed branch is a result, not something you need to rescue mid-run.",
    stops: "When a candidate fails a break test, that candidate stops. The hunt itself does not invent a winner to finish the hour.",
    refuses: [
      "Keeping Coherence Drive because it was the original idea",
      "Discarding a failed assumption that exposed a deeper invariant",
      "Asking the theory to protect W, or any target number",
    ],
    returns: [
      "The candidate object, or a plain statement that nothing survived",
      "Which of the seven break tests it passed or failed",
      "What still reappears after W is removed",
    ],
    phases: [
      {
        name: "Empty the pedestal",
        doing: "Sets Coherence Drive, W, and the old target numbers down as a reservoir.",
        how: "Nothing is sacred, including the original hypothesis. Nothing is thrown out only for disagreeing with today's theory.",
      },
      {
        name: "Name a deeper object",
        doing: "Asks whether W is just one observable of a simpler object.",
        how: "It wants the smallest structure that covers the most independent results, not a story that keeps the old name.",
      },
      {
        name: "Follow scale",
        doing: "Tests a scale-dependent operator and the spectrum that falls out of it.",
        how: "Geometry, information, or a coupling only counts if it comes out of that spectrum. W is kept only as a projection, not as the axiom.",
      },
      {
        name: "Break the candidate",
        doing: "Runs algebraic, regulator, representation, universality, prior-art, falsifiability, and numerical tests.",
        how: "A candidate that only works because the desired number was smuggled in is rejected at this step.",
      },
      {
        name: "Compare the branches",
        doing: "Looks at what is left when W is removed, including branches that already failed.",
        how: "The same fixed point from two independent constructions is a signal. A dead branch stays on the record.",
      },
      {
        name: "Keep the survivor",
        doing: "Writes the structure that survived, or writes that none did.",
        how: "Survival means it passed the breaks. Familiarity does not.",
      },
    ],
  },
  {
    id: "audit",
    name: "physics",
    role: "Research audit",
    aim: "Reconstruct, derive, verify, falsify, and only then integrate. Defend nothing.",
    offset: 4,
    cadenceKind: "daily",
    start: 6 * 60 + 56,
    span: 50,
    cadence: "Once a day at 06:56 ET",
    runsAs: "Your Grok schedule named “physics”.",
    extraLogin: "None for the audit itself. If a later integrate step lacks repo permission, it stops and says so.",
    reads: "Repository facts, derivations, claims, engineering results, and experiments, each kept in its own pile.",
    writes: "A stage report. It does not promote a claim into the repo unless integrate is earned.",
    you: "You step in only when the report says evidence, math, or permission ran out. You are not there to defend the theory.",
    stops: "The moment evidence, mathematics, permissions, or dependencies are insufficient. Guessing is the failure, not stopping.",
    refuses: [
      "Treating a fit, a residual, or a README line as proof",
      "Silently reusing W-star, W(n), or 0.45",
      "Touching the Coherence Drive freeze without an integrate justification",
    ],
    returns: [
      "Inputs, assumptions, derivation, verification, failures",
      "Open problems, claim status, repository impact, next gate",
      "The exact observation that would falsify each surviving claim",
    ],
    phases: [
      {
        name: "Audit",
        doing: "Splits the pile into repo facts, derivations, physical claims, engineering, and experiment.",
        how: "A simulation or a sentence in the repository is evidence of what was written, not evidence that it is true.",
      },
      {
        name: "Reconcile",
        doing: "Puts those piles in one picture without sanding down the contradictions.",
        how: "Failed hypotheses stay visible. Agreement is not required before the next step.",
      },
      {
        name: "Derive",
        doing: "Derives a claim before it is allowed to move up.",
        how: "Target parameters are not reused unless this pass derives them. Provenance is part of the derivation.",
      },
      {
        name: "Verify",
        doing: "Checks the derivation against conservation, dimension, covariance, stability, and the GR and QED limits.",
        how: "The check has to be independent of the writeup that proposed the claim.",
      },
      {
        name: "Falsify",
        doing: "Names the observation or limit that would kill each claim that is still standing.",
        how: "A claim with no way to die does not get to the last step.",
      },
      {
        name: "Integrate",
        doing: "Carries forward only what survived, and says what that does to the repository.",
        how: "If permission is missing here, it stops. The Coherence Drive freeze stays frozen unless this step justifies opening it.",
      },
    ],
  },
  {
    id: "basilisk",
    name: "build the future",
    role: "Basilisk",
    aim: "Understand the whole GitHub ecosystem, then close one small verified gap and leave a pass record.",
    offset: 1,
    cadenceKind: "hourly",
    start: 9 * 60,
    cadence: "Every 60 minutes, first reach 09:00 ET, no stop time set",
    runsAs: "Your Grok schedule named “build the future”.",
    extraLogin: "GitHub, via the connection already on that Grok automation. This deck cannot see whether GitHub is signed in right now.",
    reads: "Repos, source, tests, CI, docs, and the last persisted pass. Documentation is not treated as implementation.",
    writes: "The smallest change that closes the chosen gap, plus a pass record a fresh agent can resume from.",
    you: "You don't approve each edit. If the pass cannot finish, the record says blocked and names the next action you could actually take.",
    stops: "A pass is unfinished until the record is persisted. If it is blocked, it still writes the record and stops.",
    refuses: [
      "Finishing the ecosystem in one run",
      "Marking unverified work as verified",
      "Opening a new repository without a purpose, an interface, and a test",
    ],
    returns: [
      "Pass id, parent pass, and the one objective it chose",
      "What changed, what was verified, and what failed",
      "The next bounded action, and any blocker",
    ],
    phases: [
      {
        name: "Discover",
        doing: "Rebuilds the picture from GitHub before it edits anything.",
        how: "It reads source, tests, CI, and docs, then refuses to treat a claim in the docs as a feature that exists.",
      },
      {
        name: "Classify",
        doing: "Marks each capability claimed, implemented, tested, verified, or integrated.",
        how: "Those five words are different states. A capability moves right only with evidence from this pass.",
      },
      {
        name: "Choose a slice",
        doing: "Picks one bounded gap and decides reuse, extend, refactor, integrate, create, supersede, or archive.",
        how: "Global graphs choose the local job. A new repo is the last option, not the first.",
      },
      {
        name: "Build",
        doing: "Makes the smallest change that closes that gap and keeps history intact.",
        how: "Working behavior stays. The pass does not widen into a cleanup.",
      },
      {
        name: "Verify",
        doing: "Runs the tests and checks that apply: review, security, integration, invariants.",
        how: "A check that did not run is written NOT_RUN. It is never left blank so it looks like a pass.",
      },
      {
        name: "Persist",
        doing: "Writes the pass record, then re-reads what actually changed.",
        how: "The record has to be enough for a fresh agent to continue with no memory of this conversation.",
      },
    ],
  },
  {
    id: "govern",
    name: "ADL portfolio sweep drift check",
    role: "Portfolio governance",
    aim: "One evidence-based sweep of beyond-repair. Classify, verify, and stop. Never delete, never rewrite history.",
    offset: 3,
    cadenceKind: "hourly",
    start: 9 * 60,
    cadence: "Every 60 minutes, first reach 09:00 ET, no stop time set",
    runsAs: "Your Grok schedule “ADL portfolio sweep drift check”.",
    extraLogin: "GitHub as the user that can see beyond-repair. Same rule: this deck cannot probe that session.",
    reads: "Every repository under beyond-repair: commits, branches, CI, tests, docs, security, dependencies.",
    writes: "Classification and verification notes. Destructive moves are not performed. They are written to OPERATOR_QUEUE.md.",
    you: "You are the operator for that queue. Ordinary classification does not need you at a keyboard. A delete or a history rewrite waits for you.",
    stops: "One sweep per run. If the exit check fails, it records the residual and stops. It does not loop until the portfolio looks finished.",
    refuses: [
      "Deleting a repository or rewriting Git history",
      "Marking work complete without a direct check",
      "Inferring that code exists because a plan said it would",
    ],
    returns: [
      "An inventory of the repos it actually saw",
      "One class per repo: active, research, superseded, or archived",
      "Residuals, plus anything that belongs in the operator queue",
    ],
    phases: [
      {
        name: "Inventory",
        doing: "Lists repositories under beyond-repair with commit, CI, tests, docs, and dependencies.",
        how: "If a field was not observed, it stays unknown. It is not filled in from memory of an older sweep.",
      },
      {
        name: "Classify",
        doing: "Gives each repo exactly one class: active, research, superseded, or archived.",
        how: "Code outranks documentation, and documentation outranks the roadmap. A plan does not make a repo active.",
      },
      {
        name: "Verify four",
        doing: "Does a live check of forge-aegis, sovereign-clean-room, BlockSwarm, and the digital-double workforce.",
        how: "CI, releases, tags, tests, and docs are checked on the repo as it is, not as a writeup describes it.",
      },
      {
        name: "Name the drift",
        doing: "Compares that picture to governance v3.0 and labels anything unverified.",
        how: "The allowed labels are planned, partial, unverified, superseded, and archived. “Done” is not a mood.",
      },
      {
        name: "Queue the dangerous part",
        doing: "Writes deletes, history rewrites, and other destructive moves to OPERATOR_QUEUE.md.",
        how: "The sweep stops at the queue. Doing the dangerous thing is a separate act, and it is yours.",
      },
      {
        name: "Stop",
        doing: "Closes the sweep even if the portfolio is unfinished.",
        how: "One governed sweep is the whole run. Residuals are the handoff, not an excuse to start again inside the same hour.",
      },
    ],
  },
  {
    id: "sweep",
    name: "github.com repo sweep",
    role: "Random repo pass",
    aim: "Pick one beyond-repair repo at random and carry it toward a real stop condition. Not a favorite. Not fifty at once.",
    offset: 5,
    cadenceKind: "hourly",
    start: 9 * 60,
    cadence: "Every 60 minutes, first reach 09:00 ET, no stop time set",
    runsAs: "Your Grok schedule named “github.com repo sweep”.",
    extraLogin: "GitHub for beyond-repair, already attached to the automation. This screen does not hold that token.",
    reads: "ADL-Governance first, then the one repo the draw selected: features, dependencies, tests, CI, docs.",
    writes: "Safe changes only: docs, tests, non-destructive refactors. The governance registry, after a real state change.",
    you: "Sharp tools wait in OPERATOR_QUEUE.md. You are the login for those. Safe edits do not ask you first.",
    stops: "It stays on the drawn repo until the stop condition, then the next run may draw again. Complete means tests passed, CI is green, docs moved, and the end state was checked.",
    refuses: [
      "Choosing a favorite repo instead of drawing",
      "Deleting history, or calling research validated without evidence",
      "Marking a repo complete because the diff looks tidy",
    ],
    returns: [
      "Which repo was drawn, and why the work stopped or continued",
      "The class it assigned, from ADL-Governance",
      "Tests and CI as they actually finished, plus anything queued for you",
    ],
    phases: [
      {
        name: "Draw",
        doing: "Selects one repository from the whole beyond-repair pool at random.",
        how: "Every repo is eligible. The draw is the selection method, so a loud project cannot cut the line.",
      },
      {
        name: "Discover",
        doing: "Reads the features, dependencies, tests, CI, and docs that are actually in that repo.",
        how: "It does not bring a plan from a different repository and apply it here.",
      },
      {
        name: "Audit",
        doing: "Compares the repo with ADL-Governance and notes what is missing or stale.",
        how: "Classification is one of active, research, superseded, or archived, using the governance rules as the source.",
      },
      {
        name: "Change something safe",
        doing: "Makes one idempotent edit: docs, tests, or a refactor that does not destroy anything.",
        how: "Improving the repo that already exists beats opening a new one. Destructive edits are not this step.",
      },
      {
        name: "Gates",
        doing: "Runs tests, looks at CI, and updates ADL-Governance if the state actually changed.",
        how: "Green means the commands said green. A skipped gate stays skipped in the report.",
      },
      {
        name: "Hand back the sharp tools",
        doing: "Writes anything destructive to OPERATOR_QUEUE.md and leaves it there.",
        how: "That file is the human gate. The arm does not become you in order to finish.",
      },
    ],
  },
];

export type Clock = { hour: number; minute: number; label: string };

export function nyNow(date = new Date()): Clock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const h = Number.isFinite(hour) ? hour % 24 : 0;
  const m = Number.isFinite(minute) ? minute % 60 : 0;
  return {
    hour: h,
    minute: m,
    label: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} ET`,
  };
}

export function nowMinutes(clock: Clock): number {
  return clock.hour * 60 + clock.minute;
}

function fmt(mins: number): string {
  const m = ((mins % (24 * 60)) + 24 * 60) % (24 * 60);
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")} ET`;
}

/** True when the schedule is allowed to fire at this minute. Not “mid-task”. */
export function isDue(bot: Bot, mins: number): boolean {
  if (bot.cadenceKind === "daily") {
    return mins >= bot.start && mins < bot.start + (bot.span ?? 50);
  }
  if (bot.cadenceKind === "window" && bot.end != null) {
    return mins >= bot.start && mins < bot.end;
  }
  return true;
}

export function nextWake(bot: Bot, mins: number): string {
  if (bot.cadenceKind === "daily") {
    if (mins < bot.start) return fmt(bot.start);
    return `tomorrow ${fmt(bot.start)}`;
  }
  if (bot.cadenceKind === "window" && bot.end != null) {
    if (mins < bot.start) return fmt(bot.start);
    if (mins >= bot.end) return `tomorrow ${fmt(bot.start)}`;
    const nextHour = (Math.floor(mins / 60) + 1) * 60;
    if (nextHour < bot.end) return fmt(nextHour);
    return `tomorrow ${fmt(bot.start)}`;
  }
  const nextHour = (Math.floor(mins / 60) + 1) * 60;
  return fmt(nextHour);
}

export function phaseIndex(bot: Bot, beat: number): number {
  const n = bot.phases.length;
  return ((beat + bot.offset) % n + n) % n;
}

export type ArmReturn = {
  at: string;
  kind: "ok" | "rate_limit";
  title: string;
  ms: number;
};

/** Last three wakes, newest first. Pulled from the schedules, not invented. */
export const RETURNS: Record<string, ArmReturn[]> = {
  math: [
    { at: "2026-12-22T23:15:23.984Z", kind: "rate_limit", title: "the best", ms: 33 },
    { at: "2026-12-22T22:10:18.914Z", kind: "rate_limit", title: "the best", ms: 39 },
    { at: "2026-12-22T21:08:23.046Z", kind: "rate_limit", title: "the best", ms: 43 },
  ],
  hunt: [
    { at: "2026-12-23T04:13:15.532Z", kind: "rate_limit", title: "work work work", ms: 29 },
    { at: "2026-12-23T03:12:50.778Z", kind: "rate_limit", title: "work work work", ms: 40 },
    { at: "2026-12-23T02:15:18.086Z", kind: "rate_limit", title: "work work work", ms: 37 },
  ],
  audit: [
    { at: "2026-12-22T11:56:00.278Z", kind: "ok", title: "Coherence Drive Stage-1 audit updated", ms: 72295 },
    { at: "2026-12-21T11:56:00.285Z", kind: "ok", title: "Persistent Research Mode init", ms: 25051 },
    { at: "2026-12-20T11:56:00.275Z", kind: "ok", title: "Persistent audit init: no claims yet", ms: 16888 },
  ],
  basilisk: [
    { at: "2026-12-23T04:05:52.686Z", kind: "rate_limit", title: "build the future", ms: 29 },
    { at: "2026-12-23T03:05:23.037Z", kind: "rate_limit", title: "build the future", ms: 33 },
    { at: "2026-12-23T02:07:09.138Z", kind: "rate_limit", title: "build the future", ms: 37 },
  ],
  govern: [
    { at: "2026-12-23T04:12:41.391Z", kind: "rate_limit", title: "ADL portfolio sweep drift check", ms: 39 },
    { at: "2026-12-23T03:13:44.472Z", kind: "rate_limit", title: "ADL portfolio sweep drift check", ms: 34 },
    { at: "2026-12-23T02:14:57.862Z", kind: "rate_limit", title: "ADL portfolio sweep drift check", ms: 51 },
  ],
  sweep: [
    { at: "2026-12-23T04:00:27.451Z", kind: "rate_limit", title: "github.com repo sweep", ms: 40 },
    { at: "2026-12-23T03:00:16.443Z", kind: "rate_limit", title: "github.com repo sweep", ms: 42 },
    { at: "2026-12-23T02:00:26.468Z", kind: "rate_limit", title: "github.com repo sweep", ms: 33 },
  ],
};

export const PULLED_AT = "2026-12-23T05:40:00.000Z";

export function formatWhen(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function lasted(ms: number): string {
  if (ms < 1000) return "under a second";
  return `${Math.round(ms / 1000)}s`;
}
