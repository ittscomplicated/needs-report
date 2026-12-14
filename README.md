# Needs Report

Needs Report ([needsreport.org](https://needsreport.org)) lets anyone flag a local need in under a minute, with no account. Each report appears on a live public map so governments, nonprofits and community advocates can see where help is needed most.

## Tech stack

- **Frontend:** Next.js (React), deployed on Vercel
- **Map:** Google Maps JavaScript API
- **Backend:** AWS API Gateway and AWS Lambda (Node.js)
- **Database:** AWS DynamoDB (single-table design)

## Getting started

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/ittscomplicated/needs-report.git
   cd needs-report
   npm install
   ```

2. Create your local env file:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in `.env.local` with the values shared with you privately. Never commit this file.

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000/map](http://localhost:3000/map). Turn on **Show test data** before submitting any test reports.

## Environment variables

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Map and address search |
| `NEXT_PUBLIC_API_ENDPOINT` | Submitting a report |
| `NEXT_PUBLIC_API_FETCH_ENDPOINT` | Loading reports onto the map |
| `NEXT_PUBLIC_API_ISSUE_ENDPOINT` | Top issues for a location |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Contact Us form only; optional for local work |

## Project structure

- `src/pages/reports.js`: report form
- `src/pages/map.js`: public map
- `src/pages/report-confirmation.js`: thank-you page with location stats
- `src/pages/view-reports.js`: list of reports
- `src/components/`: shared components

## Contributing

- Create a branch for each task: `<your-name>/<short-task>`
- Open a pull request and request a review; don't push to `main`
- Test on the Vercel preview link your PR creates
- Never commit keys, tokens or `.env.local`

For architecture, the data model and starter tasks, see the Contributor Guide (ask Iris for the link).