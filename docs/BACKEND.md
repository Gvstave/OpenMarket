# Backend contract

The frontend runs on browser storage when `VITE_API_URL` is empty. Set it to your API (for example `http://localhost:8080/api`) and the pieces below switch to the server. Everything else (products, shops, reviews, cart, orders, wanted requests) still uses browser storage and must move to the server before launch, otherwise each visitor only sees their own data.

All requests and responses are JSON. Errors return a non-2xx status with `{ "message": "..." }`. Authenticated calls send `Authorization: Bearer <token>`.

## Endpoints the frontend already calls

| Method | Path | Body | Response |
| --- | --- | --- | --- |
| POST | `/auth/register` | `role` (`buyer`/`seller`), `name`, `email`, `password`, `shopName`, `whatsapp`, `tpin` | `{ token, user }` |
| POST | `/auth/login` | `email`, `password` | `{ token, user }` |
| POST | `/auth/forgot-password` | `email` | 204. Always succeed, even if the email is unknown |
| POST | `/auth/reset-password` | `token`, `password` | 204 |
| POST | `/auth/verify-email` | `token` | 204 |
| POST | `/auth/resend-verification` | none (signed in) | 204 |
| PATCH | `/users/me` | `name` and/or `preferences` | updated `user` |
| PUT | `/users/me/password` | `currentPassword`, `newPassword` | 204 |
| DELETE | `/users/me` | none | 204 |
| POST | `/contact` | `topic`, `name`, `email`, `orderId`, `message` | 2xx |
| POST | `/reports` | `type`, `targetId`, `targetLabel`, `reason`, `details`, `reporterId` | 2xx |

`user` is `{ id, role, name, email, shopName?, preferences?, emailVerified }`. Never return the password hash or the TPIN.

## Account safety (done on the server, not in the browser)

- Hash passwords with BCrypt or Argon2. Enforce the same rule as the frontend: 8+ characters with letters and a number.
- Rate limit `/auth/login`, `/auth/register`, `/auth/forgot-password` and `/contact` (for example 5 login attempts per 15 minutes per email and per IP). Return 429 with a `message`.
- Email verification: create a random single-use token (store only its hash), expire it after 24 hours, and email a link to `https://<site>/verify-email?token=...`. Return `emailVerified: false` until used.
- Password reset: random single-use token, expire after 1 hour, email a link to `https://<site>/reset-password?token=...`. Invalidate existing sessions after a reset. Do not reveal whether an email exists.
- Store the seller TPIN encrypted (or hashed if you only need to compare it), restrict who can read it to your review staff, and never send it back to the browser.
- Check the role on every endpoint (a buyer must not reach seller endpoints). The frontend checks are only for display.
- Allow only your site's origin in CORS, serve everything over HTTPS, and send a short-lived token.
- Run bot protection (for example Cloudflare Turnstile) on sign-up and the contact form.

## Data to move to the server next

| Collection | Browser key today | Notes |
| --- | --- | --- |
| Shops | `om_shops` | `ownerId`, `name`, `whatsapp`, `logo`, `description`, `category`, `audience`, `region`. Shop names are unique |
| Products | `om_custom_products` | `ownerId`, `soldBy` (shop name), `price`, `originalPrice`, `stock` (null = not counted), `images[]` (URLs), `description`, `features[]`, `category` |
| Reviews | `om_reviews` | One per user per product, not by the product's owner. `verified` is true when the seller marked a matching order completed. Compute the average and counts on the server |
| Orders (inquiries) | `om_inquiries` | `buyerId`, `ownerId`, `items[]`, `total`, `status` (`new`, `contacted`, `completed`, `cancelled`). Only the buyer and the seller can read an order |
| Wanted requests | `om_wanted` | `authorId`, `title`, `description`, `category`, `budget`, `location`, `whatsapp`, `status`, expire after 30 days |
| Reports | `om_reports` | Show them in an admin screen so someone reviews them |

Return WhatsApp numbers only to signed-in users, as the privacy policy says.

## Images

Product photos and logos should be uploaded to Cloudinary (or S3) and only the URL stored. Set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` for direct browser uploads. Create the preset as unsigned and restrict it in Cloudinary: allowed formats, maximum file size, and a dedicated folder. For stricter control, have the server create signed uploads instead.
