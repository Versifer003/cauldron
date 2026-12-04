import { useMemo, useState } from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { business, menu, whatsapp } from '../content'
import { buildOrderMessage, DELIVERY, emptyRow, validateOrder } from '../order'
import { Reveal, WhatsAppIcon } from './ui'

const blank = () => ({ name: '', phone: '', type: '', time: '', address: '', notes: '', rows: [emptyRow()] })

const field = 'h-12 w-full border border-espresso/20 bg-white/70 px-4 text-base text-espresso placeholder:text-espresso/40 transition-colors duration-150 focus:border-espresso/50 focus:outline-none aria-[invalid=true]:border-[#b4232a]'
const select = `${field} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2330231e' stroke-width='1.5' stroke-opacity='.55'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E")] bg-[position:right_14px_center] bg-no-repeat pr-10`
const Label =({ htmlFor, children }) => <label htmlFor={htmlFor} className="mb-2 block text-sm text-espresso/70">{children}</label>
const Err = ({ id, children }) => (children ? <p id={id} className="mt-2 text-sm text-[#b4232a]">{children}</p> : null)

export default function OrderForm() {
  const [o, setO] = useState(blank)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  // prices only exist once real menu items with prices are added in content.js
  const prices = useMemo(() => {
    const p = {}
    menu.forEach((c) => c.items.forEach((it) => {
      const n = Number(String(it.price ?? '').replace(/[^\d.]/g, ''))
      if (n) p[`${c.plain}::${it.name}`] = n
    }))
    return p
  }, [])

  // editing a field clears its error straight away
  const clear = (k) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e))
  const set = (k, v) => { setO((s) => ({ ...s, [k]: v })); clear(k) }
  const setRow = (i, patch) => { setO((s) => ({ ...s, rows: s.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)) })); clear('rows') }

  const submit = (e) => {
    e.preventDefault()
    const errs = validateOrder(o)
    setErrors(errs)
    if (Object.keys(errs).length) {
      // focus the first field with a problem
      document.getElementById(`order-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    const url = whatsapp(buildOrderMessage(o, prices))
    const w = window.open(url, '_blank')
    if (w) w.opener = null
    setSent(url)
    // the confirmation is shorter than the form: keep it in view
    requestAnimationFrame(() => document.getElementById('order')?.scrollIntoView({ block: 'start' }))
  }

  return (
    <section id="order" className="paper-cream py-24 md:py-32" aria-labelledby="order-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal><p className="text-sm text-espresso/60">Order ahead</p></Reveal>
          <Reveal delay={0.04}>
            <h2 id="order-title" className="mt-3 font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.04] font-medium text-balance text-espresso">
              Order on WhatsApp
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ol className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed text-espresso/80">
              {[
                ['Fill in your order', 'Your name, pickup, dine-in or home delivery, and what you would like.'],
                ['WhatsApp opens with it typed out', 'Addressed to Cauldron 9¾. Check it and press send.'],
                ['The café confirms on WhatsApp', `Questions first? Call ${business.phoneDisplay}.`],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-x-3">
                  <span className="font-display text-2xl leading-none text-gold-ink tabular-nums">{i + 1}</span>
                  <span><span className="block text-espresso">{t}</span>{d}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-8" delay={0.06}>
          {sent ? (
            <div className="border border-espresso/15 bg-white/60 p-8 md:p-12" role="status">
              <WhatsAppIcon size={28} className="text-gold-ink" />
              <h3 className="mt-5 font-display text-3xl font-medium text-espresso">Your order is waiting in WhatsApp</h3>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-espresso/75">
                Press send in WhatsApp to place it. If it didn't open, use the button below.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={sent} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 bg-espresso px-6 text-[0.9375rem] font-medium text-cream transition-colors duration-150 hover:bg-night active:scale-[0.98]">
                  <WhatsAppIcon size={16} /> Open WhatsApp
                </a>
                <button type="button" onClick={() => { setO(blank()); setSent(null); setErrors({}) }} className="inline-flex h-12 items-center border border-espresso/25 px-6 text-[0.9375rem] text-espresso transition-colors duration-150 hover:bg-espresso/5">
                  Start a new order
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="border border-espresso/15 bg-white/60 p-6 md:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="order-name">Name</Label>
                  <input id="order-name" className={field} autoComplete="name" value={o.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby="order-name-err" />
                  <Err id="order-name-err">{errors.name}</Err>
                </div>
                <div>
                  <Label htmlFor="order-phone">Mobile number</Label>
                  <input id="order-phone" type="tel" inputMode="tel" className={`${field} tabular-nums`} autoComplete="tel" placeholder="98765 43210" value={o.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} aria-describedby="order-phone-err" />
                  <Err id="order-phone-err">{errors.phone}</Err>
                </div>

                <fieldset className="md:col-span-2">
                  <legend className="mb-2 text-sm text-espresso/70">How would you like it?</legend>
                  <div id="order-type" tabIndex={-1} className="grid grid-cols-3 gap-2" role="radiogroup" aria-invalid={!!errors.type}>
                    {business.orderTypes.map((t) => (
                      <label key={t} className={`flex h-12 cursor-pointer items-center justify-center border px-2 text-center text-sm leading-tight transition-colors md:text-[0.9375rem] duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold ${o.type === t ? 'border-espresso bg-espresso text-cream' : 'border-espresso/20 text-espresso hover:bg-espresso/5'}`}>
                        <input type="radio" name="type" value={t} checked={o.type === t} onChange={() => set('type', t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                  <Err>{errors.type}</Err>
                </fieldset>
                {o.type === DELIVERY && (
                  <div className="md:col-span-2">
                    <Label htmlFor="order-address">Delivery address</Label>
                    <textarea id="order-address" rows={2} className={`${field} h-auto py-3`} autoComplete="street-address" placeholder="House or flat, street, landmark, area" value={o.address} onChange={(e) => set('address', e.target.value)} aria-invalid={!!errors.address} aria-describedby="order-address-err order-address-hint" />
                    <Err id="order-address-err">{errors.address}</Err>
                    <p id="order-address-hint" className="mt-2 text-sm text-espresso/60">The café confirms the delivery area and charge on WhatsApp</p>
                  </div>
                )}
                <div>
                  <Label htmlFor="order-time">{o.type === DELIVERY ? 'Deliver around (optional)' : 'Time (optional)'}</Label>
                  <input id="order-time" type="time" className={`${field} tabular-nums`} value={o.time} onChange={(e) => set('time', e.target.value)} />
                </div>
              </div>

              <fieldset className="mt-8">
                <legend className="mb-3 text-sm text-espresso/70">Your order</legend>
                <ul id="order-rows" tabIndex={-1} className="space-y-3">
                  {o.rows.map((r, i) => {
                    const cat = menu.find((c) => c.plain === r.category)
                    return (
                      <li key={i} className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-espresso/10 pb-3 md:grid-cols-[12.5rem_1fr_auto_auto] md:border-0 md:pb-0">
                        <select aria-label={`Item ${i + 1} category`} className={`${select} col-span-3 md:col-span-1`} value={r.category} onChange={(e) => setRow(i, { category: e.target.value, item: '' })}>
                          <option value="">Category</option>
                          {menu.map((c) => <option key={c.plain} value={c.plain}>{c.plain}</option>)}
                        </select>
                        {cat?.items.length ? (
                          <select aria-label={`Item ${i + 1}`} className={select} value={r.item} onChange={(e) => setRow(i, { item: e.target.value })}>
                            <option value="">Choose an item</option>
                            {cat.items.map((it) => <option key={it.name} value={it.name}>{it.name}{it.price ? ` · ${it.price}` : ''}</option>)}
                          </select>
                        ) : (
                          <input aria-label={`Item ${i + 1}`} className={field} placeholder="What would you like?" value={r.item} onChange={(e) => setRow(i, { item: e.target.value })} />
                        )}
                        <div className="flex h-12 items-center border border-espresso/20 bg-white/70">
                          <button type="button" aria-label={`Fewer of item ${i + 1}`} onClick={() => setRow(i, { qty: Math.max(1, r.qty - 1) })} className="grid h-full w-10 place-items-center text-espresso/70 hover:text-espresso"><Minus size={16} strokeWidth={1.5} /></button>
                          <span className="w-6 text-center text-base tabular-nums" aria-live="polite" aria-label={`Quantity ${r.qty}`}>{r.qty}</span>
                          <button type="button" aria-label={`More of item ${i + 1}`} onClick={() => setRow(i, { qty: Math.min(20, r.qty + 1) })} className="grid h-full w-10 place-items-center text-espresso/70 hover:text-espresso"><Plus size={16} strokeWidth={1.5} /></button>
                        </div>
                        <button type="button" aria-label={`Remove item ${i + 1}`} disabled={o.rows.length === 1} onClick={() => set('rows', o.rows.filter((_, j) => j !== i))} className="grid h-12 w-10 place-items-center text-espresso/55 transition-colors hover:text-espresso disabled:opacity-30 md:w-12">
                          <Trash2 size={16} strokeWidth={1.5} />
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <Err>{errors.rows}</Err>
                <button type="button" onClick={() => set('rows', [...o.rows, emptyRow()])} disabled={o.rows.length >= 12} className="mt-3 inline-flex h-10 items-center gap-2 text-[0.9375rem] text-espresso/80 transition-colors hover:text-espresso disabled:opacity-40">
                  <Plus size={16} strokeWidth={1.5} /> Add another item
                </button>
              </fieldset>

              <div className="mt-6">
                <Label htmlFor="order-notes">Notes (optional)</Label>
                <textarea id="order-notes" rows={3} className={`${field} h-auto py-3`} placeholder="Less sugar, no ice, a birthday…" value={o.notes} onChange={(e) => set('notes', e.target.value)} />
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-espresso/10 pt-6 md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-espresso/60">Nothing is sent until you press send in WhatsApp</p>
                <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 bg-espresso px-6 text-[0.9375rem] font-medium text-cream transition-[background-color,transform] duration-150 hover:bg-night active:scale-[0.98]">
                  <WhatsAppIcon size={16} /> Send order on WhatsApp
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
