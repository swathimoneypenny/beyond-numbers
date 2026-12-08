import { Link } from 'react-router-dom'
import { Clock, PencilRuler, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTABand from '../components/CTABand'
import ParticleBackground from '../components/ParticleBackground'
import SessionSchedule from '../components/SessionSchedule'
import { workshops } from '../data/sessions'
import { REGISTER_HREF, REGISTER_IS_EXTERNAL, sponsorResources } from '../data/content'

const metaIcons = [Clock, PencilRuler]

function SessionCard({ session, index }) {
  const isComingSoon = session.comingSoon
  // The card BODY links to the public session overview; "coming soon" tiles stay
  // inert. The overview itself handles the sign-in gate for full content. The
  // Register button is a SEPARATE anchor (sibling of the Link) — never nested
  // inside it — so clicking Register doesn't trigger the card's navigation and
  // we don't produce invalid anchor-in-anchor markup.
  const Body = isComingSoon ? 'div' : Link
  const bodyProps = isComingSoon ? {} : { to: `/workshops/${session.slug}` }
  return (
    <Reveal delay={Math.min(index * 0.08, 0.3)}>
      <article
        className={`group relative flex h-full flex-col rounded-2xl border bg-white p-7 transition-all duration-300 ${
          isComingSoon
            ? 'border-line opacity-75'
            : 'border-line shadow-[0_14px_34px_-18px_rgba(61,15,82,0.3)] hover:-translate-y-2 hover:border-teal/40 hover:shadow-[0_36px_60px_-28px_rgba(61,15,82,0.45)]'
        }`}
      >
        <Body {...bodyProps} className="flex flex-1 flex-col">
          <div className="mb-5 flex items-center justify-between">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl font-display text-lg font-bold ${
                isComingSoon ? 'bg-sand text-ink/40' : 'bg-navy text-white'
              }`}
            >
              {session.number}
            </span>
            {isComingSoon && (
              <span className="rounded-full border border-yellow/50 bg-yellow/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-navy">
                Coming soon
              </span>
            )}
          </div>

          <h3 className="font-display text-xl font-bold leading-snug text-navy">{session.title}</h3>
          <p className="mt-1.5 text-[0.95rem] italic text-ink/55">{session.subtitle}</p>
          <p className="mt-3.5 text-[0.92rem] leading-relaxed text-ink/65">{session.description}</p>

          {/* meta row */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-4">
            {session.meta.map((m, i) => {
              const Icon = metaIcons[i] || Clock
              return (
                <span key={m} className="flex items-center gap-1.5 text-xs font-medium text-ink/55">
                  <Icon size={14} className="text-teal" />
                  {m}
                </span>
              )
            })}
          </div>
        </Body>

        {/* Per-workshop Register button (new tab) — separate from the card link. */}
        {!isComingSoon && session.register && (
          <Button
            href={session.register}
            target="_blank"
            variant="teal"
            className="mt-5 w-full !px-4 !py-2.5 text-sm"
          >
            Register — $79
          </Button>
        )}
      </article>
    </Reveal>
  )
}

export default function Workshops() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-hero-dark text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-purple/25 blur-3xl" />
          <div className="absolute -left-40 top-40 h-[28rem] w-[28rem] rounded-full bg-teal/12 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)',
              backgroundSize: '30px 30px',
            }}
          />
        </div>

        <ParticleBackground count={2200} />

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-yellow backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
              Workshop Series
            </span>
            <h1 className="mt-6 font-display text-[2.7rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl">
              Build, Price and Deliver Better Advisory Services
            </h1>
            <div className="mt-5 flex items-center gap-1.5">
              <span className="h-1.5 w-16 rounded-full bg-yellow" />
              <span className="h-1.5 w-9 rounded-full bg-teal" />
            </div>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70">
              Three live workshops · December 1, 3 and 8, 2026 · 1:00–2:30 p.m. EST. Practical
              working sessions for accounting firm owners — build your advisory business, price for
              profit, and put practical safeguards around AI.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Session cards ===== */}
      <section id="sessions" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workshops.map((s, i) => (
              <SessionCard key={s.slug} session={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Sponsor Resources — directly under the session cards (public) =====
          Static, no <Reveal> wrapper. Same card styling as SessionCard; the
          whole tile is the link (new tab). Hover lift is on the tile only. */}
      <section aria-labelledby="sponsor-resources" className="bg-sand py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2
            id="sponsor-resources"
            className="font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-navy sm:text-[2.4rem]"
          >
            Sponsor Resources
          </h2>
          <div className="mt-4 flex items-center gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-yellow" />
            <span className="h-1.5 w-7 rounded-full bg-teal" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sponsorResources.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_14px_34px_-18px_rgba(61,15,82,0.3)] transition-all duration-300 hover:-translate-y-2 hover:border-teal/40 hover:shadow-[0_36px_60px_-28px_rgba(61,15,82,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                <span className="w-fit rounded-full bg-navy px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white">
                  {r.sponsor}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-navy">
                  {r.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink/65">{r.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-teal">
                  Read the guide
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Schedule + CPE ===== */}
      <SessionSchedule />

      {/* ===== CTA ===== */}
      <CTABand
        title="Ready to transform your practice?"
        subtitle="Three practical workshops to build, price and protect a stronger advisory business."
        primary={
          REGISTER_IS_EXTERNAL
            ? { label: 'Register Now', href: REGISTER_HREF, newTab: true }
            : { label: 'Register Now', to: REGISTER_HREF }
        }
        note="Workshops run December 1, 3 and 8, 2026"
      />
    </>
  )
}
