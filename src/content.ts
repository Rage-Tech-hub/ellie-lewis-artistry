// All business facts on this page come from the client's public profiles:
//  - Website:   https://www.ellielewisartistry.com/ (contact page, portfolio nav, page titles)
//  - Instagram: https://www.instagram.com/ellielewisartistry/ (bio)
//  - TikTok:    https://www.tiktok.com/@ellielewisartistry
//  - LinkedIn:  https://www.linkedin.com/in/ellielewisartistry/
// Anything we could not verify is rendered with the <Ph> placeholder component.

import editorialEyes from "./assets/editorial-graphic-eyes.jpg";
import greenWitch from "./assets/character-green-witch.jpg";
import orangeBlush from "./assets/beauty-orange-blush.jpg";
import facePaint from "./assets/face-paint-half-face.jpg";
import filmSet from "./assets/film-set-clapperboard.jpg";
import rainbowLiner from "./assets/creative-rainbow-liner.jpg";
import mossBody from "./assets/sfx-moss-body-makeup.jpg";
import redLip from "./assets/portrait-red-lip-lake.jpg";

export const BUSINESS = {
  name: "Ellie Lewis Artistry",
  phoneDisplay: "07935 600 258",
  phoneHref: "tel:+447935600258",
  email: "ellielewisartistry@gmail.com",
  site: "https://www.ellielewisartistry.com",
  portfolio: "https://www.ellielewisartistry.com/portfolio",
  instagram: "https://www.instagram.com/ellielewisartistry/",
  tiktok: "https://www.tiktok.com/@ellielewisartistry",
  linkedin: "https://www.linkedin.com/in/ellielewisartistry/",
  facebook: "https://www.facebook.com/profile.php?id=100083101775364",
};

export type Img = { src: string; alt: string; w: number; h: number; pos?: string };

export const IMAGES: Record<string, Img> = {
  editorialEyes: {
    src: editorialEyes,
    alt: "Close-up portrait of a woman with graphic white and green eyeshadow, white liner and a deep red lip",
    w: 1000,
    h: 666,
    pos: "48% 30%",
  },
  greenWitch: {
    src: greenWitch,
    alt: "Green-skinned witch character makeup with a black pointed hat and long braids",
    w: 640,
    h: 960,
  },
  orangeBlush: {
    src: orangeBlush,
    alt: "Soft orange eyeshadow, freckles and warm blush beauty look on a woman with wavy hair",
    w: 640,
    h: 909,
  },
  facePaint: {
    src: facePaint,
    alt: "Man with a half-face design painted in blue and yellow",
    w: 520,
    h: 974,
  },
  filmSet: {
    src: filmSet,
    alt: "Performer in military costume holding a torch on a film set, with a clapperboard in the background",
    w: 640,
    h: 960,
  },
  rainbowLiner: {
    src: rainbowLiner,
    alt: "Creative makeup look with rainbow eyeshadow and bold colour across the brow and nose",
    w: 640,
    h: 709,
  },
  mossBody: {
    src: mossBody,
    alt: "Nature-inspired body makeup with moss and leaves across a person's shoulder, neck and face in a forest",
    w: 640,
    h: 960,
  },
  redLip: {
    src: redLip,
    alt: "Woman with long blonde hair and a classic red lip, photographed beside a lake",
    w: 1000,
    h: 527,
  },
};

export const SERVICES = [
  {
    title: "Fashion, editorial & beauty",
    text: "Clean skin, sharp graphic looks and polished beauty for shoots, lookbooks and special occasions.",
    img: IMAGES.orangeBlush,
    pos: "50% 25%",
  },
  {
    title: "Film, TV & media",
    text: "Hair and makeup for film, TV and media jobs, including character looks. Working on productions as a hair & makeup trainee.",
    img: IMAGES.filmSet,
    pos: "50% 30%",
  },
  {
    title: "SFX, prosthetics & casualty",
    text: "Wounds, ageing, creature looks and silicone prosthetics, made and applied by the same artist.",
    img: IMAGES.mossBody,
    pos: "60% 25%",
  },
  {
    title: "Hair, wigs & barbering",
    text: "Styling, wigs and barbering to finish a character or a screen look, so you don't need a second booking.",
    img: IMAGES.greenWitch,
    pos: "50% 30%",
  },
  {
    title: "Social media & creative looks",
    text: "Bold looks made for camera and for your feed. Open to brand and influencer partnerships.",
    img: IMAGES.rainbowLiner,
    pos: "50% 35%",
  },
];

export const GALLERY: Img[] = [
  IMAGES.editorialEyes,
  IMAGES.greenWitch,
  IMAGES.orangeBlush,
  IMAGES.facePaint,
  IMAGES.redLip,
  IMAGES.filmSet,
  IMAGES.rainbowLiner,
  IMAGES.mossBody,
];

export const CREDITS = [
  {
    title: "Silicone nose prosthetic for KSI",
    text: "Made the silicone nose prosthetic and worked on the old-age makeup change for KSI's YouTube video \"I Went Undercover In Public\".",
    href: "https://www.tiktok.com/@ellielewisartistry/video/7194121786265554182",
    cta: "Watch the behind-the-scenes",
  },
  {
    title: "Design Museum, London",
    text: "Invited by the Design Museum to a special preview of The World of Tim Burton exhibition.",
    href: BUSINESS.tiktok,
    cta: "See it on TikTok",
  },
  {
    title: "UMA Expo, Liverpool",
    text: "Demonstrated character makeup live at UMA Expo in Liverpool.",
    href: BUSINESS.tiktok,
    cta: "See it on TikTok",
  },
  {
    title: "Film & TV productions",
    text: "Working as a hair & makeup trainee on film and TV productions.",
    href: BUSINESS.linkedin,
    cta: "See the profile on LinkedIn",
  },
];

export const FAQS: { q: string; a: string; ph?: string }[] = [
  {
    q: "Do you work in London?",
    a: "Yes. I work in London and Liverpool, and I'm available across the UK. Put the location in the form and I'll confirm I can get there.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the job: how long the day is, how many people need makeup, how detailed the look is, and travel. Send your details and you'll get a written quote.",
    ph: "Add 'from £' prices here if Ellie wants to show them",
  },
  {
    q: "Can you do beauty and SFX on the same job?",
    a: "Yes. My work covers clean beauty, character makeup, SFX and prosthetics, and hair and wigs. If your shoot needs more than one of these, one booking can cover it.",
  },
  {
    q: "I'm a creator or a brand. Can we work together on content?",
    a: "Yes. I'm open to social media and influencer partnerships. Tell me your idea in the form and I'll reply.",
  },
  {
    q: "What if my date is close, or it changes later?",
    a: "Send your date as early as you can, even if it's soon. I'll tell you if I'm free.",
    ph: "Add the date-change and cancellation policy here",
  },
  {
    q: "Are you insured?",
    a: "",
    ph: "Add insurance details here. Productions often ask",
  },
  {
    q: "Can I send reference photos?",
    a: "Yes. After you send the form, reply to the email with your reference photos so I can plan the look.",
  },
];
