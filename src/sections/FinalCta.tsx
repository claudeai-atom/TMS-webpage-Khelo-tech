/* 9. Final CTA band + footer. */
import { Mail, Phone } from 'lucide-react'
import { cta, site } from '../data'
import { ButtonLink, Container, Reveal } from '../components/ui'

export default function FinalCta() {
  return (
    <>
      <section id="demo" className="bg-white py-16 md:py-24" aria-labelledby="cta-title">
        <Container>
          <Reveal>
            <div className="bg-stadium on-night relative overflow-hidden rounded-3xl px-6 py-16 text-center text-white md:px-12 md:py-20">
              {/* K-cut: the logo's diagonal, once, as a thin gold stroke */}
              <span className="pointer-events-none absolute -right-10 top-0 h-full w-40 origin-top -skew-x-[38deg] border-l-2 border-gold-500/40" aria-hidden="true" />
              <h2 id="cta-title" className="t-h2 mx-auto max-w-[760px]">
                {cta.titleA} <span className="text-gold-500">{cta.titleB}</span>
              </h2>
              <p className="t-lead mx-auto mt-4 max-w-[600px] text-night-text">{cta.lead}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={site.demoHref} variant="accent">
                  {cta.primary}
                </ButtonLink>
                <ButtonLink href={site.proposalHref} variant="outline-night">
                  {cta.secondary}
                </ButtonLink>
              </div>
              <p className="mt-8 flex flex-col items-center justify-center gap-2 text-[15px] text-night-text sm:flex-row sm:gap-6">
                <a href={`mailto:${site.contactEmail}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <Mail className="size-4" aria-hidden="true" />
                  {site.contactEmail}
                </a>
                <a href={`tel:+91${site.contactPhone}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <Phone className="size-4" aria-hidden="true" />
                  {site.contactPhone}
                </a>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
      <footer className="bg-night-950 py-8 text-[14px] text-night-text">
        <Container className="flex flex-col gap-2 sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.brand}
          </span>
          <a href={site.privacyHref} className="text-purple-300 hover:text-white">
            Privacy Policy
          </a>
        </Container>
      </footer>
    </>
  )
}
