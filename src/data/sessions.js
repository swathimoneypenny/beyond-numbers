/* Workshop session data — shared by the Workshops list page and each session page.
   Add real slides/exercises later; the structure is ready for it. */

import { REGISTER_WORKSHOP_URLS } from './content'

export const sessions = [
  {
    number: '01',
    slug: 'session-1',
    title: 'Your Vision, Your Team',
    subtitle: 'What do I want, and how do I bring my team with me?',
    description:
      "Audit your own work, design the practice you'd build from scratch, then discover a purpose your team already shares and the roles that support it.",
    meta: ['90 min', '4 exercises'],
    framing: {
      use: 'The Traffic Light, the $100K Question, the 52-Card Team Pickup and the Team Purpose Map.',
      leaveWith:
        "An honest audit of your own work, the practice you'd build from scratch, the role that is your next hire, and a draft Team Purpose Map — the shared purpose and the roles that support it.",
      commitment:
        'Bring your RED %, your Box 5 sentence, your next-hire role and your draft Team Purpose Map to Session 2.',
    },
  },
  {
    number: '02',
    slug: 'session-2',
    title: 'Clients & Pricing',
    subtitle: 'Who you serve, and what they should pay.',
    description:
      "Sort your book and release the wrong-fit clients, then move from hourly to fixed fees by pricing between your cost to deliver and the client's true in-house cost.",
    meta: ['90 min', '3 exercises'],
    framing: {
      use: 'The Client Portfolio Matrix, the True Cost Calculator and the Firm Cost Builder.',
      leaveWith:
        "A sorted book with your wrong-fit clients flagged to release, and fixed fees priced between your cost to deliver and the client's true in-house cost.",
      commitment: 'Bring your three IDEAL clients and their pricing to Session 3.',
    },
  },
  {
    number: '03',
    slug: 'session-3',
    title: 'Protect Your Firm — Cybersecurity and AI Governance',
    subtitle: 'What must leaders own as you add AI and handle more client data?',
    description:
      'Review your WISP, cyber-insurance, vendors and incident response, set practical AI governance, and build a role-based gap list.',
    meta: ['90 min', '1 exercise'],
    framing: {
      use: 'The shift from IT task to leadership duty, the rules (FTC, IRS, states and AI), and the WISP & AI Governance Role Checklist.',
      leaveWith:
        'A read on your security and AI gaps, the five controls to put in place, and a role-based gap list owned by name and date.',
      commitment: 'Finish your WISP role checklist with your team.',
    },
  },
  {
    // Session 4 is now Open Hours Q&A (Dec 10). The old "Procedures &
    // Implementation" Session 4 is preserved, unrouted, in
    // data/session4Procedures.js + pages/Session4Procedures.jsx.
    // The SLA lab is approved (Dec 10), so it may be named here.
    number: '04',
    slug: 'session-4',
    title: 'Open Hours Q&A',
    subtitle: 'A live Q&A to close the series — plus Homework 4: the SLA Scenario Lab.',
    description: 'A live Q&A to close the series.',
    meta: ['Dec 10, 2026', 'Live Q&A'],
    framing: {
      use: 'Your questions from Sessions 1–3, answered live with Penny and Damien.',
      leaveWith:
        'Answers on the vision, pricing and protection work you started, and clear next steps for your firm.',
      commitment: 'Bring one question you want answered, and your homework so far.',
    },
  },
]

export const getSession = (slug) => sessions.find((s) => s.slug === slug)

/* Public Workshops LIST cards — the December 2026 relaunch (three workshops).
   Kept separate from `sessions` above on purpose: `sessions`/getSession still
   back the gated session pages and their exercises (the OLD program, to be
   rebuilt in a later step). These cards reuse the slugs session-1/2/3 so their
   links keep resolving to the existing routes for now. */
export const workshops = [
  {
    number: '01',
    slug: 'session-1',
    title: 'Build Your Advisory Business — Your Vision, Your Team',
    subtitle: 'What do I want, and how do I bring my team with me?',
    description:
      'Audit your services with the Traffic Light and $100K Question, clarify your unique value, then map four delivery roles and build a Team Purpose Map to bring your people with you.',
    meta: ['90 min', '4 exercises'],
    register: REGISTER_WORKSHOP_URLS['1'],
  },
  {
    number: '02',
    slug: 'session-2',
    title: 'Choose the Right Clients. Price Your Services for Profit.',
    subtitle: 'Who should you serve, and what should you charge?',
    description:
      'Score your clients by value and effort with the Client Portfolio Matrix, then use the True Cost Calculator and Firm Cost Builder to price recurring work for profit.',
    meta: ['90 min', '3 exercises'],
    register: REGISTER_WORKSHOP_URLS['2'],
  },
  {
    number: '03',
    slug: 'session-3',
    title: 'Protect Your Firm — Cybersecurity and AI Governance',
    subtitle: 'What must leaders own as you add AI and handle more client data?',
    description:
      'Review your WISP, cyber-insurance, vendors and incident response, set practical AI governance, and build a role-based gap list with the WISP & AI Governance Role Checklist.',
    meta: ['90 min', '1 exercise'],
    register: REGISTER_WORKSHOP_URLS['3'],
  },
]
