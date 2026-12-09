# Liquid Glass surface inventory

The Next.js document and the standalone syllabus tracker load the same native CSS and ES module from `public/spt/liquid-glass.css` and `public/spt/liquid-glass.js`. The root layout imports the stylesheet and loads the module once across client navigation. The tracker HTML loads both files by relative URL, including when served independently. New visitors start with the dark canvas. The site honors a saved light theme, and the embedded tracker follows the host document’s theme.

## Pages and surfaces

Paths in this table are relative to `src/app/`.

| Source files | UI surfaces |
|---|---|
| `layout.tsx`, `globals.css`, `page.tsx` | Document, typography, landing hero, calls to action, feature tiles and footer |
| `auth/page.tsx`, `complete-profile/page.tsx` | Sign-in, registration, recovery, academic profile fields and status cards |
| `(app)/layout.tsx`, `(app)/loading.tsx` | Authenticated shell and loading placeholders |
| `(app)/dashboard/page.tsx` | Welcome banner, academic summary, attendance and resource tiles |
| `(app)/syllabus/page.tsx`, `(app)/syllabus/tracker/page.tsx` | Syllabus directory and account-scoped tracker iframe |
| `(app)/curriculum/page.tsx`, `(app)/curriculum/CurriculumClient.tsx` | Program and branch pills, specialization filters and semester subjects |
| `(app)/notes/page.tsx`, `(app)/notes/NotesClient.tsx` | Branch, semester, subject, unit and resource cards |
| `(app)/pyq/page.tsx` | Previous-year paper listings, year badges and paper actions |
| `(app)/library/page.tsx`, `(app)/library/LibraryClient.tsx` | Library search, scope tabs, catalog filters and book cards |
| `(app)/attendance/page.tsx`, `(app)/attendance/AttendanceClient.tsx` | Subject folders, status chips, calendar, statistics, tasks and bottom sheets |
| `(app)/calculators/page.tsx`, `(app)/compliance/page.tsx`, `(app)/profile/page.tsx` | Calculator inputs/results, policy panels, account and academic settings |
| `(app)/admin/page.tsx`, `(app)/admin/AdminClient.tsx` | Admin sections, upload and mapping controls, directory and management dialogs |

## Components and browser assets

| Location | Files and responsibility |
|---|---|
| `src/components/layout/` | `AppShell.tsx`, `Header.tsx`, `Sidebar.tsx`, `MobileNav.tsx`, `Footer.tsx` provide navigation, search trigger, profile menu, scroll frame and footer |
| `src/components/syllabus/` | `SyllabusClient.tsx` renders program switches, catalog selectors, subject headers, units and connected resources |
| `src/components/pdf/` | `FastPdfViewer.tsx` provides the reader dialog, document controls, search and load/error panels |
| `src/components/providers/` | `ThemeProvider.tsx`, `ToastProvider.tsx`, `AuthProvider.tsx`, `PerformanceMonitor.tsx` supply theme, notifications, session and performance instrumentation |
| `src/components/Context/` | `AuthProvider.jsx` contains additional auth context |
| `public/spt/` | `syllabus-tracker.html`, `syllabus-tracker.css`, `syllabus-tracker.js`, `catalog.mjs`, `model.mjs` provide the isolated `#spt-root`, command header, selectors, progress cards, unit/topic lists, task queue, reset dialog and state logic |
| `public/` | `pdf_viewer.css`, `pdf.worker.mjs`, `pdf.worker.min.mjs` support PDF rendering |
| Nonvisual JavaScript | `src/lib/syllabus/api.mjs` serves tracker state. `eslint.config.mjs` configures linting. API route handlers, database migrations and standalone backend sources have no visual surface |

## Materials and stacking

Source elements opt in with `data-liquid-glass="thin"`, `"regular"` or `"thick"`. The tiers cover controls and badges, content cards and task rows, and navigation and dialogs respectively. The isolated `--lg-*` tokens carry the material colors, optical depth and motion settings. `data-lg-segments` positions one decorative capsule behind the selected button. Forms, links and dialogs retain their own handlers.

The original shell clipped overflow on the app frame and ambient wrapper, interfering with sticky positioning. The glass stylesheet uses `overflow: clip` there and removes the frame-wide backdrop filter. Scrollable modal bodies, the sidebar’s navigation list and the PDF scroll viewport retain their own scrolling. The portal header uses stacking level 35, sidebar 45, mobile navigation 50, base modal overlay 100 and notifications 200. The attendance sheets and reader/admin overlays retain their higher local levels. The tracker command header uses level 2 inside its iframe, and its reset dialog uses the browser top layer.

The browser module observes visibility and structural changes, including controls inserted after hydration. Pointer updates are coalesced into animation frames. The effect stops on scroll, pointer exit, reduced motion or reduced transparency. Masked rims and specular overlays ignore pointer input. Offscreen materials disable backdrop filtering. Reduced transparency uses solid fills. The PDF content canvas retains its document colors.

## Verification

The Next.js production build, including TypeScript, passed. Chrome exercised the public landing page, sign-in screen and standalone tracker at 1440 × 900 and 390 × 844. A local authenticated fixture exercised the dashboard, syllabus directory, tracker mount, curriculum, notes, library, PYQ, attendance, calculators, compliance, profile and admin routes at both widths. The checks found no horizontal document overflow. The app header and tracker command header stayed visible during scrolling.

Tracker checks included checkbox changes, switching views, moving the active capsule, opening/canceling reset and observing offscreen blur removal. The fine-pointer glint responded on the landing page. With both reduced-effects preferences emulated, the tracker header reported no backdrop filter and a zero-duration transition.

In the final 120-frame scrolling sample, headless desktop Chrome reported a median and 95th-percentile frame interval of **16.7 ms** at both viewport widths. This measures animation-frame scheduling on the test Mac. Physical iPhone/Safari compositing and 120 Hz presentation were not measured.

A foreground/background pixel sample checked visible headings, labels, controls and card text against their composited backgrounds. Sampled text on the landing, auth and tracker screens exceeded 4.5:1 in both themes. The authenticated dark-theme fixture also passed the sample after correcting the header initials, curriculum badge and admin actions. These are sampled states, not an exhaustive WCAG audit of every combination of content and browser.
