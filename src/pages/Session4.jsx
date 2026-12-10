import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles, Download, CalendarClock, Lock } from 'lucide-react'
import SessionHero from '../components/SessionHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import ExerciseEmbed from '../components/ExerciseEmbed'
import { INK, Band, Head, EXERCISE_ANCHORS, SessionFraming } from '../components/sessionUI'
import { useAuth } from '../context/AuthContext'
import { getSession } from '../data/sessions'
import { session4 as c } from '../data/session4'

/* Session 4 — Open Hours Q&A (December 10, 2026).
   The old "Procedures & Implementation" Session 4 is preserved, unrouted, in
   Session4Procedures.jsx.

   ACCESS — two independent one-line flags. Admins always see everything.
   - REVEAL_DESCRIPTION: description + Steps 1–2 for every signed-in user.
     Until then non-admins see only a "coming soon" placeholder.
   - REVEAL_LAB: the SLA Scenario Lab embed + worksheet PDF (it has the answer
     key) for every signed-in user. Waiting on Damien's OK.
   Gating by not rendering means ExerciseEmbed never fetches the lab JSON for
   non-admins. (The JSON/PDF are still static files — this hides, not secures.) */
const REVEAL_DESCRIPTION = true // opened to all signed-in users (Dec 10)
const REVEAL_LAB = true // Damien approved (Dec 10)

const session = getSession('session-4')

/* Exercise shell: teal header + custom body + live embed. Copied from Session 3.
   No Reveal/motion wrapper: framer-motion keeps a transform (and will-change)
   on the animated element, and a tall same-origin iframe under a transformed
   ancestor triggers Chrome's scroll-repaint bug (regions blank until reflow). */
function ExerciseShell({ tag, title, children, embedId }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-teal/30 bg-white shadow-[0_24px_60px_-30px_rgba(61,15,82,0.35)]">
      <div className="bg-teal/[0.08] px-7 py-6 sm:px-9">
        <span className="inline-flex items-center gap-2 rounded-full bg-teal px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
          <Sparkles size={14} />
          {tag}
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-navy sm:text-3xl">{title}</h2>
      </div>
      <div className="px-7 py-7 sm:px-9 sm:py-8">{children}</div>
      <div className="px-7 pb-9 sm:px-9">
        <ExerciseEmbed exerciseId={embedId} title={title} />
      </div>
    </div>
  )
}

/* Footer nav — Session 4 is the last session; no "Next", no "series complete". */
function SessionNavFooter() {
  return (
    <section className="border-t border-line bg-white py-10">
      <div className="mx-auto flex max-w-[1100px] items-center px-5 sm:px-8">
        <Link
          to="/workshops/session-3"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          Previous: Session 3
        </Link>
      </div>
    </section>
  )
}

export default function Session4() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const showDescription = isAdmin || REVEAL_DESCRIPTION
  const showLab = isAdmin || REVEAL_LAB

  // The lab's NAME is secret too (Penny): only name it when the lab itself is visible.
  const labSubtitle = showLab ? ' — plus Homework 4: the SLA Scenario Lab' : ''
  const heroSubtitle = `Bring your questions from the series to a live Q&A${labSubtitle}.`

  // Before the Dec 8 flip, non-admins get the header + a placeholder, nothing else.
  if (!showDescription) {
    return (
      <>
        <SessionHero session={session} subtitle={heroSubtitle} />
        <Band bg="sand">
          <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-white p-8 text-center shadow-[0_18px_44px_-30px_rgba(61,15,82,0.35)] sm:p-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/12 text-teal">
              <CalendarClock size={24} />
            </span>
            <p className={`mt-5 font-display text-xl font-bold leading-snug text-navy sm:text-2xl`}>
              {c.comingSoon}
            </p>
          </div>
        </Band>
      </>
    )
  }

  // Admin-only note listing what attendees can't see yet (hidden once both flags flip).
  const hiddenFromAttendees = [
    !REVEAL_DESCRIPTION && 'this page’s description and steps',
    !REVEAL_LAB && 'the SLA Scenario Lab and worksheet',
  ].filter(Boolean)

  return (
    <>
      <SessionHero session={session} subtitle={heroSubtitle}>
        <p className="mt-7 max-w-xl rounded-2xl border border-yellow/30 bg-yellow/10 px-5 py-3 font-display text-base font-semibold italic text-yellow">
          “{showLab ? c.labTagline : c.tagline}”
        </p>
      </SessionHero>

      {isAdmin && hiddenFromAttendees.length > 0 && (
        <div className="border-b border-yellow/40 bg-yellow/[0.16]">
          <p
            className={`mx-auto flex max-w-[1100px] items-start gap-2.5 px-5 py-3.5 text-[0.92rem] font-semibold leading-snug sm:px-8 ${INK}`}
          >
            <Lock size={16} className="mt-0.5 shrink-0 text-[#8a6a00]" />
            Admin preview: attendees can’t see {hiddenFromAttendees.join(' or ')} yet.
          </p>
        </div>
      )}

      <SessionFraming framing={session.framing} />

      {/* Description + Steps 1–2 (Penny's text) */}
      <Band bg="white">
        <Head title={c.lab.title} />
        <Reveal>
          <p className={`mt-10 max-w-3xl text-[1.08rem] leading-relaxed ${INK}`}>{c.description}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {c.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-line bg-cream p-7">
                <span className="inline-flex rounded-full bg-navy px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                  {s.n}
                </span>
                <p className={`mt-4 text-[0.98rem] leading-relaxed ${INK}`}>{s.v}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* SLA Scenario Lab — rendered only when allowed, so non-admins never fetch it */}
      <Band bg="sand" id={EXERCISE_ANCHORS[0]}>
        {showLab ? (
          <ExerciseShell tag={c.lab.tag} title={c.lab.title} embedId={c.lab.embedId}>
            <p className={`text-[1.02rem] font-medium leading-relaxed ${INK}`}>
              Work through Step 1 and Step 2 for one of your clients. Your answers autosave in this
              browser; use the copy and print buttons to keep them.
            </p>
            <Button href={c.lab.worksheet} download variant="teal" className="mt-6">
              <Download size={18} />
              Download the printable worksheet (PDF)
            </Button>
          </ExerciseShell>
        ) : (
          <div className="rounded-2xl border border-teal/30 bg-teal/[0.07] px-6 py-5">
            <p className={`text-[1.02rem] font-semibold leading-relaxed ${INK}`}>{c.labComingSoon}</p>
          </div>
        )}
      </Band>

      <SessionNavFooter />
    </>
  )
}
