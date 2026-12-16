# The Safya Academy — website (Next.js)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Where things live

| What | Where |
|---|---|
| Contact details, WhatsApp, Easypaisa, Cloudinary | `src/lib/config.ts` |
| Courses, batches, fees, Early Bird deadline | `src/lib/courses.ts` |
| Scratch curriculum (Stage 1 / optional Stage 2) | `src/lib/scratchProgram.ts` |
| Pages | `src/app/**/page.tsx` |
| Scratch course page sections | `src/components/scratch/` |
| Registration form | `src/components/enroll/EnrollForm.tsx` |
| Shared styles | `src/app/globals.css` · Scratch page: `src/app/courses/scratch/scratch.css` |
| Previous static HTML site (reference only, not served) | `legacy-static/` |

Old `.html` URLs (e.g. `/courses/scratch.html`) redirect to the new routes.
