# LifeThread - Blood Donation Application (Client)

LifeThread connects blood donors with people who urgently need blood. Users can register as donors, create blood requests, respond to requests, search for donors and support the platform with funding.

- **Live site:** https://blood-donation-client-dun.vercel.app
- **Server API:** https://blood-donation-server-orcin.vercel.app
- **Server repository:** https://github.com/Saqlaine-Sami/blood-donation-server

Admin credentials are provided in the assignment submission form.

## Key features
- Registration with avatar upload (ImageBB), blood group, district and upazila
- Login with persistent sessions and private routes that survive page reload
- Three roles: admin, donor and volunteer (new users are always donors)
- Donors create, edit, delete and track their requests, with status filter and pagination
- Donate to a pending request (pending, inprogress, done or canceled)
- Admin dashboard: statistics, all users (block, unblock, make volunteer, make admin), all requests
- Volunteer dashboard: view all requests and update status only
- Public donor search by blood group, district and upazila
- Funding page with Stripe test payments and a funding table
- AI chatbot for basic blood donation questions
- Responsive sidebar dashboard
- Scroll reveal animations with Framer Motion
- Download donor search results as a PDF
- Daily, weekly and monthly donation request chart on the admin and volunteer dashboard

## Technologies
Next.js (App Router), TypeScript, Tailwind CSS, DaisyUI, BetterAuth (MongoDB adapter, JWT), MongoDB, Stripe, ImageBB, Framer Motion, Recharts, jsPDF

## NPM packages
next, react, react-dom, better-auth, mongodb, @vercel/functions, react-hot-toast, tailwindcss, @tailwindcss/postcss, daisyui, framer-motion, jspdf, jspdf-autotable, recharts, typescript

District and upazila data comes from https://github.com/nuhil/bangladesh-geocode

## Run locally
1. Clone the repository and run `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values below
3. Start the server project (see the server repository), then run `npm run dev`
4. Open http://localhost:3000

## Environment variables
| Name | Purpose |
|---|---|
| MONGODB_URI | MongoDB connection string |
| DB_NAME | Database name |
| BETTER_AUTH_SECRET | Random secret for BetterAuth |
| BETTER_AUTH_URL | Public URL of this client |
| NEXT_PUBLIC_API_URL | URL of the server API |
| NEXT_PUBLIC_IMGBB_KEY | ImageBB API key |