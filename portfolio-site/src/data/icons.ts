/** Every icon on the site. They come from Tabler Icons (tabler.io/icons, MIT license), outline style.
    To add one: find its name on that site, import it here, and add it to the list.
    Show one with components/ds/Icon.astro. In the content files, pick one by its name here.
    The rules (size, line, when to use one) are in DESIGN.md, under "Icons". */
import headphones from '@tabler/icons/outline/headphones.svg?raw';
import chefHat from '@tabler/icons/outline/chef-hat.svg?raw';
import run from '@tabler/icons/outline/run.svg?raw';
import book from '@tabler/icons/outline/book.svg?raw';
import compass from '@tabler/icons/outline/compass.svg?raw';
import mapPin from '@tabler/icons/outline/map-pin.svg?raw';
import userSearch from '@tabler/icons/outline/user-search.svg?raw';
import messages from '@tabler/icons/outline/messages.svg?raw';
import pencil from '@tabler/icons/outline/pencil.svg?raw';
import school from '@tabler/icons/outline/school.svg?raw';
import sitemap from '@tabler/icons/outline/sitemap.svg?raw';
import sparkles from '@tabler/icons/outline/sparkles.svg?raw';
import users from '@tabler/icons/outline/users.svg?raw';
import x from '@tabler/icons/outline/x.svg?raw';
import chevronLeft from '@tabler/icons/outline/chevron-left.svg?raw';
import chevronRight from '@tabler/icons/outline/chevron-right.svg?raw';
import fileText from '@tabler/icons/outline/file-text.svg?raw';
import arrowRight from '@tabler/icons/outline/arrow-right.svg?raw';
import arrowUpRight from '@tabler/icons/outline/arrow-up-right.svg?raw';
import brandLinkedin from '@tabler/icons/outline/brand-linkedin.svg?raw';
import eyeSolid from '@tabler/icons/filled/eye.svg?raw';
import sparklesSolid from '@tabler/icons/filled/sparkles.svg?raw';
import schoolSolid from '@tabler/icons/filled/school.svg?raw';
import pencilSolid from '@tabler/icons/filled/pencil.svg?raw';
import messagesSolid from '@tabler/icons/filled/messages.svg?raw';
import bookSolid from '@tabler/icons/filled/book.svg?raw';
import messageSolid from '@tabler/icons/filled/message.svg?raw';
import worldSolid from '@tabler/icons/filled/world.svg?raw';
import headphonesSolid from '@tabler/icons/filled/headphones.svg?raw';
import mapPinSolid from '@tabler/icons/filled/map-pin.svg?raw';
import layoutSolid from '@tabler/icons/filled/layout.svg?raw';
import terminalSolid from '@tabler/icons/filled/terminal-2.svg?raw';

/** Keeps only the drawing, so Icon.astro controls the size, line and color. */
const lines = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>|<path stroke="none"[^>]*>|<\/svg>\s*$/g, '').trim();

export const icons = {
  // About tiles
  'map-pin': lines(mapPin),
  messages: lines(messages),
  pencil: lines(pencil),
  book: lines(book),
  school: lines(school),
  'chef-hat': lines(chefHat),
  run: lines(run),
  headphones: lines(headphones),
  // Skills
  sitemap: lines(sitemap),
  compass: lines(compass),
  users: lines(users),
  sparkles: lines(sparkles),
  'user-search': lines(userSearch),
  // Link boxes (LinkBox: Resume, LinkedIn)
  'file-text': lines(fileText),
  'brand-linkedin': lines(brandLinkedin),
  'arrow-right': lines(arrowRight),
  'arrow-up-right': lines(arrowUpRight),
  // Buttons (IconButton)
  x: lines(x),
  'chevron-left': lines(chevronLeft),
  'chevron-right': lines(chevronRight),
};
export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as [IconName, ...IconName[]];

/** Big filled icons at the bottom of a tile (components/ds/SolidIcon.astro). Not every Tabler icon has a filled version. */
export const solidIcons = {
  eye: lines(eyeSolid),
  sparkles: lines(sparklesSolid),
  school: lines(schoolSolid),
  pencil: lines(pencilSolid),
  messages: lines(messagesSolid),
  message: lines(messageSolid),
  book: lines(bookSolid),
  world: lines(worldSolid),
  headphones: lines(headphonesSolid),
  'map-pin': lines(mapPinSolid),
  layout: lines(layoutSolid),
  'terminal-2': lines(terminalSolid),
};
export type SolidIconName = keyof typeof solidIcons;
export const solidIconNames = Object.keys(solidIcons) as [SolidIconName, ...SolidIconName[]];
