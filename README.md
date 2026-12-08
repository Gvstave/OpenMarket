# OpenMarket

A marketplace frontend built with React, Vite and Tailwind CSS. Sellers open a shop and list products. Buyers browse, search and send their order to the seller on WhatsApp. Buyers can also post what they are looking for on the Wanted board.

OpenMarket does not take payments. Payment and delivery are agreed between the buyer and the seller in WhatsApp.

## Run it

```
npm install
npm run dev
```

`npm run build` makes a production build, `npm run lint` checks the code and `npm test` runs the tests.

Copy `.env.example` to `.env` to change settings.

## How it works

- **Order on WhatsApp:** a signed-in buyer taps *Order on WhatsApp* on a product, or *Send order* in the cart (grouped by seller). The order is saved as a record (buyer: *My account > My orders*, seller: *Sell > Orders*) and WhatsApp opens with the message filled in. Sellers move each order through New, In conversation, Completed or Cancelled.
- **Wanted board:** signed-in users post a request with a budget and WhatsApp number. Sellers tap *I can supply this* to message them. Requests disappear after 30 days.
- **Reviews:** one per user per product, never by the owner. A review shows "Order confirmed by seller" when the seller marked a matching order completed. Ratings are computed from the reviews that exist.
- **Reports:** every product, shop, request and review has a Report button.

## Before you launch

1. **Backend.** Out of the box everything is stored in each visitor's browser, so a product a seller lists is not visible to anyone else. Connect the API described in [docs/BACKEND.md](docs/BACKEND.md) by setting `VITE_API_URL` and moving products, shops, orders, reviews and requests to the server.
2. **Account safety.** Email verification, password reset, login rate limiting and TPIN protection happen on the server. The frontend screens and API calls are ready; see docs/BACKEND.md for what the server must do. Until then the login lockout is only a browser-side speed bump.
3. **Image storage.** Set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`. Without them photos are shrunk and kept in the browser, which fills up after a few listings.
4. **Real listings.** The sample catalogue is off by default. `VITE_DEMO_DATA=true` loads it for development only.
5. **Legal pages.** Terms, Privacy and Buying safely are written as a starting point. Have a lawyer review them, and add your registered business name and address.
6. **Hosting.** The site needs every URL to fall back to `index.html`. `public/_redirects` covers Netlify and Cloudflare Pages and `vercel.json` covers Vercel. For nginx use `try_files $uri /index.html;`.
7. **Link previews.** Page titles and descriptions are set in the browser. WhatsApp and Facebook do not run JavaScript, so shared links show the default preview until you add server-side rendering or prerendering.

## Configuration

| What | Where |
| --- | --- |
| Currency (kwacha, `ZMW`) | `src/utils/format.js` |
| Support email, phone, location | `src/utils/contact_info.js` |
| Categories | `src/utils/category_list.js` |
| Wanted request lifetime | `src/context/wanted-context.jsx` |

## Structure

```
src/
  context/    auth, catalog, cart, reviews, orders and requests state
  services/   API / storage boundary
  pages/      one file per route
  features/   page-specific pieces (auth, search, seller, reviews, wanted, orders, legal)
  shared/     layout, sections and UI components
  utils/      formatting, filters, WhatsApp links, validation
  demo/       sample catalogue (development only)
```
