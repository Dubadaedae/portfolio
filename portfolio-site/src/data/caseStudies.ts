// Case studies. Titles and descriptions 1–3 come from the live site, with grammar fixed on 2026-12-23
// (daeyoungkim.info, 2026-12-23). They still need proofreading before launch.
// 4–6 come from the live Design page on 2026-12-25, word for word.
// Each item becomes a page at /work/[slug] and a WorkRow on /work.
// Items with featured: true also appear on the home page (3 rows).

export interface CaseStudy {
  /** The page address: /work/[slug]. Same name as the content folder. Don't change it after launch: shared links would break. */
  slug: string;
  title: string;
  /** What was made and the result, one sentence per item. Two or more show as bullets; one shows as plain text. The Work rows have no separate result line. */
  summary: string[];
  /** 4:3 image for the row: a small web copy of the first image in ../content/[project]/images/.
      Leave it out to show the placeholder frame. */
  thumbnail?: { src: string; alt: string };
  /** Company and year, e.g. "Company · 2024". */
  org: string;
  /** Folder name in ../content/. The page shows its content.md. Leave it out to show the placeholder page. */
  content?: string;
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  { slug: 'dell-workspace-tool', title: 'Single Source of Truth Workspace Tool at Dell Technologies', summary: ['Cut information-gathering time by 43% in engineering labs by introducing one true workspace home.', 'Brought 20+ scattered workstations into 1 holistic platform.'], thumbnail: { src: '/work/dell-workspace-tool.webp', alt: 'Workspace dashboard with a My Tasks page, a task list and status charts' }, org: 'Company · year', content: 'dell-workspace-tool', featured: true },
  { slug: 'dell-search-experience', title: 'Search experience in manufacturing labs at Dell Technologies', summary: ['Won the team’s trust in the new platform by introducing a new search experience.', 'Turned scattered information into one organized view.'], thumbnail: { src: '/work/dell-search-experience.webp', alt: 'New search with categories and suggestions, in front of the old Project ID form' }, org: 'Company · year', content: 'dell-search-experience', featured: true },
  { slug: 'insa', title: 'Insa: Conversation assistant app', summary: ['Cofounded and designed a video conversation app from concept to launch.', 'Made to help families have more meaningful conversations.'], thumbnail: { src: '/work/insa.webp', alt: 'Insa app screens for recording a video, checking in and reading messages' }, org: 'Company · year', content: 'insa', featured: true },
  { slug: 'nyc-foraging-guide', title: 'NYC: Stuyvesant Cove Park Foraging Guide', summary: ['Re-establishing Human - Nature relationships with a little help of digital tools.'], thumbnail: { src: '/work/nyc-foraging-guide.webp', alt: 'Phone screens of the park guide: a plant page, the edible plants handbook and the park map' }, org: 'Stuyvesant Cove Park X Parsons School of Design · 2021', content: 'nyc-foraging-guide', featured: false },
  { slug: 'for-your-reference', title: 'For Your Reference', summary: ['Consolidated and centralized Art Newsletter and forum at hand.'], thumbnail: { src: '/work/for-your-reference.webp', alt: 'Two phones with the For Your Reference app: the sign-in screen and a list of art news' }, org: 'Passion Project · 2020', content: 'for-your-reference', featured: false },
  { slug: 'termed', title: 'Termed', summary: ['Game of data privacy and digital consent to bring a healthier online presence.'], thumbnail: { src: '/work/termed.webp', alt: 'Termed game screens: choosing a character, and a tip about search tracking' }, org: 'NYC media lab X Consumer Report · 2020', content: 'termed', featured: false },
];

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);

// The case study template, top to bottom.
// kind "card" = the TL;DR card. "visual" = placeholder for a future 08 Flows diagram.
export interface CaseStudySection {
  id: string;
  heading: string;
  kind: 'card' | 'text';
  visual?: string;
}

export const caseStudySections: CaseStudySection[] = [
  { id: 'tldr', heading: 'TL;DR', kind: 'card', visual: 'before -> after ribbon' },
  { id: 'context', heading: 'Context', kind: 'text' },
  { id: 'my-role', heading: 'My role', kind: 'text' },
  { id: 'decision-1', heading: 'Key decision 1', kind: 'text', visual: 'branching flow' },
  { id: 'decision-2', heading: 'Key decision 2', kind: 'text', visual: 'branching flow' },
  { id: 'decision-3', heading: 'Key decision 3', kind: 'text', visual: 'branching flow' },
  { id: 'outcome', heading: 'Outcome and how it was measured', kind: 'text', visual: 'short flow' },
  { id: 'beyond', heading: 'What changed beyond the product', kind: 'text' },
  { id: 'reflection', heading: 'Reflection', kind: 'text' },
];

export const caseStudyText = {
  bodyPlaceholder: 'Body text placeholder',
};
