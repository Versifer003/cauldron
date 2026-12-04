# Cauldron 9¾ — website

React + Vite + Tailwind CSS v4 + Motion + Lucide.

```bash
npm install
npm run dev      # local preview
npm run build    # production files in dist/
```

## Editing content

Everything you are likely to change lives in **`src/content.js`**:

- **Opening time**: set `business.opensAt` (e.g. `'12:00 PM'`). Until then the site shows "Closes at 11:00 PM · Opening time to be confirmed".
- **Menu**: add real items to each category's `items` array: `{ name, note, price }`. Until then each category says "full list coming soon".
- **Photos**: all photos are Unsplash placeholders (free licence). To use the café's own photos, put files in `public/photos/` and replace a photo's `id` with `src: '/photos/your-file.jpg'`. Keep the `alt` text accurate.
- **Gallery note**: once the gallery shows real café photos, remove the "A mood board for now…" line in `src/components/Gallery.jsx`.
- **Logo**: `public/brand/` (from the café's Instagram profile picture).

## WhatsApp ordering

- The **Order** section (`src/components/OrderForm.jsx`) builds a tidy order message and opens WhatsApp addressed to the café, ready to send. Nothing is sent until the customer presses send in WhatsApp. No server or WhatsApp Business API is involved.
- The number is `business.whatsappNumber` in `src/content.js` (country code + number, digits only). It is the café phone (confirmed).
- Order types are `business.orderTypes` (`Pickup`, `Dine-in`). Add `'Delivery'` once the café confirms it delivers.
- Once a menu category has `items` with prices, the form switches from a text box to a dropdown of those items and the message includes a total.
- The message format is tested: `npm test` (`src/order.test.js`).

## Design notes

An unslop pass (by @heydamir, CC BY 4.0) set the direction: cosy, storybook, a little mischievous; an old wizarding library after dark. Gold is the one accent and is used rarely; headings are sentence case without italic halves; the three rising bubbles from the logo are the only divider mark; handwriting appears only on the story polaroid.
