import { useState } from 'react'

const services = [
  { id: 'cuts', title: 'Cut & Style', description: 'From a simple trim to a whole new shape, find a cut that feels like you.', alt: 'Soft, layered brunette waves' },
  { id: 'grooming', title: 'Barbering & Grooming', description: 'Clean fades, classic cuts, and beard shaping with an eye for detail.', alt: 'Textured short haircut with a tapered fade' },
  { id: 'colour', title: 'Colour & Care', description: 'Dimensional colour, subtle gloss, and treatments to bring your hair back to life.', alt: 'Brunette hair with soft caramel balayage' },
]

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'The Studio', href: '#studio' },
  { label: 'Visit', href: '#visit' },
]

const primary = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-wine px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-[#642d36]'
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.2em]'

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={diagonal ? 'M6 18 18 6M8 6h10v10' : 'M3 12h17m-6-6 6 6-6 6'} /></svg>
}

function Mark({ size = 34 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.05">
    <path d="M18 2c0 10-6 16-16 16 10 0 16 6 16 16 0-10 6-16 16-16C24 18 18 12 18 2Z" />
    <path d="M18 9c0 6-3 9-9 9 6 0 9 3 9 9 0-6 3-9 9-9-6 0-9-3-9-9Z" />
  </svg>
}

function Wordmark() {
  return <a href="#home" className="inline-flex min-h-11 items-center gap-2.5" aria-label="Sable Studio home">
    <Mark size={30} />
    <span className="flex flex-col"><span className="font-display text-[29px] leading-[0.85] tracking-[0.025em]">SABLE</span><span className="mt-1 text-center text-xs font-semibold tracking-[0.28em]">STUDIO</span></span>
  </a>
}

function Photo({ name, alt, className, eager = false }: { name: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`${className} grid place-items-center bg-[#59382c] text-cream`} aria-hidden="true"><Mark size={48} /></div>
  return <img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [serviceId, setServiceId] = useState('')
  const selected = services.find((service) => service.id === serviceId)

  return (
    <div id="home">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:bg-cream focus:p-3">Skip to content</a>
      <header className="relative z-10 bg-cream text-wine">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14">
          <div className="justify-self-start"><Wordmark /></div>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
            {navigation.map(({ label, href }) => <a key={href} href={href} className="relative inline-flex min-h-11 items-center text-sm font-medium text-ink after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-wine after:transition-transform hover:after:scale-x-100">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2 justify-self-end">
            <a href="#visit" className={`${primary} hidden sm:inline-flex`}>Plan a Visit <Arrow diagonal /></a>
            <button type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="min-h-11 min-w-11 rounded-full border border-wine/35 px-3 text-sm font-semibold lg:hidden">{menuOpen ? 'Close' : 'Menu'}</button>
          </div>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className="border-t border-wine/15 px-5 pb-3 lg:hidden">
          {navigation.map(({ label, href }) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center border-b border-wine/15 text-sm font-semibold">{label}</a>)}
        </nav>
      </header>

      <main id="main">
        <section aria-labelledby="hero-heading" className="relative isolate flex min-h-[510px] items-center justify-center overflow-hidden bg-[#38251d] px-5 py-20 text-center text-cream md:min-h-[540px]">
          <Photo name="salon" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_53%]" eager />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(23,12,8,.69),rgba(23,12,8,.33))]" />
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <p className={`${eyebrow} flex items-center gap-3 text-[#f7e4ca]`}><span className="h-px w-7 bg-current" /> An independent unisex salon <span className="h-px w-7 bg-current" /></p>
            <h1 id="hero-heading" className="mt-5 font-display text-[clamp(3.4rem,9vw,7.7rem)] leading-[0.83] tracking-[-0.045em]">Good hair.<br /><em className="font-normal text-[#f1d5b1]">For everyone.</em></h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#fff2e2]">Considered cuts, lived-in colour, and a chair for every kind of person.</p>
            <a href="#services" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f5e6d1] px-6 text-sm font-semibold text-[#47252b] transition-colors hover:bg-white">Explore Services <Arrow /></a>
          </div>
        </section>

        <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-[1280px] px-5 pt-14 pb-20 sm:px-10 lg:px-14 lg:pt-[66px] lg:pb-24">
          <div className="flex flex-col items-center text-center">
            <p className={`${eyebrow} flex items-center gap-2 text-wine`}><Mark size={16} /> The Service Edit</p>
            <h2 id="services-heading" className="mt-2 font-display text-5xl leading-none tracking-[-0.04em] sm:text-[4.25rem]">Find your kind of style.</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">Whatever brings you in, we’ll make it feel like you.</p>
          </div>
          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {services.map(({ id, title, description, alt }) => <article key={id} className="group overflow-hidden rounded-xl border border-[#d8c7b6] bg-[#fbf5eb]">
              <div className="aspect-[1.43] overflow-hidden bg-[#59382c]">
                <Photo name={id} alt={alt} className="h-full w-full object-cover object-[center_23%] transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-[2rem] leading-none tracking-[-0.025em]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
                <a href="#visit" onClick={() => setServiceId(id)} aria-label={`Plan a visit for ${title}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-wine hover:underline">Plan this service <Arrow diagonal /></a>
              </div>
            </article>)}
          </div>
        </section>

        <section id="studio" aria-labelledby="studio-heading" className="bg-[#eadbc9] px-5 py-16 sm:px-10 md:py-24">
          <div className="mx-auto grid max-w-[1050px] items-center gap-9 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <div className="relative grid min-h-44 place-items-center overflow-hidden rounded-xl bg-wine text-[#f4dbba] md:min-h-[300px]">
              <div className="absolute inset-4 rounded-lg border border-[#f4dbba]/45" aria-hidden="true" />
              <Mark size={112} />
            </div>
            <div>
              <p className={`${eyebrow} text-wine`}>The Studio</p>
              <h2 id="studio-heading" className="mt-3 font-display text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl">A chair with your name on it.</h2>
              <p className="mt-5 max-w-[47ch] text-base leading-relaxed text-muted">Sable Studio is a unisex salon for fresh starts, familiar favourites, and everything in between. Bring a reference photo or come as you are. We’ll start with a conversation about your hair and how you like to wear it.</p>
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-heading" className="mx-auto grid max-w-[1120px] gap-8 px-5 py-16 sm:px-10 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className={`${eyebrow} text-wine`}>Your Next Visit</p>
            <h2 id="visit-heading" className="mt-3 font-display text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl">What are you in for?</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">Choose a service to get an idea of what to ask for at your next salon visit.</p>
          </div>
          <div className="rounded-xl border border-[#d8c7b6] bg-[#fbf5eb] p-5 sm:p-7">
            <label htmlFor="visit-service" className="block text-sm font-semibold text-wine">Choose a service</label>
            <select id="visit-service" value={serviceId} onChange={(event) => setServiceId(event.target.value)} className="mt-2 block min-h-12 w-full rounded-lg border border-[#907660] bg-cream px-3 text-sm text-ink">
              <option value="">Select a service</option>
              {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
            </select>
            <p aria-live="polite" className="mt-4 min-h-12 text-sm leading-relaxed text-muted">{selected?.description ?? 'Pick a service above to see what it includes.'}</p>
            <p className="mt-2 border-t border-[#d8c7b6] pt-3 text-sm text-muted">This planner doesn’t book an appointment.</p>
          </div>
        </section>
      </main>

      <footer className="bg-[#321d20] px-5 py-7 text-cream sm:px-10">
        <div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <Wordmark />
          <p className="text-sm">© {new Date().getFullYear()} Sable Studio</p>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline">Back to top <Arrow diagonal /></a>
        </div>
      </footer>
    </div>
  )
}
