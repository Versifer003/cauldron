// Everything a non-developer may need to change lives here: copy, contact details, menu, photos.

// PHOTOS: placeholders from Unsplash (free licence, https://unsplash.com/license) until the café's own
// photos are supplied. Swap an `id` for a local file by setting `src: '/photos/your-file.jpg'` instead.
export const photo = (p, w = 1200) =>
  p.src ?? `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=${w}&q=72`
export const srcSet = (p) =>
  p.src ? undefined : [480, 800, 1200, 1800].map((w) => `${photo(p, w)} ${w}w`).join(', ')

export const business = {
  name: 'Cauldron 9¾',
  tagline: 'Where Every Sip Has a Little Magic.',
  supporting: 'Step into a world beyond the ordinary.',
  addressLines: ['CDA Market Complex', 'Behind College Square Petrol Pump', 'Municipal Colony', 'Cuttack, Odisha 753003, India'],
  phoneDisplay: '063716 77330',
  phoneHref: 'tel:+916371677330',
  // WhatsApp: country code + number, digits only. Confirmed: same as the café phone.
  whatsappNumber: '916371677330',
  instagramHandle: '@cauldron934',
  instagramUrl: 'https://www.instagram.com/cauldron934/',
  // Opening time not verified yet: set e.g. '12:00 PM' and it shows everywhere.
  opensAt: null,
  closesAt: '11:00 PM',
  // Order form choices. 'Home delivery' asks for an address (the name must match DELIVERY in src/order.js).
  orderTypes: ['Pickup', 'Dine-in', 'Home delivery'],
}

// wa.me opens WhatsApp (app or web) with the message typed in, ready to send.
export const whatsapp = (text = 'Hi Cauldron 9¾, I found you on your website and wanted to ask something') =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`

const mapQuery = 'Cauldron 9¾, CDA Market Complex, Behind College Square Petrol Pump, Municipal Colony, Cuttack, Odisha 753003'
export const maps = {
  embed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Our menu', href: '#menu' },
  { label: 'Order', href: '#order' },
  { label: 'The experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Find us', href: '#find-us' },
]

export const images = {
  hero: { id: '1728506972831-193841eb2961', alt: 'A dim old library lit by a glowing chandelier, shelves of leather-bound books' },
  story: { id: '1789719388707-9ec51717b633', alt: 'A warm café counter in front of tall wooden bookshelves' },
  storyDetail: { id: '1794035715763-63479f5272fb', alt: 'A tiny glass vial and a ring resting on a worn old book' },
}

// MENU: real drink names, ingredients and prices go in `items` once supplied, e.g.
// items: [{ name: 'Your drink', note: 'short description', price: '₹000' }]
export const menu = [
  {
    no: '01',
    magical: 'Bubbling Potions',
    plain: 'Bubble tea & boba',
    line: 'Chewy pearls, chilled teas and a few colourful surprises, shaken to order.',
    image: { id: '1558857563-b371033873b8', alt: 'A tall glass of milk tea with dark tapioca pearls at the bottom' },
    items: [],
  },
  {
    no: '02',
    magical: 'The Brewing Room',
    plain: 'Coffee & beverages',
    line: 'Hot cups for slow evenings and cold ones for warm afternoons.',
    image: { id: '1497636577773-f1231844b336', alt: 'A cappuccino with leaf latte art on a dark wooden table' },
    items: [],
  },
  {
    no: '03',
    magical: 'From the Warm Hearth',
    plain: 'Bun maska',
    line: 'Soft buns and a generous swipe of butter, the way comfort should taste.',
    image: { id: '1608100743854-decfbbea206e', alt: 'Soft bread with a thick layer of butter' },
    items: [],
  },
  {
    no: '04',
    magical: 'Sweet Enchantments',
    plain: 'Desserts & sweet treats',
    line: 'Something sweet to end on, or to begin with. We won’t tell.',
    image: { id: '1768260731727-275f15ed2556', alt: 'A slice of chocolate cake with whipped cream and a cherry' },
    items: [],
  },
]

export const experience = [
  { title: 'For the Potterheads', note: 'Every corner hides a little something', image: { id: '1794035715701-1d6f16aeb449', alt: 'Vintage apothecary bottles with handwritten labels on a wooden shelf' }, shape: 'tall' },
  { title: 'Catch-ups with friends', note: 'Save the good table', image: { id: '1760623681430-9224e69d9683', alt: 'Two friends laughing over colourful drinks at a café table' }, shape: 'wide' },
  { title: 'Bubble teas, done right', note: 'Pick a colour, any colour', image: { id: '1734770580735-796a00e42cb2', alt: 'Three layered bubble teas on a wooden counter' }, shape: 'square' },
  { title: 'Bun maska & chai-time comfort', note: 'Warm, buttery, unhurried', image: { id: '1679458219939-4f6347c55460', alt: 'Golden soft buns resting on a cloth by a window' }, shape: 'square' },
  { title: 'A small escape', note: 'From everything outside', image: { id: '1780317307778-a853511d11e7', alt: 'A cosy armchair under a warm lamp beside a coffee and cake' }, shape: 'wide' },
]

// Order matters: the 3 columns fill top to bottom, so each column gets one portrait + two landscapes.
export const gallery = [
  { id: '1767185299809-05b8de3d3f69', alt: 'Edison bulbs glowing in the dark', ratio: 'portrait' },
  { id: '1745883949374-baeba0ed57c3', alt: 'A hand holding a bubble tea against blossoms', ratio: 'landscape' },
  { id: '1550731358-491ded4af838', alt: 'Hands holding a cappuccino with latte art', ratio: 'landscape' },
  { id: '1610270066297-7b06341d2b8a', alt: 'Glowing green potion vials in a small wooden chest', ratio: 'landscape' },
  { id: '1782530707384-16f948c25edc', alt: 'A ladder against towering shelves of old books', ratio: 'portrait' },
  { id: '1722673353577-350697f89b31', alt: 'A slice of chocolate cake with a strawberry on a wooden board', ratio: 'landscape' },
  { id: '1768400777008-148b0aae6346', alt: 'Wooden café chairs in warm lamplight', ratio: 'landscape' },
  { id: '1699472816073-1420ecfdcacd', alt: 'A coffee cup and book resting on a velvet chair', ratio: 'landscape' },
  { id: '1784152633137-4ff043fc9aa9', alt: 'Worn vintage books on a dark shelf', ratio: 'portrait' },
]

// Real visitor feedback, as supplied. No names or ratings are shown on purpose.
export const testimonials = [
  'The place is actually quite small, but I really loved the vibe there.',
  'Staff behaviour is very good and food is best!',
  'Great shakes, great prices and great service!',
]
