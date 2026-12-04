/* Session 4 — "Open Hours Q&A" (December 10, 2026).
   Replaces the old "Procedures & Implementation" Session 4, which is preserved
   (unrouted) in session4Procedures.js / pages/Session4Procedures.jsx.

   Penny's exact text — do not paraphrase. Title, subtitle, date/meta and framing
   live in sessions.js and render via SessionHero / SessionFraming.

   NOTE: the SLA lab is stored under `lab`, deliberately NOT `exercise1`.
   sessionOverviews.js toExercises() collects exercise1, exercise2, … onto the
   PUBLIC overview; the lab is admin-only until Damien OKs it, so it must not
   surface there. */
export const session4 = {
  title: 'Open Hours Q&A',
  // `tagline` is PUBLIC (overview + attendee header) — must not name the lab.
  // `labTagline` is shown only to admins or once REVEAL_LAB is true.
  tagline: 'Bring your questions from the series.',
  labTagline: 'Bring your questions from the series. Plus Homework 4 — the SLA Scenario Lab.',
  date: 'December 10, 2026',

  description:
    "The SLA is now Session 4 Homework 4, the SLA Scenario Lab. It follows the same layout as the other homework: tabbed steps, a sticky 'Your agreement' sidebar, a sample client, autosave, and copy and print buttons.",

  steps: [
    {
      n: 'Step 1',
      v: "Set your terms. Participants enter one client's numbers: contracted hours, monthly fee, the hourly rate for overage and clean-up, the day documents are due, how long the client has to review work, and the notice period. They tick services in scope and excluded, using the lists from your sample SLA. Then they mark which of 14 clauses they actually have in writing today.",
    },
    {
      n: 'Step 2',
      v: "Run the scenarios. There are 12 situations, each tied to a clause in your SLA. Examples: late source documents, 'can you just call my customers,' a month over the hours cap, 'just release the payment,' a hidden clean-up job, and a client trying to hire your offshore bookkeeper. For each one they decide who carries it and pick a move. The recommended answer then opens, showing the clause wording, or a warning if that clause isn't in their SLA.",
    },
  ],

  // Admin-only until Damien OKs (REVEAL_LAB in pages/Session4.jsx).
  lab: {
    tag: 'Homework 4',
    title: 'The SLA Scenario Lab',
    embedId: 's2-hw4-sla-scenario-lab',
    worksheet: '/downloads/Session_4_SLA_Scenario_Lab_Worksheet.pdf',
  },

  comingSoon: 'Open Hours Q&A — December 10, 2026. Session details coming soon.',
  labComingSoon: 'Homework 4 (the SLA Scenario Lab) will open here soon.',
}
