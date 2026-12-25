// Copy adapted from Chimeburst's App Store listing. The privacy policy describes what the
// app does today, so change it in the same release as anything that saves or sends data.
import { contactEmail, entity } from './legalContent';

export const appName = 'Chimeburst';

export const subtitle = 'Clap. Multiply. Burst the ring';

export const availability = 'iPhone · iOS 17+ · Coming soon to the App Store';

export const intro =
  'Two gold arms turn inside a ring. Touch a spot and they clap there, and every bead they catch multiplies. Fill the ring until it bursts, before you run out of claps.';

export const introSecondary =
  'You play with one thumb, rounds are quick, and there’s always another level.';

export const screenshots = [
  { src: '/apps/chimeburst/01-multiply.jpg', alt: 'Two gold arms clapping inside a red ring as the beads they caught multiply, on level 9' },
  { src: '/apps/chimeburst/02-burst.jpg', alt: 'The ring bursting into a shower of golden beads, on level 45' },
  { src: '/apps/chimeburst/03-prism.jpg', alt: 'A Prism bead going off, on level 76' },
  { src: '/apps/chimeburst/04-moss.jpg', alt: 'Green and pink beads in the Moss world, on level 21' },
  { src: '/apps/chimeburst/05-rush.jpg', alt: 'A level played against the clock, with two seconds left' },
  { src: '/apps/chimeburst/06-storm.jpg', alt: 'Yellow and blue beads in the Storm world, on level 75' },
] as const;

export const features = [
  {
    title: 'Seven special beads',
    points: [
      'Spare gives you a clap back',
      'Comet races round the ring and breaks into a crowd',
      'Magnet pulls every bead to your clap',
      'Prism, Spark, Breaker and Twin each change the clap in their own way',
    ],
  },
  {
    title: 'Levels that never run out',
    points: [
      'A new world every ten levels, with its own colors and its own key',
      'Each world changes the rules, and later ones mix them',
      'Some levels trade claps for a clock, and some give you only three',
    ],
  },
  {
    title: 'Nobody gets stuck',
    points: [
      'Lose a level twice and you get an extra clap, up to three',
      'Replay any level you’ve reached',
    ],
  },
  {
    title: 'Sound you can feel',
    points: [
      'Every clap has a note and a knock, and the burst has the biggest of both',
      'Plays along with your own music and respects silent mode',
      'No ads, no account and no connection needed',
    ],
  },
] as const;

/* ------------------------------------------------------------------ support */

export const supportQuestions = [
  {
    question: 'I can’t hear anything',
    answer:
      'Check that the speaker button at the top of the game is on, your iPhone isn’t in silent mode, and the volume is up.',
  },
  {
    question: 'I can’t feel the claps',
    answer: 'In your iPhone’s Settings, open Sounds & Haptics and turn on System Haptics.',
  },
  {
    question: 'I’m stuck on a level',
    answer:
      'Let the arms open wide, then clap where the beads are thickest. After every second loss you get one more clap, up to three.',
  },
  {
    question: 'Can I play an earlier level again?',
    answer: 'Yes. After a round, tap Levels, then use the arrows to pick any level you’ve reached.',
  },
  {
    question: 'I deleted the app. Can I get my levels back?',
    answer: 'Your progress lives only on your iPhone, so deleting the app deletes it too.',
  },
] as const;

/* ------------------------------------------------------------------ privacy */

/** Separate from the shared policy, which sets a minimum age of 13. Chimeburst is for everyone. */
export const privacyUpdated = 'December 25, 2026';

export const privacyIntro = `${appName} is a game made by ${entity}. It doesn’t collect any information about you.`;

export const privacySections = [
  {
    heading: 'What stays on your iPhone',
    text: 'The game remembers the furthest level you’ve reached and whether you’ve muted the sound. Both are stored on your iPhone, and we can’t see them. If you back up your iPhone, Apple may include them in the backup.',
  },
  {
    heading: 'What Chimeburst doesn’t do',
    text: 'It has no account, no ads, no analytics and no tracking. It doesn’t use the internet, and it never asks for your location, contacts, photos or microphone.',
  },
  {
    heading: 'What Apple collects',
    text: 'Apple handles the download. If you’ve chosen to share analytics with app developers in your iPhone’s settings, Apple may send us crash reports and usage totals that don’t identify you.',
  },
  {
    heading: 'If you write to us',
    text: 'We use your email address and message only to answer you, and we delete them when you ask.',
  },
  { heading: 'Deleting your data', text: 'Deleting the app deletes everything it saved.' },
  { heading: 'Children', text: 'Chimeburst collects nothing from anyone, children included.' },
  {
    heading: 'Changes',
    text: 'If this policy changes, the new version goes on this page with a new date.',
  },
] as const;

export { contactEmail, entity };
