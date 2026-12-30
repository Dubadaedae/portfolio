// Case study content. It lives outside this folder, in ../content/[project]/content.md,
// so the text and images of one project stay together.
// To add a project: give its content.md the same top part as insa, then add its folder here.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { solidIconNames } from './data/icons';

const projects = ['dell-workspace-tool', 'dell-search-experience', 'insa', 'nyc-foraging-guide', 'for-your-reference', 'termed'];

export const collections = {
  // About. In ../content/about/: content.md is on the home page. more.md is not on the site.
  about: defineCollection({
    loader: glob({ base: '../content/about', pattern: 'content.md' }),
    schema: ({ image }) => z.object({
      title: z.string().optional(),
      subtitle: z.string().optional(),
      /** The big statements (IdeaRows). */
      powers: z.array(z.object({
        title: z.string(),
        text: z.string(),
        icon: z.enum(solidIconNames),
        tone: z.enum(['emerald', 'sapphire', 'amethyst', 'citrine']),
      })).default([]),
      skillsTitle: z.string().optional(),
      statement: z.string().optional(),
      photoTiles: z.array(z.object({
        title: z.string(),
        text: z.string().optional(),
        tone: z.enum(['amethyst', 'wash', 'lavender', 'paper']),
        link: z.object({ text: z.string(), href: z.url() }).optional(),
        photos: z.array(z.object({ src: image(), alt: z.string() })).min(2),
      })).default([]),
      infoTiles: z.array(z.object({
        title: z.string(),
        text: z.string().optional(),
        icon: z.enum(solidIconNames),
        tone: z.enum(['emerald', 'sapphire', 'amethyst', 'citrine', 'lavender', 'ink', 'wash', 'paper']),
        /** Short facts, shown with dashes. */
        list: z.array(z.string()).default([]),
        links: z.array(z.object({ text: z.string(), href: z.url() })).default([]),
      })).default([]),
    }),
  }),
  // The Play page. Each group is a list of pieces, in the order they show on the page and in its gallery.
  // The fields under "notShown" in the file stay off the site.
  play: defineCollection({
    loader: glob({ base: '../content/play', pattern: 'content.md' }),
    schema: ({ image }) => {
      const group = z.object({
        title: z.string(),
        pieces: z.array(z.object({ title: z.string(), kind: z.string(), image: image(), alt: z.string() })).min(1),
      });
      return z.object({
        title: z.string(),
        intro: z.string(),
        projectsTitle: z.string(),
        projects: z.array(z.object({ title: z.string(), text: z.string(), href: z.url(), image: image(), moving: image().optional(), alt: z.string() })).min(1),
        sculptures: group,
        installations: group,
      });
    },
  }),
  caseStudies: defineCollection({
    loader: glob({
      base: '../content',
      pattern: projects.map((name) => `${name}/content.md`),
      generateId: ({ entry }) => entry.split('/')[0],
    }),
    schema: ({ image }) =>
      z.object({
        label: z.string().optional(),
        intro: z.string().optional(),
        /** drawing (optional) = a small before → after drawing above the value. */
        facts: z.array(z.object({ name: z.string(), value: z.string(), drawing: z.enum(['apps', 'clues', 'talk', 'merge']).optional() })),
        cover: image(),
      }),
  }),
};
