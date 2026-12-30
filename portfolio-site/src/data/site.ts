// Site-wide placeholder content.
// Components read from here. They never hold their own text.

export interface NavItem {
  label: string;
  /** Link used on every page except home. "/#id" means a section on the home page. */
  href: string;
  /** The page this item stands for, when href is a section on the home page.
      The item is underlined on that page and on the pages inside it. */
  page?: string;
  /** false = hidden until the page exists. This prevents broken links. */
  enabled: boolean;
}

/** Dae's full name. Written once, used in the hero label, the footer and the logo's spoken label. */
const fullName = 'Dae Young Kim';

const nav: NavItem[] = [
  { label: 'Work', href: '/#work', page: '/work', enabled: true },
  { label: 'About', href: '/#about', enabled: true },
  { label: 'Play', href: '/play', enabled: true },
];

export const site = {
  title: fullName,
  /** The home page in the browser tab, in Google and in shared links. */
  homeTitle: `${fullName} · Product Designer`,
  /** The picture in LinkedIn and messages when someone shares any page. Made from launch/share-picture.html. */
  sharePicture: {
    src: '/share-picture.png',
    width: 1200,
    height: 630,
    alt: `I design tools for clarity & confidence. ${fullName}, Product Designer, with an illustrated portrait.`,
  },
  logoText: 'DK',
  /** Read by screen readers. Starts with the visible logo text. */
  logoLabel: `DK, ${fullName}, home`,
  /** Short phrase that circles the DK logo, and slides out next to it on hover. About 20–25 letters, or they touch. */
  logoPhrase: `${fullName} · Designer`,
  skipLinkText: 'Skip to content',
  menuButtonText: 'Menu',
  nav,
  /** Footer. The name is the full name, because the nav logo only shows DK. */
  footerName: fullName,
  /** The year is the year of the last build, so it updates by itself. */
  copyright: `© ${new Date().getFullYear()} ${fullName}. All rights reserved.`,
  /** Public email. It is in the footer. */
  email: 'daekimdesign@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dae-young-kim-664683107/',
  linkedinText: 'LinkedIn',
  /** Read by screen readers after a link that opens a new tab. */
  newTabText: '(opens in a new tab)',
  footerMotionLabel: 'Motion',
};

/** What Dae does, in one sentence. Used at the top of the Work page, and in Google for Home and Work. */
const positioning = 'I design tools that help people find the right information and act on it with confidence.';
/** Also a line under the home headline. */
const experience = '6+ years in product design across enterprise, fintech, and mobile.';

export const home = {
  /** For Google and shared links. */
  description: `${positioning} ${experience}`,
  /** The words on the black line of the ribbon. The role part waits for the final positioning line (fix list B1). */
  heroLabel: 'Making complexities simple.',
  /** The headline, in three lines: "I design tools for clarity & confidence." */
  heroLines: ['I design tools', 'for clarity', '& confidence.'],
  heroIntro: 'I help people find the information they need and know what to do with it.',
  // Two short lines under the intro. "6+ years" counts from Feb 2020, the same as the resume.
  heroFacts: [
    experience,
    'Based in New York. Currently designing for Capital One’s financial crime investigations platform.',
  ],
  /** The illustration from the old site, whole. Its pale blue shape (the "sky" color) is part of the picture. */
  portrait: { src: '/portrait-shape.webp', width: 800, height: 1075, alt: `Illustrated portrait of ${fullName}` },
  /** From the live home page, 2026-12-25. */
  workSummaryHeading: 'Selected Works',
  /** The button under the work rows. It opens the Work page. */
  seeAllWorkText: 'See all works',
  aboutLabel: 'About',
};

/** The button in every case study row, on the home and Work pages. It always shows. */
export const workRow = {
  openText: 'Take a look',
};

/** Links in the About section. The words of the section are in ../content/about/. */
/** The two buttons of the photo row (Carousel). */
export const carousel = {
  previousText: 'Previous',
  nextText: 'Next',
};

/** Photo tiles and their gallery (PhotoTile). */
export const photos = {
  openText: 'Open the gallery',
  /** Read by screen readers on one photo, before its name. */
  openPhotoText: 'Open photo',
  countText: 'photos',
  closeText: 'Close',
  previousText: 'Previous',
  nextText: 'Next',
  hintText: 'Hover over or tap a box to read more. Click or tap a photo to open the gallery.',
};

/** The Play page. Its other words are in ../content/play/content.md. */
export const play = {
  /** Shown in the browser tab. */
  title: 'Play',
  openProjectText: 'Open the project',
};

export const about = {
  resumeText: 'Resume',
  /** The file is in public/. To update the resume, replace the file and keep its name. This version: 2026-12-13. */
  resumeUrl: '/Dae-Young-Kim-Resume.pdf',
  /** The button above the tiles: opens every tile, or closes them again. */
  // One line above the boxes. The button (showAllText) is at the right end of the same line.
  hintText: 'Hover over or tap a box to read more.',
  showAllText: 'Expand all',
  showLessText: 'Collapse all',
};

/** Words used inside every big metric (components/ds/Metric.astro). */
export const metricText = {
  methodLabel: 'Method:',
  methodMissing: 'Method needed',
};

/** Heading and sentence from the live Design page, 2026-12-25. */
export const workPage = {
  title: 'Work',
  heroHeading: 'All Design Works 🎈️',
  heroText: positioning,
  /** Hidden on screen. Screen reader users can jump to the list with it. */
  listHeading: 'Case studies',
};

export const notFoundPage = {
  title: 'Page not found',
  heading: 'This page doesn’t exist',
  linkText: 'Go to home page',
};
