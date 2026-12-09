# Dashboard design reference

Updated 8 December 2026 from the earlier project conversation in `AWS Engineer Roadmap.pdf` (pp. 119–120, 125–127). The transcript describes the preferred dark dashboard with a left sidebar, teal and purple gradients, technology/course cards and a right-hand circular progress summary. The actual screenshot pixels were not available in the retrieved extract. The colors and measurements below are proposed implementation values. Create an original AWS/DevOps learning product with its own icons and visual identity.

## Desktop layout

Use a three-area layout: a persistent 232 px sidebar, flexible curriculum/course area and a 280–310 px progress summary. On wide screens, use a responsive grid of two or three cards. At compact widths move the summary below the main header and let the course area fill the remaining space. Keep the main lesson reader spacious, with lesson navigation and an optional outline.

| Area | Content |
|---|---|
| Sidebar | Dashboard, Curriculum, Progress, Timeline, Projects, Resources and Study Book. A highlighted current section, labeled icons and accessible focus. |
| Main dashboard | Greeting or course title, the next available lesson, collapsed/expanded 16-week cards with icons, topic names, outcomes and actual progress. Provide a single Continue action and searchable curriculum. |
| Right summary | Circular overall completion, days out of 112, weeks out of 16, recorded hours, current streak and upcoming milestone. Initial metrics use actual empty state. No fabricated scores. |
| Lesson view | Week and day breadcrumb, objectives, content, lab, quiz, resources, personal notes and explicit completion control. A planned lesson displays its availability status. |

## Visual system

| Element | Proposed treatment |
|---|---|
| Main background | Deep charcoal #0B1020, surfaces #151C2D, sidebar #101626, subtle border #2A354A. |
| Highlights | Teal #2DD4BF and violet #A78BFA accents, restrained gradients on featured cards and primary controls. Use light foreground text with tested contrast. |
| Typography | System sans-serif initially, with 28–32 px dashboard heading, 20–24 px section titles, 18 px card titles, readable 16 px body and 14 px supporting text. Use monospace for commands. |
| Cards | Rounded 14–16 px corners, subtle borders, ample spacing, meaningful technology icons, progress bars with numerical labels. |
| Interaction | Visible active navigation, hover/focus styles, reduced-motion support. Cards open week overview with all seven days and content availability. |

Progress comes from persisted manual completion and recorded activities. Quiz score, practice counts and study time are displayed independently. Progress rings include accessible text and work at zero. A learner must explicitly mark a day completed. Opening any page cannot do this.

## Responsive behavior

Wide desktop: sidebar, card grid and summary alongside one another. Compact desktop/tablet: summary above or below the cards. Phone (under about 768 px): single-column cards, collapsible menu, compact progress summary and readable lesson view. Test 360, 768 and 1440 px, keyboard access, 200% zoom, contrast, persistence on reload, download visibility and focus restoration. These are planned checks; no dashboard is implemented yet.
