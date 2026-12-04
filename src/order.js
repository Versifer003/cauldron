// Turns the order form into the WhatsApp message the café receives. Pure, so it's easy to test.

export const emptyRow = () => ({ category: '', item: '', qty: 1 })
export const DELIVERY = 'Home delivery'

// Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6-9.
export const normalisePhone = (raw) => {
  const d = String(raw).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(d) ? d : null
}

export function validateOrder(o) {
  const errors = {}
  if (!o.name.trim()) errors.name = 'Add your name'
  if (!normalisePhone(o.phone)) errors.phone = 'Add a 10-digit mobile number'
  if (!o.type) errors.type = 'Choose how you would like your order'
  if (o.type === DELIVERY && o.address.trim().length < 10) errors.address = 'Add your full delivery address'
  const filled = o.rows.filter((r) => r.item.trim())
  if (!filled.length) errors.rows = 'Add at least one item'
  if (filled.some((r) => !(r.qty >= 1 && r.qty <= 20))) errors.rows = 'Quantities go from 1 to 20'
  return errors
}

// "19:30" from <input type="time"> → "7:30 PM"
export const formatTime = (t) => {
  const [h, m] = t.split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return t
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

// `prices` maps "Category::Item" to a number, only for items the menu file prices.
export function buildOrderMessage(o, prices = {}) {
  const rows = o.rows.filter((r) => r.item.trim())
  let total = 0
  let allPriced = true
  const lines = rows.map((r) => {
    const price = prices[`${r.category}::${r.item.trim()}`]
    if (price == null) allPriced = false
    else total += price * r.qty
    const cat = r.category ? ` (${r.category})` : ''
    const cost = price != null ? ` · ₹${price * r.qty}` : ''
    return `• ${r.qty} × ${r.item.trim()}${cat}${cost}`
  })
  return [
    'New order from the website',
    '',
    `Name: ${o.name.trim()}`,
    `Phone: ${normalisePhone(o.phone)}`,
    `Order: ${o.type}${o.time ? `, around ${formatTime(o.time)}` : ''}`,
    ...(o.type === DELIVERY ? [`Address: ${o.address.trim().replace(/\s*\n\s*/g, ', ')}`] : []),
    '',
    'Items:',
    ...lines,
    // delivery charges aren't known to the site, so a delivery total is the items only
    ...(rows.length && allPriced ? ['', o.type === DELIVERY ? `Items total: ₹${total} (delivery charge extra)` : `Total: ₹${total}`] : []),
    ...(o.notes.trim() ? ['', `Notes: ${o.notes.trim()}`] : []),
  ].join('\n')
}
