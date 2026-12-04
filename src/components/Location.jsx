import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { business, maps, whatsapp } from '../content'
import { Button, InstagramIcon, Reveal, WhatsAppIcon } from './ui'

export function Hours() {
  return business.opensAt ? (
    <span>{business.opensAt} – {business.closesAt}</span>
  ) : (
    <span>
      Closes at {business.closesAt}
      <span className="block text-sm text-espresso/60">Opening time to be confirmed</span>
    </span>
  )
}

const Row = ({ icon: Icon, label, children }) => (
  <div className="grid grid-cols-[1.25rem_1fr] gap-x-4 border-t border-espresso/10 py-4 first:border-t-0 first:pt-0">
    <Icon size={18} strokeWidth={1.5} className="mt-0.5 text-espresso/55" aria-hidden="true" />
    <p className="text-sm text-espresso/60">{label}</p>
    <div className="col-start-2 mt-1 text-base leading-relaxed text-espresso">{children}</div>
  </div>
)

const link = 'underline decoration-espresso/25 underline-offset-4 transition-colors duration-150 hover:decoration-espresso/60'

export default function Location() {
  return (
    <section id="find-us" className="relative bg-espresso py-24 text-cream md:py-32" aria-labelledby="find-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal><p className="text-sm text-cream/60">Find us</p></Reveal>
        <Reveal delay={0.04}>
          <h2 id="find-title" className="mt-3 max-w-2xl font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.04] font-medium">
            Your next magical stop
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-0">
          {/* parchment card overlapping the map on desktop */}
          <Reveal className="relative z-10 lg:col-span-5 lg:my-12 lg:-mr-12">
            <div className="paper antique-frame p-8 shadow-[0_8px_24px_rgba(0,0,0,0.25)] md:p-10">
              <p className="font-display text-3xl font-medium text-espresso">{business.name}</p>
              <div className="mt-6">
                <Row icon={MapPin} label="Address">
                  <address className="not-italic">
                    {business.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                </Row>
                <Row icon={Clock} label="Hours"><Hours /></Row>
                <Row icon={Phone} label="Call">
                  <a href={business.phoneHref} className={`${link} tabular-nums`}>{business.phoneDisplay}</a>
                </Row>
                <Row icon={WhatsAppIcon} label="WhatsApp">
                  <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className={link}>Message us</a>
                </Row>
                <Row icon={InstagramIcon} label="Instagram">
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>{business.instagramHandle}</a>
                </Row>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={maps.directions} external variant="ink"><Navigation size={16} strokeWidth={1.5} /> Get directions</Button>
                <Button href={whatsapp('Hi Cauldron 9¾, I would like to ask about a table')} external variant="line">
                  <WhatsAppIcon size={16} /> WhatsApp us
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative h-[22rem] border border-cream/15 p-2 md:h-[30rem] lg:h-full lg:min-h-[36rem]">
              <iframe
                title="Map showing Cauldron 9¾ at CDA Market Complex, Cuttack"
                src={maps.embed}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
