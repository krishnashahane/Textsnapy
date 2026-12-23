import type { Settings } from '@/engine/types'

export interface Demo {
  title: string
  intro: string
  /** Shared line for every item, unless an item has its own. */
  text?: string
  focus?: string
  items: {
    name: string
    caption: string
    template: string
    text?: string
    focus?: string
    overrides?: Partial<Settings>
  }[]
}

/** One demo per tool page. Captions state only settings the demo really uses; a test checks the numbers. */
export const DEMOS: Record<string, Demo> = {
  'text-match-cut-generator': {
    title: 'One sentence, three styles',
    intro: 'The same line and the same locked word. Only the style changes.',
    text: 'The library kept every map, but only one of them showed the river.',
    focus: 'river',
    items: [
      {
        name: 'Newspaper',
        caption: 'Columns and headlines, rebuilt on every cut.',
        template: 'newspaper',
      },
      {
        name: 'Cinematic',
        caption: 'Blurred serif lines on a dark background.',
        template: 'cinematic',
      },
      {
        name: 'Minimal',
        caption: 'Plain type with nothing competing for attention.',
        template: 'minimal',
      },
    ],
  },
  'kinetic-typography-generator': {
    title: 'The same cut, three kinds of motion',
    intro: 'All three run the Motivation style at 4 cuts per second. The transition is the only difference.',
    text: 'Start before you feel ready, because momentum is built and never found.',
    focus: 'momentum',
    items: [
      {
        name: 'Punch in',
        caption: 'The frame jumps slightly larger on each cut, then settles.',
        template: 'motivation',
        overrides: { transition: 'punch', cps: 4, bgCycle: false },
      },
      {
        name: 'Shake',
        caption: 'A short camera jolt on each cut.',
        template: 'motivation',
        overrides: { transition: 'shake', cps: 4, bgCycle: false },
      },
      {
        name: 'Dip',
        caption: 'The page fades towards the background; the word stays solid.',
        template: 'motivation',
        overrides: { transition: 'dip', cps: 4, bgCycle: false },
      },
    ],
  },
  'newspaper-text-effect': {
    title: 'How cut rate changes the page',
    intro: 'The Newspaper style at two speeds. Slower cuts let you read the columns.',
    text: 'The harbour lights went out at nine, and by morning the whole town was talking about the storm.',
    focus: 'storm',
    items: [
      {
        name: '3 cuts per second',
        caption: 'Slow enough to read a headline or two.',
        template: 'newspaper',
        overrides: { cps: 3 },
      },
      {
        name: '7 cuts per second',
        caption: 'Headlines become glimpses and the word takes over.',
        template: 'newspaper',
        overrides: { cps: 7 },
      },
    ],
  },
  'documentary-text-effect': {
    title: 'Archive warmth or case-file cold',
    intro: 'One line of narration in the Documentary style, then in the darker Mystery style.',
    text: 'The last letter from the expedition was dated in spring and mentioned a second camp.',
    focus: 'expedition',
    items: [
      {
        name: 'Documentary',
        caption: 'Typewriter faces on warm paper at 5 cuts per second.',
        template: 'documentary',
        overrides: { cps: 5 },
      },
      {
        name: 'Mystery',
        caption: 'Heavier blur and a dark background at 4 cuts per second.',
        template: 'mystery',
        overrides: { cps: 4 },
      },
    ],
  },
  'text-effect-for-reels': {
    title: 'Two looks in a vertical 9:16 frame',
    intro: 'Both keep the word in the middle of the frame, away from Instagram’s caption and buttons.',
    text: 'Three small changes made this tiny kitchen feel twice the size.',
    focus: 'kitchen',
    items: [
      {
        name: 'Social captions',
        caption: 'A few bold words around the focal word.',
        template: 'social-captions',
        overrides: { aspect: '9:16', posY: 0.5 },
      },
      {
        name: 'Aesthetic',
        caption: 'Soft colours at 4 cuts per second.',
        template: 'aesthetic',
        overrides: { aspect: '9:16', posY: 0.5, cps: 4 },
      },
    ],
  },
  'text-effect-for-shorts': {
    title: 'An ending that loops',
    intro: 'The Finance style with “Finish on the word” on, then off. Watch what happens as each clip restarts.',
    text: 'Most people check the price, but almost nobody checks the fees before they sign.',
    focus: 'fees',
    items: [
      {
        name: 'Finish on the word',
        caption: 'The page clears and the word holds before the loop.',
        template: 'finance',
        overrides: { duration: 4, endHold: true },
      },
      {
        name: 'Without it',
        caption: 'Cuts run right up to the restart.',
        template: 'finance',
        overrides: { duration: 4, endHold: false },
      },
    ],
  },
  'text-animation-generator': {
    title: 'Three layouts for one line',
    intro: 'The Cinematic style with each option from the Layout tab.',
    text: 'Every journey in this film begins at the same quiet station.',
    focus: 'station',
    items: [
      {
        name: 'Page',
        caption: 'Lines of text fill the frame.',
        template: 'cinematic',
        overrides: { layout: 'page', aspect: '9:16', blur: 0 },
      },
      {
        name: 'Newspaper',
        caption: 'Headlines, columns and rules.',
        template: 'cinematic',
        overrides: { layout: 'newspaper', aspect: '9:16', blur: 0 },
      },
      {
        name: 'Caption',
        caption: 'Only a few words around the focal word.',
        template: 'cinematic',
        overrides: { layout: 'caption', aspect: '9:16', blur: 0 },
      },
    ],
  },
}
