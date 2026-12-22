import type { Metadata } from "next";
import type { StaticImageData } from "next/image";

import { SITE_URL } from "@/lib/site";

import CbIcon from "@/public/images/games/chess-bang/icon.png";
import CbChain from "@/public/images/games/chess-bang/1_chain.webp";
import CbBoard from "@/public/images/games/chess-bang/2_board.webp";
import CbSnowfall from "@/public/images/games/chess-bang/3_snowfall.webp";
import CbSkins from "@/public/images/games/chess-bang/4_skins.webp";
import CbModes from "@/public/images/games/chess-bang/5_modes.webp";
import CbHome from "@/public/images/games/chess-bang/6_home.webp";
import CbShare from "@/public/images/games/chess-bang/share.jpg";
import CbIntroPoster from "@/public/images/games/chess-bang/intro-poster.webp";

import MeIcon from "@/public/images/games/mystical-east/icon.png";
import MeHome from "@/public/images/games/mystical-east/1_home.webp";
import MeBlast from "@/public/images/games/mystical-east/2_blast.webp";
import MeChain from "@/public/images/games/mystical-east/3_chain.webp";
import MeSeal from "@/public/images/games/mystical-east/4_seal.webp";
import MeMirror from "@/public/images/games/mystical-east/5_mirror.webp";
import MeSets from "@/public/images/games/mystical-east/6_sets.webp";
import MeBlossom from "@/public/images/games/mystical-east/7_blossom.webp";
import MeLantern from "@/public/images/games/mystical-east/8_lantern.webp";
import MeTrailerPoster from "@/public/images/games/mystical-east/trailer-poster.webp";

import RdIcon from "@/public/images/games/ring-a-ding/icon.png";
import RdNotes from "@/public/images/games/ring-a-ding/1_notes.webp";
import RdEnsemble from "@/public/images/games/ring-a-ding/2_ensemble.webp";
import RdPartWon from "@/public/images/games/ring-a-ding/3_part_won.webp";
import RdDawn from "@/public/images/games/ring-a-ding/4_dawn.webp";
import RdDrums from "@/public/images/games/ring-a-ding/5_drums.webp";
import RdInstruments from "@/public/images/games/ring-a-ding/6_instruments.webp";
import RdSongs from "@/public/images/games/ring-a-ding/7_songs.webp";
import RdHome from "@/public/images/games/ring-a-ding/8_home.webp";
import RdIntroPoster from "@/public/images/games/ring-a-ding/intro-poster.webp";

import MsIcon from "@/public/images/games/moonswing/icon.png";
import MsSupermoon from "@/public/images/games/moonswing/01_supermoon.webp";
import MsSaturn from "@/public/images/games/moonswing/02_saturn_swing.webp";
import MsJupiter from "@/public/images/games/moonswing/03_jupiter_giant.webp";
import MsMercury from "@/public/images/games/moonswing/04_mercury_flare.webp";
import MsNeptune from "@/public/images/games/moonswing/05_neptune_eye.webp";
import MsStarMap from "@/public/images/games/moonswing/06_star_map.webp";
import MsShare from "@/public/images/games/moonswing/share.jpg";
import MsTrailerPoster from "@/public/images/games/moonswing/trailer-poster.webp";

import HmIcon from "@/public/images/apps/hello-melodica/icon.png";
import HmListen from "@/public/images/apps/hello-melodica/1_listen.webp";
import HmMarks from "@/public/images/apps/hello-melodica/2_marks.webp";
import HmResult from "@/public/images/apps/hello-melodica/3_result.webp";
import HmFixBar from "@/public/images/apps/hello-melodica/4_fix_bar.webp";
import HmLessons from "@/public/images/apps/hello-melodica/5_lessons.webp";
import HmSongs from "@/public/images/apps/hello-melodica/6_songs.webp";
import HmPlay from "@/public/images/apps/hello-melodica/7_play.webp";
import HmStart from "@/public/images/apps/hello-melodica/8_start.webp";
import HmShare from "@/public/images/apps/hello-melodica/share.jpg";
import HmIntroPoster from "@/public/images/apps/hello-melodica/intro-poster.webp";

export type Shot = { src: StaticImageData; alt: string };
export type Feature = { title: string; body: string; icon: string };
export type StoreLink = {
  label: string;
  href: string;
  /** App Store only: find the listing by bundle id while `href` has no
   *  /id… yet (see lib/store-status.ts). */
  bundleId?: string;
};
/** A headline number shown as a strip under the game hero. */
export type Stat = { value: string; label: string };

export type Game = {
  slug: string;
  /** A game (default) or an app; apps get their own section on the home
   *  page and in the footer. */
  kind?: "game" | "app";
  name: string;
  /** Short label used in nav / footer / cross-links. */
  shortName: string;
  tag: string;
  subtitle: string;
  /** One-liner for the home card. */
  short: string;
  intro: string[];
  stats: Stat[];
  features: Feature[];
  icon: StaticImageData;
  hero: Shot[];
  /** Light images blurred behind the hero as its ambient color; defaults to
   *  the hero shots. Set it when a hero shot is too dark to glow. */
  glow?: StaticImageData[];
  gallery: Shot[];
  /** Store listings; only live ones are shown (see lib/store-status.ts). */
  links: StoreLink[];
  /** Free playable web build (e.g. itch.io), shown as a "Play in browser"
   *  button beside the store links. */
  demo?: string;
  /** Leave the game off the whole site until every store link is live
   *  (see lib/store-status.ts). For a game still in review. */
  hiddenUntilLive?: boolean;
  /** Screenshots are landscape (16:9): heroes and the gallery lay them out
   *  wide instead of as phone-shaped cards. */
  landscape?: boolean;
  /** Wide link-preview image (e.g. the store feature graphic); else the
   *  trailer poster, else the icon. */
  share?: StaticImageData;
  /** schema.org applicationSubCategory; defaults to "Puzzle". */
  genre?: string;
  /** YouTube video; `vertical` for a 9:16 Short. `heading` titles its
   *  section (default "Trailer", or "See it in play" for a Short). */
  trailer?: {
    id: string;
    poster: StaticImageData;
    vertical?: boolean;
    heading?: string;
  };
};

/* Feature icons: stroked paths on a 16×16 grid (see game-detail.tsx). */
const ICON = {
  burst:
    "M8 1v2.5M8 12.5V15M1 8h2.5M12.5 8H15M3 3l1.8 1.8M11.2 11.2 13 13M13 3l-1.8 1.8M4.8 11.2 3 13M8 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  target: "M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2ZM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
  prism: "M1 8h2.5M6 5.5 8.5 8 6 10.5 3.5 8ZM8.5 8 14 3.5M8.5 8l5.5 4.5",
  steps: "M1 14h4v-4h4V6h4V2h2",
  clock: "M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2ZM8 5v3l2 2",
  grid: "M2 2h4.5v4.5H2zM9.5 2H14v4.5H9.5zM2 9.5h4.5V14H2zM9.5 9.5H14V14H9.5z",
  disc: "M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM8 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
  mountains: "M1 13.5 5.5 6l3 4.5 2-3 4.5 6Z",
  lantern:
    "M8 1v1.5M8 12v3M6 2.5h4c1.5 0 2.5 2 2.5 4.75S11.5 12 10 12H6c-1.5 0-2.5-2-2.5-4.75S4.5 2.5 6 2.5ZM3.5 7.25h9",
  music:
    "M6 12.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 0V3l8-2v9.5m0 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  leaf: "M3 13C3 6 7 3 14 2c-1 7-4 11-11 11Zm0 0 6-6",
  palette:
    "M8 1.5a6.5 6.5 0 1 0 0 13c.9 0 1.5-.6 1.5-1.4 0-1 .7-1.6 1.7-1.6h1.3c1.1 0 2-.9 2-2 0-4.4-2.9-8-6.5-8ZM5 8h.01M6.5 5h.01M10 4.8h.01",
  ring: "M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM8 8l3.5-3.5M8 1.5v1.5",
  star: "M8 1.5l1.9 4.1 4.4.5-3.3 3 .9 4.4L8 11.3l-3.9 2.2.9-4.4-3.3-3 4.4-.5Z",
  headphones:
    "M2.5 11V8a5.5 5.5 0 0 1 11 0v3M2.5 10h2v4h-2zM11.5 10h2v4h-2z",
  tap: "M6 14V5.5a1.25 1.25 0 0 1 2.5 0V9l3.5.6c.8.1 1.3.9 1.1 1.7L12.3 14M3 4.5a4 4 0 0 1 8.5 0",
  orbit:
    "M5.5 10.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5ZM7.6 6.6l3.3-2.2M13.5 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  moon: "M13 9.5A5.5 5.5 0 1 1 6.5 3a4.5 4.5 0 0 0 6.5 6.5Z",
  shield: "M8 1.5 13.5 3.5v4c0 3.5-2.4 6-5.5 7-3.1-1-5.5-3.5-5.5-7v-4Z",
  mic: "M8 1.5a2 2 0 0 1 2 2V8a2 2 0 0 1-4 0V3.5a2 2 0 0 1 2-2ZM4 7.5a4 4 0 0 0 8 0M8 11.5v3M5.5 14.5h5",
  lock: "M4 7.5h8v6.5H4ZM5.5 7.5V5a2.5 2.5 0 0 1 5 0v2.5",
  repeat: "M2.5 7V6a2.5 2.5 0 0 1 2.5-2.5h8M11 1.5l2 2-2 2M13.5 9v1a2.5 2.5 0 0 1-2.5 2.5H3M5 14.5l-2-2 2-2",
  book: "M8 3.5C6.5 2.5 4 2 1.5 2.5v10C4 12 6.5 12.5 8 13.5c1.5-1 4-1.5 6.5-1v-10C12 2 9.5 2.5 8 3.5Zm0 0v10",
  waves: "M1.5 5.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4 0M1.5 10.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4 0",
} as const;

export const games: Game[] = [
  {
    slug: "chess-bang",
    name: "Chess Bang: Bomb Puzzle",
    shortName: "Bomb Puzzle",
    tag: "Chapter one",
    subtitle: "Chain-reaction brain teaser",
    short:
      "Every chess piece is a bomb. Place them, fire one BANG, and watch the chain clear the board.",
    intro: [
      "Every chess piece is a bomb. Set them on the board, press BANG once and watch one blast set off the next until the whole board is clear.",
      "A chess puzzle game of explosive chain reactions: easy to learn, deeply satisfying to solve, and playable offline.",
    ],
    stats: [
      { value: "160+", label: "Hand-made levels" },
      { value: "5", label: "Board skins" },
      { value: "4", label: "Challenge modes" },
      { value: "1", label: "BANG per level" },
    ],
    features: [
      {
        title: "Place. Aim. BANG.",
        body: "Rook, Bishop and Queen fire rays across the board. The Knight leaps over walls; the Pawn blasts its four diagonal neighbours.",
        icon: ICON.burst,
      },
      {
        title: "One BANG per level",
        body: "Choose the bomb that goes first, then fire a single BANG. Plan the whole chain, keep your King safe, and solve with bombs to spare for three stars.",
        icon: ICON.target,
      },
      {
        title: "Mirrors, kegs, snowballs",
        body: "Mirrors bend rays and swing after every wave. Glass shatters after one bounce, prisms split a ray in two, gateways carry it across the board, and powder kegs explode a beat later.",
        icon: ICON.prism,
      },
      {
        title: "160+ hand-made levels",
        body: "Every chapter teaches a new mechanism, from the first spark to clockwork mirrors, a looking-glass finale and the new Snowfall chapter, where snowballs stop rays and roll away when a blast pushes them.",
        icon: ICON.steps,
      },
      {
        title: "Rush and Siege",
        body: "Rush: solve fresh boards before the clock runs out. Siege: no BANG button, every bomb explodes at once while targets keep marching in.",
        icon: ICON.clock,
      },
      {
        title: "Challenges: four ways to play",
        body: "Missing Piece, Pick the Trigger, Predict the Bang and Spot the Flaw — four mini games built from levels you have already cleared.",
        icon: ICON.grid,
      },
      {
        title: "Pirate, Frost and Gatsby skins",
        body: "Dress the board as a pirate deck, a frosty winter table or a Gatsby salon of marble and jade. Every skin brings its own explosions and sounds, and you can try each one free for a level. For Christmas, the Gingerbread skin is free for everyone.",
        icon: ICON.palette,
      },
    ],
    icon: CbIcon,
    hero: [
      { src: CbChain, alt: "Chess Bang: every piece is a bomb" },
      { src: CbBoard, alt: "Chess Bang: place your pieces, then BANG" },
    ],
    gallery: [
      { src: CbChain, alt: "Chess Bang: every piece is a bomb" },
      { src: CbBoard, alt: "Chess Bang: place your pieces, then BANG" },
      {
        src: CbSnowfall,
        alt: "Chess Bang: mirrors, kegs, snowballs and more in 160+ levels",
      },
      {
        src: CbSkins,
        alt: "Chess Bang skins: Classic, Gingerbread, Pirate, Frost and Gatsby",
      },
      { src: CbModes, alt: "Chess Bang: Rush, Siege and challenges" },
      { src: CbHome, alt: "Chess Bang: think at your own pace, plays offline" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/chess-bang-bomb-puzzle/id6815748598",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ziginity.chessbang",
      },
    ],
    demo: "https://ziginity.itch.io/chess-bang",
    share: CbShare,
    trailer: {
      id: "yy8YlMxCOcg",
      poster: CbIntroPoster,
      heading: "What is Chess Bang?",
    },
  },
  {
    slug: "mystical-east",
    name: "Chess Bang: The Mystical East",
    shortName: "The Mystical East",
    tag: "Chapter two",
    subtitle: "A calm xiangqi puzzle",
    short:
      "Chinese chess pieces are bombs. Set them, fire one BANG, and clear the board — in ink on rice paper.",
    intro: [
      "A calm, turn-based logic puzzle painted in ink on rice paper. Every Chinese chess (xiangqi) piece is a bomb, and its blast follows the way that piece moves.",
      "Set your bombs, choose the one that fires first, and press BANG. Each blast sets off every bomb it reaches, wave after wave, until the chain runs out. Clear every enemy piece in a single BANG, and keep your own General safe.",
    ],
    stats: [
      { value: "144", label: "Hand-made puzzles" },
      { value: "12", label: "Regions" },
      { value: "4", label: "Piece sets" },
      { value: "0", label: "Timers, ever" },
    ],
    features: [
      {
        title: "Seven pieces, seven blasts",
        body: "The Chariot burns down straight roads. The Soldier only marches forward, until it wades the river. The Horse leaps crooked paths, yet one stalk beside it holds it back. The Cannon speaks only across a screen.",
        icon: ICON.disc,
      },
      {
        title: "A journey through twelve regions",
        body: "144 hand-made puzzles, from the Ferryman's Shore to the Summit of Two Kings. Each region teaches one new idea: firecrackers, moon gates, bamboo shoots, bronze mirrors, a stream that carries bombs downstream.",
        icon: ICON.mountains,
      },
      {
        title: "The Lantern Path",
        body: "An endless road of fresh boards, one lantern for each board you clear. No timer, no rush.",
        icon: ICON.lantern,
      },
      {
        title: "Ink, paper and music",
        body: "Hand-drawn brush pieces, a warm orchestral score, and a Night Ink palette for evening play. Unlock the Wood, Porcelain and Gongbi piece sets.",
        icon: ICON.music,
      },
      {
        title: "No timers. No pressure.",
        body: "Think as long as you like. A missed chain tells you where it broke, never the answer. When you are stuck, a hint lays the winning line on the board.",
        icon: ICON.leaf,
      },
    ],
    icon: MeIcon,
    hero: [
      { src: MeBlast, alt: "The Mystical East: each blast moves like its piece" },
      { src: MeChain, alt: "The Mystical East: one BANG on the Night Ink palette" },
    ],
    glow: [MeBlast, MeIcon],
    gallery: [
      { src: MeHome, alt: "The Mystical East: every piece is a bomb" },
      { src: MeBlast, alt: "The Mystical East: each blast moves like its piece" },
      { src: MeChain, alt: "The Mystical East: one BANG, the whole board answers" },
      { src: MeSeal, alt: "The Mystical East: clear the board in one BANG" },
      { src: MeMirror, alt: "The Mystical East: bronze mirrors turn the blast" },
      { src: MeSets, alt: "The Mystical East: pieces in wood, porcelain and silk" },
      { src: MeBlossom, alt: "The Mystical East: every perfect line blossoms" },
      { src: MeLantern, alt: "The Mystical East: an endless path of lanterns" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/chess-bang-the-mystical-east/id6822012412",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ziginity.chessbang.east",
      },
    ],
    demo: "https://ziginity.itch.io/chess-bang-the-mystical-east",
    trailer: { id: "tKX95I5OoF4", poster: MeTrailerPoster, vertical: true },
  },
  {
    slug: "ring-a-ding",
    name: "Ring-a-Ding: Tap the Melody",
    shortName: "Ring-a-Ding",
    tag: "Rhythm game",
    subtitle: "Play real songs with one tap",
    short:
      "A needle circles the ring. Tap as it passes each note, and you play the next note of a melody you know.",
    intro: [
      "Tap in time and play the song. Ring-a-Ding is a relaxing rhythm game where every tap is a real note of a melody you know.",
      "A needle circles the ring. Tap anywhere as it passes each note, and you play the next note of the tune on the instrument you chose, with a band or a piano playing along. The music follows your tempo and lets you breathe at the end of each phrase, so it feels like playing, not like a test.",
    ],
    stats: [
      { value: "100+", label: "Songs" },
      { value: "11", label: "Instruments" },
      { value: "3", label: "Stars per song" },
      { value: "1", label: "Finger to play" },
    ],
    features: [
      {
        title: "Every tap is a note",
        body: "Tap anywhere as the needle passes a note, and you play the next note of the tune. The music follows your tempo, so it feels like playing, not like a test.",
        icon: ICON.ring,
      },
      {
        title: "Over 100 songs",
        body: "Calm classics, lively classics, folk songs from around the world and Christmas carols: Für Elise, Canon in D, Clair de Lune, Swan Lake, Arirang, Danny Boy, Silent Night and many more.",
        icon: ICON.music,
      },
      {
        title: "11 instruments",
        body: "Piano, synth, violin, cello, guitar, harp, flute, sax, bells, marimba and drums. Play the same song on another instrument and it becomes a new song.",
        icon: ICON.palette,
      },
      {
        title: "A real goal",
        body: "Every song is played once through, in three parts, with one star for each part. Earn a rank from D to S and come back to play it better.",
        icon: ICON.star,
      },
      {
        title: "Hear yourself play",
        body: "Your best take of each song is kept, so you can listen to it again, and share a picture of your result.",
        icon: ICON.headphones,
      },
      {
        title: "Easy to pick up",
        body: "One finger is enough. Listen to a song first if you want to learn the tune. No account needed, and you can play offline.",
        icon: ICON.tap,
      },
    ],
    icon: RdIcon,
    hero: [
      { src: RdNotes, alt: "Ring-a-Ding: tap as the needle meets each note" },
      { src: RdEnsemble, alt: "Ring-a-Ding: play the melody, the band joins in" },
    ],
    glow: [RdEnsemble, RdIcon],
    gallery: [
      { src: RdNotes, alt: "Ring-a-Ding: tap as the needle meets each note" },
      { src: RdEnsemble, alt: "Ring-a-Ding: play the melody, the band joins in" },
      { src: RdPartWon, alt: "Ring-a-Ding: a star for every part you play" },
      { src: RdDawn, alt: "Ring-a-Ding: each song plays from dusk to dawn" },
      { src: RdDrums, alt: "Ring-a-Ding: keep the beat on the drums" },
      { src: RdInstruments, alt: "Ring-a-Ding: piano, flute, harp, bells and more" },
      { src: RdSongs, alt: "Ring-a-Ding: classics, carols and folk songs" },
      { src: RdHome, alt: "Ring-a-Ding: relax and tap the melody" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/ring-a-ding-tap-the-melody/id6833725130",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ziginity.ringading",
      },
    ],
    genre: "Music",
    trailer: {
      id: "uAIMC140ElM",
      poster: RdIntroPoster,
      heading: "How to play",
    },
  },
  {
    slug: "moonswing",
    name: "Moonswing: Relight the Sun",
    shortName: "Moonswing",
    tag: "Arcade action",
    subtitle: "Swing the Moon, smash a fleet",
    short:
      "You are Earth, and your only weapon is the Moon on its tether. Swing it and smash a corrupted fleet.",
    intro: [
      "The Sun has been stolen and a corrupted fleet holds the planets. You are Earth, and your only weapon is the Moon on its tether.",
      "Steer Earth with one finger, swing the Moon in wide arcs and smash every ship in reach. An original arcade action game, playable offline.",
    ],
    stats: [
      { value: "8", label: "Worlds to relight" },
      { value: "4", label: "Power-ups" },
      { value: "3", label: "Ways to play" },
      { value: "1", label: "Finger to steer" },
    ],
    features: [
      {
        title: "Steer. Swing. Smash.",
        body: "Drag to move Earth; the Moon follows on its tether and gathers speed. Hit at full speed for a Smash: wrecks fly off and knock out the ships behind them in long chains.",
        icon: ICON.orbit,
      },
      {
        title: "Unleash the Supermoon",
        body: "Flick to fling the Moon, then fill the ring: the Moon swells five times, time slows and every touch Smashes. Catch Crescent Blades, Moonquake, Heart and Slow Time on the way.",
        icon: ICON.moon,
      },
      {
        title: "A campaign across the Solar System",
        body: "Eight worlds to relight, from Earth orbit past Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto, then the prison of the Sun.",
        icon: ICON.mountains,
      },
      {
        title: "Every world fights back",
        body: "Each world has its own hazard, its own livery on the enemy fleet and its own boss, with signature attacks and phase breaks.",
        icon: ICON.shield,
      },
      {
        title: "Bot Arena and Boss Rush",
        body: "Survive endless waves in the Bot Arena, level up and draft new powers, or face every boss you have beaten back to back.",
        icon: ICON.waves,
      },
      {
        title: "Medals, trails and records",
        body: "Earn medals, evolve your Moon and unlock new Moon trails. Beat your personal records and share a score card with friends.",
        icon: ICON.star,
      },
    ],
    icon: MsIcon,
    hero: [
      { src: MsSupermoon, alt: "Moonswing: swell the Moon, smash the fleet" },
      { src: MsJupiter, alt: "Moonswing: giant planet bosses" },
    ],
    gallery: [
      { src: MsSupermoon, alt: "Moonswing: swell the Moon, smash the fleet" },
      { src: MsSaturn, alt: "Moonswing: steer Earth, swing the Moon" },
      { src: MsJupiter, alt: "Moonswing: giant planet bosses" },
      { src: MsMercury, alt: "Moonswing: every world fights back" },
      { src: MsNeptune, alt: "Moonswing: strike when the eye opens" },
      { src: MsStarMap, alt: "Moonswing: eight worlds, then the prison of the Sun" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/moonswing-relight-the-sun/id6839904184",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ziginity.moonswing",
      },
    ],
    demo: "https://ziginity.itch.io/moonswing",
    landscape: true,
    share: MsShare,
    genre: "Arcade",
    trailer: { id: "8Ylzwb7z_hA", poster: MsTrailerPoster },
  },
  {
    slug: "hello-melodica",
    kind: "app",
    name: "Hello Melodica: Learn to Play",
    shortName: "Hello Melodica",
    tag: "Music lessons",
    subtitle: "Melodica lessons that listen",
    short:
      "Play your real melodica. The app listens through the microphone, marks every note and tells you the one thing to fix.",
    intro: [
      "Learn the melodica on your own instrument. Hello Melodica listens through your phone's microphone while you play and marks every note: right, wrong, early, late or missed. Then it tells you the one thing to fix, the way a teacher would.",
      "For teens and adults starting out, and for anyone coming back to the melodica. What the microphone hears is analysed on your phone, never uploaded or saved.",
    ],
    stats: [
      { value: "29", label: "Free lessons" },
      { value: "157", label: "Free songs" },
      { value: "7", label: "Levels" },
      { value: "7", label: "Languages" },
    ],
    features: [
      {
        title: "It hears every note",
        body: "Play a real note and see it marked at once: right, wrong, early, late or missed. Works with 32- and 37-key melodicas.",
        icon: ICON.mic,
      },
      {
        title: "Start from zero",
        body: "29 lessons in 4 levels, from your first C to whole songs. Find middle C, number your fingers, hold the melodica and breathe before the first note.",
        icon: ICON.steps,
      },
      {
        title: "Practise as with a teacher",
        body: "Learn notes waits until you play the right one. Play along counts you in and gives up to 3 stars. One bar went wrong? That bar alone, slower, until it is clean.",
        icon: ICON.repeat,
      },
      {
        title: "A songbook of 157 tunes",
        body: "Public-domain songs, every one free: Happy Birthday, Twinkle Twinkle Little Star, Jingle Bells, Silent Night, Für Elise, Ode to Joy and more.",
        icon: ICON.book,
      },
      {
        title: "More ways to play",
        body: "Play by ear, a quick note-reading game, a tuner and a long-tone warm-up. No melodica at hand? Play on the screen keys.",
        icon: ICON.music,
      },
      {
        title: "Private by design",
        body: "What the microphone hears is analysed on your phone. Your playing is never uploaded or saved. No account needed.",
        icon: ICON.lock,
      },
    ],
    icon: HmIcon,
    hero: [
      { src: HmListen, alt: "Hello Melodica: play your real melodica" },
      { src: HmResult, alt: "Hello Melodica: stars, a score and one thing to fix" },
    ],
    gallery: [
      { src: HmListen, alt: "Hello Melodica: play your real melodica" },
      { src: HmMarks, alt: "Hello Melodica: every note checked as you play" },
      { src: HmResult, alt: "Hello Melodica: stars, a score and one thing to fix" },
      { src: HmFixBar, alt: "Hello Melodica: one bar wrong? Practise just that" },
      { src: HmLessons, alt: "Hello Melodica: lessons from your first C" },
      { src: HmSongs, alt: "Hello Melodica: a songbook of well-known tunes" },
      { src: HmPlay, alt: "Hello Melodica: play by ear, read notes, tune up" },
      { src: HmStart, alt: "Hello Melodica: new to music? Start here" },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/hello-melodica-learn-to-play/id6846125575",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ziginity.hellomelodica",
      },
    ],
    landscape: true,
    share: HmShare,
    genre: "Music",
    trailer: {
      id: "eYGJth86zfw",
      poster: HmIntroPoster,
      heading: "What is Hello Melodica?",
    },
  },
];

export function getGame(slug: string): Game {
  const game = games.find((g) => g.slug === slug);
  if (!game) throw new Error(`Unknown game: ${slug}`);
  return game;
}

/** The App Store id from a game's store links, if it has one. */
export function appStoreId(game: Game): string | undefined {
  for (const link of game.links) {
    const id = link.href.match(/apps\.apple\.com\/.*\/id(\d+)/)?.[1];
    if (id) return id;
  }
}

/**
 * Page metadata for a game, including its link-preview image. Pass the game
 * with live links only, so Safari's Smart App Banner never points at a
 * listing that is not out yet.
 */
export function gameMetadata(game: Game): Metadata {
  // A tall Short poster makes a poor wide link preview; use the icon instead.
  const poster =
    game.share ?? (game.trailer?.vertical ? undefined : game.trailer?.poster);
  const appId = appStoreId(game);
  return {
    title: game.name,
    description: game.intro[0],
    alternates: { canonical: `/${game.slug}/` },
    ...(appId && { itunes: { appId } }),
    openGraph: {
      type: "website",
      siteName: "Ziginity",
      title: game.name,
      description: game.intro[0],
      url: `/${game.slug}/`,
      images: [(poster ?? game.icon).src],
    },
    twitter: { card: poster ? "summary_large_image" : "summary" },
  };
}

/**
 * schema.org MobileApplication data for a game page. Only facts we hold:
 * no price, rating or review fields, since none are published here.
 */
export function gameJsonLd(game: Game) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: game.name,
    description: game.intro[0],
    url: `${SITE_URL}/${game.slug}/`,
    image: `${SITE_URL}${game.icon.src}`,
    screenshot: game.gallery.map((shot) => `${SITE_URL}${shot.src.src}`),
    applicationCategory:
      game.kind === "app" ? "EducationalApplication" : "GameApplication",
    applicationSubCategory: game.genre ?? "Puzzle",
    operatingSystem: game.links
      .map((link) => (link.href.includes("apps.apple.com") ? "iOS" : "Android"))
      .join(", "),
    sameAs: game.links.map((link) => link.href),
    publisher: { "@type": "Organization", name: "Ziginity", url: SITE_URL },
  };
}
