# Quick Takeoff

A mobile-first Next.js App Router project for a Melbourne-based Australian trade estimating and quantity takeoff service. Quick Takeoff prepares trade-specific takeoffs and client-ready quotes. No third-party paid service is needed to run the preview.

## Run locally

1. Install Node.js 20.9 or newer (a supported LTS release is recommended).
2. Run **npm install**, then **npm run dev** from the project directory.
3. Open **http://localhost:3000**. The site works without environment variables.
4. For a production build, run **npm run build**, then **npm start**.
5. With the server running, use **npm run test:intake**. Set **QT_TEST_URL** if the server uses a different address. **npm run typecheck** runs the TypeScript check.

For repeatable dependency installs use **npm ci**, which uses the included lockfile.

## Project tree

    quick-takeoff/
    ├── app/
    │   ├── api/quote-request/route.ts
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── Deliverables.tsx
    │   ├── FAQ.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── HomePage.tsx
    │   ├── HowItWorks.tsx
    │   ├── PlanDrawing.tsx
    │   ├── PricingSection.tsx
    │   ├── SampleMarkupPreview.tsx
    │   ├── TradeSelector.tsx
    │   └── UploadQuoteForm.tsx
    ├── lib/
    │   ├── catalog.ts
    │   ├── intake.ts
    │   ├── retention.ts
    │   └── site.ts
    ├── tests/
    │   └── intake.test.mjs
    ├── .env.example
    ├── .gitignore
    ├── next.config.ts
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    └── tsconfig.json

Next.js generates its own next-env.d.ts declaration file on first run or build.

## What works

- Trade tabs support touch, mouse and keyboard and prefill the selected trade in the form.
- The SVG drawing is original, built into the site and explicitly illustrative. Four selectable layers and a slab revision example show the difference between a quantity and the change to a quote. It is not a structural design or rates guide.
- Pricing toggles between once-off packages and retainers. Buttons carry the package choice into the form.
- The form accepts up to three PDF, PNG or JPEG plans with a combined 3 MB limit. It validates contact details, trade, package, turnaround, total size and basic file signatures in the API. A successful response explicitly says that no enquiry was sent. It does not retain files or send an email, and it returns no contact data.
- The preview file-retention notice is linked from the footer and shown before upload. Files and form details exist only in request memory for validation; it doesn’t write to storage, send notifications or create a lead. The success response returns retained: false.
- The site uses no analytics, tracking or payment scripts. Indexing is disabled by default.

## Site pages and images

The live pages are static HTML in public/studio. Page text, trades, services and image slots are in scripts/site-data.mjs. After editing, run **npm run pages** to rebuild every page and refresh the shared header and footer.

To replace a stand-in image, save the new file as public/studio/img/site/<slot>.webp (slot names and prompts are in KREA-PROMPTS.md), then run **npm run pages**. To replace a trade photo, save it as public/studio/img/site/trade-<trade-slug>.webp.

## Business details and preview on Vercel

Import this directory as a new Next.js project; the build command is **npm run build**. A protected preview is the appropriate first deployment. Use the deployment address first; connect quicktakeoff.com.au only once the business owns it. No real domain, ABN, private contact, email service or payment account was connected to this source.

Copy .env.example to .env.local to configure phone, WhatsApp, email and the ABN. WhatsApp expects international digits, for example the Australian country prefix 61 without the plus sign or mobile leading zero. The number is public business information, not a secret. If no phone number has been provided, there is no clickable phone or WhatsApp link. Set the proposed email only after the mailbox exists.

Edit the pricing, offer and trade copy in lib/catalog.ts and components/PricingSection.tsx. The displayed launch fees are 15% below the standard prices (A$195, A$395, A$795 once-off; A$690, A$1,490, A$2,800 monthly) on all six packages and retainers. Confirm GST status, retainer inclusions, promised turnaround and all trading details before opening live enquiries. “Recommended” is an editorial label, not a claim about sales. Update the amber/slate palette and global styling in app/globals.css.

## Before accepting real plans

The TODOs in UploadQuoteForm.tsx and app/api/quote-request/route.ts are intentional. This is a deployable **preview**, not a live quote intake system. Before opening it to customers:

- Add a durable request record, private storage, short-lived links, server-side access control, upload scanning, abuse controls and a documented retention/deletion policy. File signatures help catch obvious mismatches but are not a malware scan.
- Prefer direct-to-private-storage uploads for larger drawings rather than raising the serverless form body limit. Do not place customer plans in public storage or forward them in an unprotected notification.
- Send the job reference to the customer only after storage and persistence succeed. Confirm the email domain and delivery, and test retry behaviour so requests are not duplicated.
- Replace the preview privacy FAQ and submit confirmation with accurate live terms, review confidentiality and quote terms, and set NEXT_PUBLIC_INDEXABLE to true only after launch approval.
