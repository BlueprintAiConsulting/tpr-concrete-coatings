# TPR Concrete Coatings — Flagship Demo & Audit Project

## Client Profile
- Business: TPR Concrete Coatings (Owner: Mark Tretter)
- Current Website: https://hiretprcc.com/
- Shop Address: 1152 Mae Street - Pmb 245, Hummelstown, PA 17036
- Phone / Email: (717) 566-4911 / mark@hireTPRcc.com
- Market: Hershey, Hummelstown, Harrisburg, Palmyra, Mechanicsburg, Camp Hill, and Lebanon (Central PA)

## Consulting Agency
- Prepared By: Blueprint AI Consulting Co.
- Website: https://blueprintaiconsultingco.com/
- Contact: CoachDrew@blueprintaiconsultingco.com / (717) 347-8749

## Live Deployments & Repo
- Live Flagship Demo (GitHub Pages): https://blueprintaiconsulting.github.io/tpr-concrete-coatings/
- GitHub Repository: https://github.com/BlueprintAiConsulting/tpr-concrete-coatings

## Project Layout
- `src/` — React + TypeScript + Vite flagship demo landing page
- `public/` — Brand media, showroom imagery, and OpenGraph social preview (`public/images/og-preview.jpg`)
- `audit/` — Blueprint AI Consulting plain-English diagnostic report HTML (`tpr-audit-report.html`), brand logos (`audit/brand/`), and PDF builder (`render-pdf.sh`)
- `TPR-Concrete-Coatings-Digital-Audit-Blueprint-AI.pdf` — Client-ready 3-page US Letter PDF audit report

## Common Commands
- `npm run dev` — Start local Vite dev server
- `npm run build` — Production build (`tsc -b && vite build`)
- `npm run deploy` — Deploy latest production build to `gh-pages`
- `./audit/render-pdf.sh` — Re-render the 3-page Blueprint branded PDF from `audit/tpr-audit-report.html`
