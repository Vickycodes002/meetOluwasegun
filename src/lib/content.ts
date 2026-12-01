/**
 * Everything on the site comes from this file.
 * Search for "TODO" to find placeholder content that needs your real details.
 * Images live in /public/images (see public/images/README.md for the layout).
 */

export const site = {
  name: "Oluwasegun Babawale",
  shortName: "Segun",
  role: "Brand identity designer",
  // Your live address, for example "https://segunbabawale.com". Link previews
  // use it to find the share image. Leave empty until you have a domain:
  // on Vercel the site then uses the address Vercel gives the project.
  url: "https://meetsegun.vercel.app",
  description:
    "Brand identity designer. I build logos, visual systems and brand stories for companies that want to be remembered.",
  email: "oluwasegunbabawale9@gmail.com",
    // TODO: paste your Google Drive link. Share it as "Anyone with the link can view".
  resumeUrl: "https://drive.google.com/file/d/1sE37MGMXQEfDrc6zVS7MLqJIdZSphJxs/view?usp=drive_link",
  instagramUrl: "https://www.instagram.com/pexel_grafix",
  instagramHandle: "@pexel_grafix",
  socials: [
    { label: "Behance", href: "https://www.behance.net/pixell_grafix" },
    { label: "Instagram", href: "https://www.instagram.com/pexel_grafix" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/babawale-oluwasegun-aa5b63310/" },
    { label: "X", href: "https://x.com/your_design_guy" },
  ],
} as const;

export const hero = {
  hello: "Hi, I'm Segun.",
  /** Headline, one entry per line. `lime` lines take the brand colour. */
  lines: [
    { text: "Bad logos", lime: false },
    { text: "don't kill brands.", lime: false },
    { text: "Indecision", lime: true },
    { text: "does", lime: true },
  ],
  intro:
    "I'm a brand identity designer. Before I draw a single thing, I make you answer the awkward question: what does this brand actually stand for? Then I build the logo, the system and every small detail around that answer, so people remember you, trust you and come back.",
  /** Small stickers floating around the headline. */
  tag: "Brand identity designer",
  aside: "I ask \"why?\" a lot.",
  burst: "Say hello",
};

type Img = { src: string; alt: string };

export type CaseStudy = {
  sector: string;
  deliverables: string[];
  /** The brand's own colours. They theme the case study page. */
  theme: { dark: string; main: string; pop: string };
  brief: string[];
  /** One sentence that sums up the problem. It lights up word by word on scroll. */
  statement: string;
  problem: string[];
  /** The decisions that shaped the direction. Three works best. */
  decisions: { title: string; body: string }[];
  /** The full logo lockup. */
  logo: Img;
  /**
   * The logo rationale, presented as an equation: the source ideas on the
   * left, the finished symbol on the right, then what it means.
   */
  mark: {
    idea: string;
    parts: { icon: "plane" | "arrow"; name: string; meaning: string }[];
    symbol: Img;
    result: string;
    uses: string;
  };
  colors: { name: string; hex: string; role: string }[];
  typeface: { name: string; note: string; image: Img };
  /** `full` images span the page, `half` images sit two to a row. */
  gallery: (Img & { layout: "full" | "half" })[];
  closing: string[];
};

/**
 * One item in a Behance-style scroll. Boards are exported at 1920px wide.
 * Videos play by themselves, silently, when they scroll into view.
 */
export type Frame =
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "video"; src: string; poster: string; alt: string; width: number; height: number };

export type Showcase = {
  /** Page colour behind the boards, so the gaps between them never flash white. */
  background: string;
  /** Two or three short paragraphs above the boards. */
  intro: string[];
  scope: string[];
  frames: Frame[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  /** One line shown on the home page list. */
  summary: string;
  tags: string[];
  role: string;
  collaborators?: string[];
  cover: string;
  /** Paragraphs for the case study page. */
  overview: string[];
  challenge: string;
  approach: string;
  outcome: string;
  gallery: { src: string; alt: string }[];
  liveUrl?: string;
  /**
   * The project on Behance. Without a `study`, the card on the home page
   * opens Behance in a new tab and no page is generated on this site.
   * With a `study`, the card opens the on-site case study and Behance
   * becomes a "see more" link at the bottom of that page.
   */
  behanceUrl?: string;
  /** Image shown when this project's page is shared. JPG or PNG, 1200x630. */
  shareImage?: string;
  /** Full on-site case study with written sections (the older layout). */
  study?: CaseStudy;
  /** Behance-style case study: a short intro, then the boards and videos in one scroll. */
  showcase?: Showcase;
  /** Small tag on the card and page, for example "Concept" or "Own project". */
  label?: string;
};

// Only projects with a page on this site are listed. Older work lives on Behance.
export const projects: Project[] = [
  {
    slug: "kola",
    title: "Kola",
    label: "Own project",
    year: "2026",
    summary: "Naming, identity and launch campaign for a creative community with Nigerian roots.",
    tags: ["Naming", "Brand identity", "Campaign", "Motion"],
    role: "Founder and brand designer",
    cover: "/images/projects/kola/01-cover.webp",
    shareImage: "/images/projects/kola/share.jpg",
    overview: [],
    challenge: "",
    approach: "",
    outcome: "",
    gallery: [],
    showcase: {
      background: "#f7f4ee",
      intro: [
        "Kola is a global creative community with Nigerian roots, for designers, writers, filmmakers, musicians and photographers who make things and want people to make them with.",
        "The name comes from the kola nut, broken open and shared when guests arrive across West Africa. The identity runs on one idea: the huddle is us, the full stop is you. Six people leaning in form the symbol, and every line the brand writes ends on the full stop.",
      ],
      scope: ["Naming", "Brand strategy", "Visual identity", "Voice", "Launch campaign", "Merch", "Social", "Motion"],
      frames: [
      { type: "image", src: "/images/projects/kola/01-cover.webp", alt: "The kola. logo and a huddle of young creatives on the side of a building", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/02-title.webp", alt: "Kola title board", width: 1920, height: 1509 },
      { type: "image", src: "/images/projects/kola/03-overview.webp", alt: "Project overview: what Kola is and who it is for", width: 1920, height: 1125 },
      { type: "image", src: "/images/projects/kola/04-problem.webp", alt: "The problem: making things alone", width: 1920, height: 1371 },
      { type: "image", src: "/images/projects/kola/05-solution.webp", alt: "The answer: a community to make things with", width: 1920, height: 1618 },
      { type: "image", src: "/images/projects/kola/06-name.webp", alt: "Where the name comes from: the kola nut, shared when guests arrive", width: 1920, height: 1714 },
      { type: "image", src: "/images/projects/kola/07-idea.webp", alt: "The idea: the huddle is us, the full stop is you", width: 1920, height: 1714 },
      { type: "image", src: "/images/projects/kola/08-values.webp", alt: "Brand values", width: 1920, height: 2085 },
      { type: "image", src: "/images/projects/kola/09-logo.webp", alt: "The kola. logo", width: 1920, height: 1234 },
      { type: "image", src: "/images/projects/kola/10-construction.webp", alt: "How the huddle symbol is built", width: 1920, height: 1371 },
      { type: "image", src: "/images/projects/kola/11-logo-suite.webp", alt: "The logo suite: symbol, wordmark and lockups", width: 1920, height: 1755 },
      { type: "video", src: "/images/projects/kola/12-motion-logo-sting.mp4", poster: "/images/projects/kola/12-motion-logo-sting-poster.webp", alt: "Animated logo sting", width: 1400, height: 788 },
      { type: "image", src: "/images/projects/kola/13-colour.webp", alt: "Colour palette", width: 1920, height: 1536 },
      { type: "image", src: "/images/projects/kola/14-type.webp", alt: "Typography", width: 1920, height: 1371 },
      { type: "image", src: "/images/projects/kola/15-programmes.webp", alt: "Programmes and sub-brands", width: 1920, height: 2331 },
      { type: "image", src: "/images/projects/kola/16-voice.webp", alt: "Tone of voice", width: 1920, height: 1673 },
      { type: "image", src: "/images/projects/kola/17-halftone.webp", alt: "The halftone texture", width: 1920, height: 1371 },
      { type: "image", src: "/images/projects/kola/18-patterns.webp", alt: "Pattern system", width: 1920, height: 1783 },
      { type: "video", src: "/images/projects/kola/19-motion-gathering.mp4", poster: "/images/projects/kola/19-motion-gathering-poster.webp", alt: "Animation of the huddle gathering", width: 1400, height: 788 },
      { type: "image", src: "/images/projects/kola/20-photography.webp", alt: "Photography direction", width: 1920, height: 1577 },
      { type: "image", src: "/images/projects/kola/21-campaign.webp", alt: "Launch campaign", width: 1920, height: 768 },
      { type: "image", src: "/images/projects/kola/22-billboard-make-things.webp", alt: "Billboard: make things", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/23-card-grid.webp", alt: "Campaign cards in a grid", width: 1920, height: 1111 },
      { type: "image", src: "/images/projects/kola/24-billboard-good-ideas.webp", alt: "Billboard: good ideas, good company", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/25-site-hoarding.webp", alt: "Site hoarding", width: 1920, height: 828 },
      { type: "image", src: "/images/projects/kola/26-billboards.webp", alt: "A set of campaign billboards", width: 1920, height: 1600 },
      { type: "image", src: "/images/projects/kola/27-poster-wall.webp", alt: "Posters pasted on a wall", width: 1920, height: 1280 },
      { type: "video", src: "/images/projects/kola/28-posters-motion.mp4", poster: "/images/projects/kola/28-posters-motion-poster.webp", alt: "Animated campaign posters", width: 1400, height: 1044 },
      { type: "video", src: "/images/projects/kola/29-street-motion.mp4", poster: "/images/projects/kola/29-street-motion-poster.webp", alt: "Animated street poster", width: 1400, height: 1072 },
      { type: "image", src: "/images/projects/kola/30-the-big-break.webp", alt: "The Big Break programme", width: 1920, height: 1437 },
      { type: "image", src: "/images/projects/kola/31-merch.webp", alt: "Merch range", width: 1920, height: 631 },
      { type: "image", src: "/images/projects/kola/32-tee.webp", alt: "Kola t-shirt", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/33-hoodie.webp", alt: "Kola hoodie", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/34-tote-sweat.webp", alt: "Tote bag and sweatshirt", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/35-pattern-tote.webp", alt: "Patterned tote bag", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/36-prints.webp", alt: "Printed matter", width: 1920, height: 1157 },
      { type: "image", src: "/images/projects/kola/37-stickers.webp", alt: "Sticker sheet", width: 1920, height: 743 },
      { type: "image", src: "/images/projects/kola/38-business-cards.webp", alt: "Business cards", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/kola/39-stationery.webp", alt: "Stationery", width: 1920, height: 1390 },
      { type: "image", src: "/images/projects/kola/40-social.webp", alt: "Social media posts", width: 1920, height: 2307 },
      { type: "image", src: "/images/projects/kola/41-series.webp", alt: "Social post series", width: 1920, height: 1808 },
      { type: "image", src: "/images/projects/kola/42-stories.webp", alt: "Instagram stories", width: 1920, height: 830 },
      { type: "image", src: "/images/projects/kola/43-outro.webp", alt: "Closing board", width: 1920, height: 1440 },
      ],
    },
  },
  {
    slug: "nike-art-gallery",
    title: "Níkẹ́ Art Gallery",
    label: "Concept",
    year: "2026",
    summary: "An independent identity study for Níkẹ́ Art Gallery in Lagos, built on one word: colour.",
    tags: ["Brand identity", "Logo design", "Pattern system", "Motion"],
    role: "Brand designer",
    cover: "/images/projects/nike-art-gallery/01_cover.webp",
    shareImage: "/images/projects/nike-art-gallery/share.jpg",
    overview: [],
    challenge: "",
    approach: "",
    outcome: "",
    gallery: [],
    showcase: {
      background: "#f3ece0",
      intro: [
        "Níkẹ́ Art Gallery is a four-floor gallery in Lagos, full of colour, cloth, sculpture and the people who make them. This is an independent study written from my own brief. It is not commissioned by or affiliated with the gallery.",
        "The logo lets the letters of Níkẹ́ overlap like colours meeting, and a patchwork of fabric and sculpture forms carries the rest of the system, from posters and signage to billboards and social.",
      ],
      scope: ["Research", "Logo", "Colour and type", "Pattern system", "Exhibition identities", "Print and signage", "Outdoor", "Motion"],
      frames: [
      { type: "image", src: "/images/projects/nike-art-gallery/01_cover.webp", alt: "Níkẹ́ Art Gallery: cover", width: 1920, height: 1350 },
      { type: "image", src: "/images/projects/nike-art-gallery/02_overview.webp", alt: "Níkẹ́ Art Gallery: overview", width: 1920, height: 1300 },
      { type: "image", src: "/images/projects/nike-art-gallery/03_context_opener.webp", alt: "Níkẹ́ Art Gallery: context opener", width: 1920, height: 1080 },
      { type: "image", src: "/images/projects/nike-art-gallery/04_context.webp", alt: "Níkẹ́ Art Gallery: context", width: 1920, height: 1500 },
      { type: "image", src: "/images/projects/nike-art-gallery/05_founder.webp", alt: "Níkẹ́ Art Gallery: founder", width: 1920, height: 1300 },
      { type: "image", src: "/images/projects/nike-art-gallery/06_challenge.webp", alt: "Níkẹ́ Art Gallery: challenge", width: 1920, height: 1160 },
      { type: "image", src: "/images/projects/nike-art-gallery/07_audit.webp", alt: "Níkẹ́ Art Gallery: audit", width: 1920, height: 1637 },
      { type: "image", src: "/images/projects/nike-art-gallery/08_research.webp", alt: "Níkẹ́ Art Gallery: research", width: 1920, height: 1820 },
      { type: "image", src: "/images/projects/nike-art-gallery/09_insight.webp", alt: "Níkẹ́ Art Gallery: insight", width: 1920, height: 1000 },
      { type: "image", src: "/images/projects/nike-art-gallery/10_concept.webp", alt: "Níkẹ́ Art Gallery: concept", width: 1920, height: 1220 },
      { type: "image", src: "/images/projects/nike-art-gallery/11_logo_reveal.webp", alt: "Níkẹ́ Art Gallery: logo reveal", width: 1920, height: 1200 },
      { type: "image", src: "/images/projects/nike-art-gallery/12_name.webp", alt: "Níkẹ́ Art Gallery: name", width: 1920, height: 1250 },
      { type: "image", src: "/images/projects/nike-art-gallery/13_construction.webp", alt: "Níkẹ́ Art Gallery: construction", width: 1920, height: 1580 },
      { type: "image", src: "/images/projects/nike-art-gallery/14_versions.webp", alt: "Níkẹ́ Art Gallery: versions", width: 1920, height: 1700 },
      { type: "image", src: "/images/projects/nike-art-gallery/15_rules.webp", alt: "Níkẹ́ Art Gallery: rules", width: 1920, height: 1730 },
      { type: "image", src: "/images/projects/nike-art-gallery/16_typography.webp", alt: "Níkẹ́ Art Gallery: typography", width: 1920, height: 1900 },
      { type: "image", src: "/images/projects/nike-art-gallery/17_colour.webp", alt: "Níkẹ́ Art Gallery: colour", width: 1920, height: 1560 },
      { type: "image", src: "/images/projects/nike-art-gallery/18_pattern_opener.webp", alt: "Níkẹ́ Art Gallery: pattern opener", width: 1920, height: 1200 },
      { type: "image", src: "/images/projects/nike-art-gallery/19_pattern_parts.webp", alt: "Níkẹ́ Art Gallery: pattern parts", width: 1920, height: 1450 },
      { type: "image", src: "/images/projects/nike-art-gallery/20_forms.webp", alt: "Níkẹ́ Art Gallery: forms", width: 1920, height: 1780 },
      { type: "image", src: "/images/projects/nike-art-gallery/21_pattern_rules.webp", alt: "Níkẹ́ Art Gallery: pattern rules", width: 1920, height: 1260 },
      { type: "image", src: "/images/projects/nike-art-gallery/22_pattern_motion.webp", alt: "Níkẹ́ Art Gallery: pattern motion", width: 1920, height: 860 },
      { type: "video", src: "/images/projects/nike-art-gallery/m2-pattern-changing.mp4", poster: "/images/projects/nike-art-gallery/m2-pattern-changing-poster.webp", alt: "Patchwork pattern changing in place", width: 1920, height: 1080 },
      { type: "image", src: "/images/projects/nike-art-gallery/23_system.webp", alt: "Níkẹ́ Art Gallery: system", width: 1920, height: 1700 },
      { type: "image", src: "/images/projects/nike-art-gallery/23b_programme.webp", alt: "Níkẹ́ Art Gallery: programme", width: 1920, height: 3568 },
      { type: "image", src: "/images/projects/nike-art-gallery/24_system_motion.webp", alt: "Níkẹ́ Art Gallery: system motion", width: 1920, height: 900 },
      { type: "video", src: "/images/projects/nike-art-gallery/m3-exhibition-identities.mp4", poster: "/images/projects/nike-art-gallery/m3-exhibition-identities-poster.webp", alt: "Exhibition identities changing in place", width: 1080, height: 1350 },
      { type: "image", src: "/images/projects/nike-art-gallery/25_posters.webp", alt: "Níkẹ́ Art Gallery: posters", width: 1920, height: 1780 },
      { type: "image", src: "/images/projects/nike-art-gallery/26_poster_wall.webp", alt: "Níkẹ́ Art Gallery: poster wall", width: 1920, height: 1440 },
      { type: "image", src: "/images/projects/nike-art-gallery/27_applications_opener.webp", alt: "Níkẹ́ Art Gallery: applications opener", width: 1920, height: 1000 },
      { type: "image", src: "/images/projects/nike-art-gallery/28_catalogue.webp", alt: "Níkẹ́ Art Gallery: catalogue", width: 1920, height: 2370 },
      { type: "image", src: "/images/projects/nike-art-gallery/29_print_set.webp", alt: "Níkẹ́ Art Gallery: print set", width: 1920, height: 1668 },
      { type: "image", src: "/images/projects/nike-art-gallery/30_stationery.webp", alt: "Níkẹ́ Art Gallery: stationery", width: 1920, height: 1177 },
      { type: "image", src: "/images/projects/nike-art-gallery/31_tote.webp", alt: "Níkẹ́ Art Gallery: tote", width: 1920, height: 1280 },
      { type: "image", src: "/images/projects/nike-art-gallery/32_merch.webp", alt: "Níkẹ́ Art Gallery: merch", width: 1920, height: 900 },
      { type: "image", src: "/images/projects/nike-art-gallery/33_facade.webp", alt: "Níkẹ́ Art Gallery: facade", width: 1920, height: 1500 },
      { type: "image", src: "/images/projects/nike-art-gallery/34_wayfinding.webp", alt: "Níkẹ́ Art Gallery: wayfinding", width: 1920, height: 1960 },
      { type: "image", src: "/images/projects/nike-art-gallery/35_walls.webp", alt: "Níkẹ́ Art Gallery: walls", width: 1920, height: 2000 },
      { type: "image", src: "/images/projects/nike-art-gallery/37_billboards.webp", alt: "Níkẹ́ Art Gallery: billboards", width: 1920, height: 2303 },
      { type: "image", src: "/images/projects/nike-art-gallery/38_billboard_abuja.webp", alt: "Níkẹ́ Art Gallery: billboard abuja", width: 1920, height: 1280 },
      { type: "image", src: "/images/projects/nike-art-gallery/39_billboard_street.webp", alt: "Níkẹ́ Art Gallery: billboard street", width: 1920, height: 1590 },
      { type: "image", src: "/images/projects/nike-art-gallery/40_social_phones.webp", alt: "Níkẹ́ Art Gallery: social phones", width: 1920, height: 1500 },
      { type: "image", src: "/images/projects/nike-art-gallery/41_social_grid.webp", alt: "Níkẹ́ Art Gallery: social grid", width: 1920, height: 1240 },
      { type: "image", src: "/images/projects/nike-art-gallery/43_logo_motion.webp", alt: "Níkẹ́ Art Gallery: logo motion", width: 1920, height: 1560 },
      { type: "video", src: "/images/projects/nike-art-gallery/m1-logo-build.mp4", poster: "/images/projects/nike-art-gallery/m1-logo-build-poster.webp", alt: "The Níkẹ́ logo building up, colour by colour", width: 1920, height: 1080 },
      { type: "image", src: "/images/projects/nike-art-gallery/44_close.webp", alt: "Níkẹ́ Art Gallery: close", width: 1920, height: 1350 },
      ],
    },
  },
];

export const services = [
  {
    title: "Brand identity",
    body: "Strategy, logo, colour, type and the rules that hold it together. The whole thing, not a logo in a zip file.",
  },
  {
    title: "Logo design",
    body: "One clear idea, drawn properly, then tested at every size from billboard to favicon.",
  },
  {
    title: "Brand guidelines",
    body: "A guide your team and your printer can follow without calling me. (You can still call me.)",
  },
  {
    title: "Collateral and social",
    body: "Stationery, packaging, decks and social templates, so the identity survives contact with real life.",
  },
  {
    title: "Motion design",
    body: "Logo animations and moving brand moments, because your brand will spend most of its life on a screen.",
  },
];

export type MotionItem = {
  title: string;
  /** Short line next to the title, for example the kind of piece. */
  note: string;
  /** Video file in /public/motion. MP4 (H.264) or WebM. */
  src: string;
  /** Shape of the video. Defaults to "16/9". Use "9/16" for upright phone videos. */
  ratio?: "16/9" | "9/16" | "4/3" | "1/1";
  /** Optional still shown before the video loads. */
  poster?: string;
};

/**
 * Motion showcase. Each video plays by itself (silently) when it scrolls into
 * view and pauses when it leaves. Visitors turn the sound on per video.
 * To add one: drop the file in /public/motion and add an entry here.
 */
export const motion = {
  heading: "It moves.",
  intro: "Brands that refuse to sit still. They play when you arrive and stop when you leave. Hit the sound button, they were made to be heard.",
  items: [
    { title: "Montra", note: "Launch film", src: "/motion/MONTRA_Launch_Film_9x16.mp4", ratio: "9/16" },
    { title: "Vybe", note: "Launch film", src: "/motion/VYBE_Launch_Film_16x9.mp4", ratio: "16/9" },
    { title: "Rilo", note: "Launch video", src: "/motion/RILO_Launch_Video.mp4", ratio: "16/9" },
  ] as MotionItem[],
};

/** Newest first. Leave `org` empty for independent work. */
export const history = [
  {
    role: "Freelance brand designer and strategist",
    org: "",
    period: "Now",
    body: "I work with brands on identity and strategy, from the first awkward question about what they stand for to the finished system.",
  },
  {
    role: "Brand designer",
    org: "Project Climeset",
    period: "2025 - 2026",
    body: "I led the development of the company's logo and complete brand identity, creating a consistent visual language across brand touchpoints. I also produce ongoing social media graphics and collaborate with the core team to translate business objectives into clear, purposeful visual communications.",
  },
  {
    role: "Graphic designer (freelance)",
    org: "Gatehouse 28",
    period: "Jul - Nov 2025",
    body: "I designed book covers from concept to final artwork, balancing client briefs with the visual conventions of each genre. I also developed social media graphics to support digital campaigns and managed multiple design requests while meeting agreed deadlines.",
  },
];

/** "Book a call" section. The button opens Calendly in a new tab. */
export const booking = {
  url: "https://calendly.com/oluwasegunbabawale9/brand-strategy-call",
  heading: "Bring the brand. I'll bring the questions.",
  body: "Book a brand strategy call and tell me where the brand is stuck. You'll leave with a clearer idea of what it should stand for, whether or not we end up working together.",
  button: "Book a strategy call",
  aside: "Pick a time that suits you",
};

/**
 * Shown on the home page. These are the quotes that speak about design.
 * Every quote is the client's own words, unedited.
 * TODO: add quotes from brand identity clients here as you collect them,
 * and put the strongest one first.
 */
export const testimonials = [
  {
    project: "Fatal Stryke Comix",
    quote:
      "I've really enjoyed working with Segun. He's a talented designer who brings good ideas to the table and cares about the work he puts out. It's always great finding someone who understands your vision and can help you bring it to life. I'd happily recommend him to anyone looking for a creative partner.",
    name: "Tierre E. Hall",
    title: "Founder, Fatal Stryke Comix",
  },
  {
    project: "Terra Ferox",
    quote:
      "Segun did a great job with the layout, colours, and overall design for Terra Ferox. He understood the direction we wanted and brought everything together really well. I'm happy with how the work turned out.",
    name: "Christopher Cheslock",
    title: "Founder, Terra Ferox / Savage Earth",
  },
  {
    project: "Ragged Rhino",
    quote:
      "Segun has been great to work with on both design and lettering. He's creative, dependable, and understands what it takes to make a comic project come together visually. I've appreciated the collaboration and the work he's contributed to Ragged Rhino.",
    name: "Scott James",
    title: "Founder, Ragged Rhino",
  },
];

/** Not shown on the site. Kept here because it is about lettering only. */
export const letteringTestimonials = [
  {
    project: "Blood & Banter",
    quote:
      "Segun's lettering work has been a great addition to Blood & Banter. He understands how much lettering contributes to the reading experience, and I appreciate having him involved in the project.",
    name: "Chad Dingler",
    title: "Creator, Blood & Banter",
  },
];

export const about = {
  heading: "Who's behind this?",
  paragraphs: [
    "I'm Segun, and I love design the way some people love football: loudly, and with opinions. Not just branding either. Creativity and art in general have a hold on me, and I still get a small thrill every time an idea finally clicks into place.",
    "With brands, I treat design as thinking before decoration. A good identity starts with a sharp idea about who a company is. The visuals are just how that idea shows up to the party.",
    "When I'm not designing, I'm reading comics, writing, losing a boss fight I swear was unfair, or watching a movie and quietly judging the title sequence. It all finds its way back into the work. Good stories and good brands run on the same thing: knowing exactly who you are.",
  ],
  photos: [
    { src: "/images/about/about-1.webp", alt: "Segun standing outdoors in a green sweatshirt and sunglasses" },
    { src: "/images/about/about-2.webp", alt: "Segun with arms wide in front of the Untitled Designers Conference backdrop" },
    { src: "/images/about/about-3.webp", alt: "Segun at his desk, with design work open on the monitor" },
    { src: "/images/about/about-4.webp", alt: "Segun adjusting his glasses, lit in blue" },
  ],
};

/**
 * Display type is set in Imbue, which has the combining accents but not the
 * precomposed "ẹ". Splitting letters from their marks keeps names like Níkẹ́
 * in the display face with every tone mark in place.
 */
export const displayName = (s: string) => s.normalize("NFD");

/** True when the project has its own page on this site. */
export function isOnSite(p: Project) {
  return Boolean(p.study || p.showcase) || !p.behanceUrl;
}

/** Where a project card should link to. */
export function projectHref(p: Project) {
  return isOnSite(p) ? `/work/${p.slug}` : (p.behanceUrl as string);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Neighbours among projects that have a page on this site (Behance-only ones are skipped). */
export function getAdjacentProjects(slug: string) {
  const local = projects.filter(isOnSite);
  const i = local.findIndex((p) => p.slug === slug);
  return {
    prev: local[(i - 1 + local.length) % local.length],
    next: local[(i + 1) % local.length],
  };
}
