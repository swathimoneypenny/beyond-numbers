/* Public session-overview content, assembled from the EXISTING session data
   (src/data/session1..4.js) — no new copy is written here. The four session
   files have different shapes, so this adapter normalises them to one form the
   SessionOverview page can render:

     { tagline, objectives: [{k,v}]|null, topics: [string], exercises: [{tag,title,desc}] }

   - objectives: session 3 has an objectives block; 1, 2 & 4 don't (null).
   - topics: verbatim section headings (eyebrows) from each session's data.
   - exercises: every exercise the session defines (exercise1, exercise2, … in
     order) — tag (carries the duration) + title + the first available one-line
     field (lead / task / takeaway). Session 1 has four; the others have one–two.
   - tagline: the session's own tagline, or session 3's theme line. */

import { session1 } from './session1'
import { session2 } from './session2'
import { session3 } from './session3'
import { session4 } from './session4'

// One-line "what you'll do" for an exercise, taken from whichever field exists.
const exDesc = (ex) => ex.lead || ex.task || ex.takeaway || ex.goal || ''
// Collect exercise1, exercise2, … in order, stopping at the first gap. Sessions
// define different counts (Session 1 has four; others one–two).
const toExercises = (s) => {
  const out = []
  for (let n = 1; s[`exercise${n}`]; n++) {
    const ex = s[`exercise${n}`]
    out.push({ tag: ex.tag, title: ex.title, desc: exDesc(ex) })
  }
  return out
}

// Objectives normalised to { k, v }; null when the session has no objectives block.
const toObjectives = (s) =>
  s.objectives?.items?.map((o) => ({ k: o.k, v: o.v })) ?? null

export const sessionOverviews = {
  'session-1': {
    tagline: session1.tagline,
    objectives: toObjectives(session1),
    topics: [
      'Audit your services with the Traffic Light',
      'Name your unique value with the $100K Question',
      'Sort your week with the 52-Card Team Pickup',
      'Build your Team Purpose Map',
      'Find your next hire and your energizers',
    ],
    exercises: toExercises(session1),
  },
  'session-2': {
    tagline: session2.tagline,
    objectives: toObjectives(session2),
    topics: [
      'Sort your book: IDEAL, DEVELOP, EXIT, AUTOMATE-AI',
      'Score clients on value vs. effort',
      'Find the true cost of an in-house bookkeeper or CFO',
      'Cost what it takes your firm to deliver',
      "Price between your cost and the client's in-house cost",
    ],
    exercises: toExercises(session2),
  },
  'session-3': {
    tagline: session3.theme,
    objectives: toObjectives(session3),
    topics: [
      'Why cybersecurity is now a leadership job',
      'The FTC Safeguards Rule and its nine WISP elements',
      'IRS rules and the 50-state breach-notification patchwork',
      'AI governance: the Green / Yellow / Red data rule',
      'The five non-negotiable security controls',
    ],
    exercises: toExercises(session3),
  },
  // Open Hours Q&A. `exercises` is deliberately empty: the SLA lab is
  // kept as session4.lab (not exercise1), so the overview lists it as a topic
  // rather than an exercise card. Approved for all signed-in users Dec 10.
  'session-4': {
    tagline: session4.tagline,
    objectives: null,
    topics: [
      'Live Q&A with Penny and Damien',
      'Questions from Sessions 1–3',
      'Homework 4: the SLA Scenario Lab',
    ],
    exercises: [],
  },
}

export const getSessionOverview = (slug) => sessionOverviews[slug]
