import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildOrderMessage, DELIVERY, formatTime, normalisePhone, validateOrder } from './order.js'

const base = { name: ' Asha ', phone: '+91 98765 43210', type: 'Pickup', time: '19:30', notes: '', address: '', rows: [{ category: 'Bun maska', item: ' Bun maska ', qty: 2 }, { category: '', item: '', qty: 1 }] }

test('phone numbers normalise to 10 digits', () => {
  assert.equal(normalisePhone('+91 98765 43210'), '9876543210')
  assert.equal(normalisePhone('09876543210'), '9876543210')
  assert.equal(normalisePhone('12345'), null)
  assert.equal(normalisePhone('5876543210'), null) // Indian mobiles start 6-9
})

test('times read as 12-hour', () => {
  assert.equal(formatTime('19:30'), '7:30 PM')
  assert.equal(formatTime('00:05'), '12:05 AM')
  assert.equal(formatTime('12:00'), '12:00 PM')
})

test('validation catches the empty form', () => {
  const e = validateOrder({ name: '', phone: '', type: '', time: '', notes: '', address: '', rows: [{ category: '', item: '', qty: 1 }] })
  assert.deepEqual(Object.keys(e).sort(), ['name', 'phone', 'rows', 'type'])
  assert.deepEqual(validateOrder(base), {})
})

test('message lists filled items only, no total when prices are unknown', () => {
  const m = buildOrderMessage(base)
  assert.match(m, /Name: Asha\n/)
  assert.match(m, /Phone: 9876543210/)
  assert.match(m, /Order: Pickup, around 7:30 PM/)
  assert.match(m, /• 2 × Bun maska \(Bun maska\)/)
  assert.equal(m.split('•').length, 2)
  assert.doesNotMatch(m, /Total/)
})

test('home delivery needs an address and puts it in the message', () => {
  const d = { ...base, type: DELIVERY }
  assert.deepEqual(Object.keys(validateOrder(d)), ['address'])
  assert.deepEqual(Object.keys(validateOrder({ ...d, address: 'Flat 2' })), ['address'])
  const ok = { ...d, address: 'Flat 2, Sai Residency\nNear College Square, Cuttack' }
  assert.deepEqual(validateOrder(ok), {})
  const m = buildOrderMessage(ok, { 'Bun maska::Bun maska': 60 })
  assert.match(m, /Order: Home delivery, around 7:30 PM\nAddress: Flat 2, Sai Residency, Near College Square, Cuttack\n/)
  assert.match(m, /Items total: ₹120 \(delivery charge extra\)/)
  // pickup never carries an address, even if one was typed before switching
  assert.doesNotMatch(buildOrderMessage({ ...ok, type: 'Pickup' }), /Address/)
})

test('total appears only when every item is priced', () => {
  const m = buildOrderMessage(base, { 'Bun maska::Bun maska': 60 })
  assert.match(m, /• 2 × Bun maska \(Bun maska\) · ₹120/)
  assert.match(m, /Total: ₹120/)
})
