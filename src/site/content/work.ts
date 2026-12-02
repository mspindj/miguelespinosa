// /work: the visual portfolio. Unlisted, noindex, shared by link only (Nubank, Dec 2026).
// Every figure says what it is (production capture, library composition, archive). A project
// renders only when it has media: no placeholder ever ships. Facts come from cases.ts and
// the CV; nothing here is new. No em dashes.

import bdsAppA from "@/assets/work/birdie/app-trio-a.webp";
import swingFlow from "@/assets/work/birdie/swing-flow.mp4";
import swingFlowPoster from "@/assets/work/birdie/swing-flow-poster.webp";
import bdsAppB from "@/assets/work/birdie/app-trio-b.webp";
import bdsCover from "@/assets/work/birdie/ds-cover.webp";
import bdsColorDark from "@/assets/work/birdie/ds-color-dark.webp";
import bdsColorLight from "@/assets/work/birdie/ds-color-light.webp";
import bdsType from "@/assets/work/birdie/ds-type.webp";
import bdsButton from "@/assets/work/birdie/ds-button.webp";
import bdsCheckpoint from "@/assets/work/birdie/ds-checkpoint.webp";
import bdsNav from "@/assets/work/birdie/ds-nav.webp";
import djBeforeAfter from "@/assets/cases/djspin/before-after-hero.webp";
import djGiro from "@/assets/cases/djspin/option-a-giro.webp";
import djMadrugada from "@/assets/cases/djspin/option-b-madrugada.webp";
import djHome from "@/assets/work/playground/dj-desk-s0.webp";
import djReleases from "@/assets/work/playground/dj-desk-s3.webp";
import djMobile from "@/assets/work/playground/dj-mobile-trio.webp";
import ntHome from "@/assets/work/playground/nt-desk-s0.webp";
import ntSequencer from "@/assets/work/playground/nt-sequencer-off.webp";
import ntSequencerLoop from "@/assets/work/playground/nt-sequencer.mp4";
import ntSequencerPoster from "@/assets/work/playground/nt-sequencer-poster.webp";
import ntMobile from "@/assets/work/playground/nt-mobile-trio.webp";
import ntOptions from "@/assets/work/playground/nt-options.webp";
import tpCover from "@/assets/work/tp/tp-cover.webp";
import tpIllustrations from "@/assets/work/tp/tp-illustrations.webp";
import tpColor from "@/assets/work/tp/tp-color.webp";
import tpType from "@/assets/work/tp/tp-type.webp";
import tpFields from "@/assets/work/tp/tp-fields.webp";
import tpLogin from "@/assets/work/tp/tp-login.webp";
import tpNotifications from "@/assets/work/tp/tp-notifications.webp";
import tatiLanding from "@/assets/work/tati/tati-landing.webp";
import tatiEditor from "@/assets/work/tati/tati-editor.webp";
import tatiTranslate from "@/assets/work/tati/tati-translate.webp";
import tatiPricing from "@/assets/work/tati/tati-pricing.webp";
import tatiSearch from "@/assets/work/tati/tati-search.webp";
import lnCalc from "@/assets/work/lineru/lineru-calc.webp";
import lnPlus from "@/assets/work/lineru/lineru-plus.webp";
import bbPayHero from "@/assets/work/bbva/pay-hero.webp";
import bbPayStory from "@/assets/work/bbva/pay-story.webp";
import bbFunds from "@/assets/work/bbva/funds-screens.webp";
import bbFx from "@/assets/work/bbva/fx-screens.webp";
import bbWeb from "@/assets/work/bbva/web-mobile.webp";
import bbTransfers from "@/assets/work/bbva/tr-flow.webp";

export type Role = "built" | "direction";

export const ROLE_LABEL: Record<Role, string> = {
  built: "Designed and built",
  direction: "Design direction",
};

/** What a figure is. The reviewer must never mistake a composition for a shipped screen. */
export type Source = "production" | "library" | "archive" | "exploration";

export const SOURCE_LABEL: Record<Source, string> = {
  production: "Production",
  library: "Library composition",
  archive: "Archive",
  exploration: "Exploration",
};

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  source: Source;
  /** wide: full media column. half: two per row on desktop. */
  span?: "wide" | "half";
  /** Dark UI reads better on ink. */
  tone?: "ink" | "paper";
  /** Silent loop shown in place of the image; `src` is its poster. Plays only while motion is on. */
  video?: string;
};

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  years: string;
  title: string;
  org: string;
  role: Role;
  position: string;
  lede: string;
  context: string;
  problem: string;
  decisions: string[];
  team: string;
  results: Metric[];
  resultsNote?: string;
  credits?: string;
  record?: { id: string; slug: string };
  links?: { label: string; href: string }[];
  media: Media[];
  /** Kept off the page until its media and credits are final. */
  hidden?: boolean;
};

export const projects: Project[] = [
  {
    slug: "birdie-club",
    years: "2025 – 2026",
    title: "The Birdie Club",
    org: "Maito Agency, own product",
    role: "built",
    position: "Co-founder & Head of Product Design",
    lede: "An AI golf coaching app for amateurs aged 40 to 60+, built around one coach's method. I designed it and shipped it with no engineering team.",
    context:
      "A golf instructor with 70K+ followers could not coach more people one by one. The app gives his students swing analysis, a coaching memory and an academy, on the phone, on the course.",
    problem:
      "The model's output is probabilistic and coaching is not. And the audience is golfers aged 40 to 60+, in the sun, often wearing a glove: a generic AI chat in a dark app with small type would fail them twice.",
    decisions: [
      "Ran five moderated sessions with members against four written hypotheses. Three came back false or half true, and I put the AI coach on hold in favor of five cheaper fixes members asked for.",
      "Structured the AI analysis around the coach's own checkpoints, and every result says in words what to fix. The score never appears without that sentence.",
      "Rebuilt the design system from production code after three versions of it contradicted each other: one tokens file, dark and light modes, every text pair measured for contrast.",
      "Nothing a member taps is under 48 px, and no reading text is under 16 px. A ratchet in CI keeps the old sizes from coming back.",
      "Activation in one click for 1,862 existing students, and an iOS web app instead of the App Store.",
    ],
    team: "The coach as domain owner, and me on product, design and the AI-assisted build.",
    results: [
      { value: "195+", label: "Paying members, Sep 25, 2026" },
      { value: "0", label: "Critical failures at launch" },
      { value: "69 → 0", label: "Elements failing WCAG in axe, Nov 2026" },
    ],
    credits: "Design system documented in Figma in Dec 2026 from the code that shipped in Sep 2026.",
    record: { id: "DR-004", slug: "birdie-club" },
    links: [
      { label: "Research notes: five members, four hypotheses", href: "/insights/five-members-four-hypotheses" },
      { label: "Figma library (password sent with my application)", href: "https://www.figma.com/design/TrnWi4J9un74Ck1VrTJ1Nx" },
    ],
    media: [
      {
        src: bdsAppA,
        alt: "The Birdie Club app on an iPhone, three screens: the home with the Analizar mi swing button and the next live call, a swing analysis scored 65 out of 100 with 5 points to fix and the coach's note, and the checkpoint list with Top del Backswing open and marked Corregir.",
        width: 2489,
        height: 1733,
        caption: "Home, analysis result and an open checkpoint. The live app on iPhone, Dec 2026",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: swingFlowPoster,
        video: swingFlow,
        alt: "Side by side: my drive, filmed from behind on a driving range and looping, and the Birdie Club app on iPhone analyzing it: the four questions, the wait, a score of 72 out of 100 with three points to fix, and an open checkpoint that says in words what to fix.",
        width: 2400,
        height: 1500,
        caption: "One real swing through the live app. I sped up the questions and cut the wait to two seconds",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: bdsAppB,
        alt: "Three more screens of the app: a guide before recording a swing with distance, angle, lens and quality, the academy with lessons in phases, and the rounds screen with score, fairways and greens in regulation.",
        width: 2489,
        height: 1733,
        caption: "Before recording, the academy and rounds",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: bdsCover,
        alt: "The Birdie Club design system cover: the Analizar screen in dark and light mode, built only from library components: score ring, checkpoint rows, a primary button and the bottom navigation.",
        width: 3176,
        height: 1774,
        caption: "One screen, two modes, built only from library instances",
        source: "library",
        span: "wide",
        tone: "ink",
      },
      {
        src: bdsColorDark,
        alt: "Semantic color tokens in dark mode, grouped as background, text, border, action, brand, state and focus.",
        width: 1360,
        height: 2364,
        caption: "Semantic color, dark (default)",
        source: "library",
        span: "half",
        tone: "ink",
      },
      {
        src: bdsColorLight,
        alt: "The same semantic color tokens in light mode, used on the join and plans pages.",
        width: 1360,
        height: 2364,
        caption: "Same names, light mode (/join, /planes)",
        source: "library",
        span: "half",
        tone: "paper",
      },
      {
        src: bdsType,
        alt: "Type scale in Oswald and Poppins with sizes and line heights, and three touch target sizes: 48, 56 and 64 px.",
        width: 1440,
        height: 1570,
        caption: "Type scale and touch targets",
        source: "library",
        span: "half",
        tone: "ink",
      },
      {
        src: bdsCheckpoint,
        alt: "Three swing checkpoints in use: Postura marked Bien, Bajada marked Revisar, and Grip marked Corregir and open, with the note Muñeca muy abierta.",
        width: 975,
        height: 830,
        caption: "Checkpoint row: the state in words, never color alone",
        source: "library",
        span: "half",
        tone: "ink",
      },
      {
        src: bdsButton,
        alt: "Button component: six styles in three heights, 48, 56 and 64 px.",
        width: 1640,
        height: 1232,
        caption: "Button: six styles, three touch heights",
        source: "library",
        span: "half",
        tone: "ink",
      },
      {
        src: bdsNav,
        alt: "Bottom navigation with five tabs in every active state, for full members and for free members with locks on three tabs.",
        width: 1768,
        height: 1024,
        caption: "Bottom navigation, full and free access",
        source: "library",
        span: "half",
        tone: "ink",
      },
    ],
  },
  {
    slug: "tati",
    years: "2025 – 2026",
    title: "Tati",
    org: "Maito Agency, own product",
    role: "built",
    position: "Co-founder & Head of Product Design",
    lede: "AI translation for professional work, where a wrong output has legal consequences.",
    context:
      "Professional translators and their clients work with contracts, filings and technical documents. Generic AI tools translate fast and miss the terminology a sector depends on.",
    problem:
      "The gap was trust, not speed. The output had to be predictable, reviewable and consistent with the glossary of each sector.",
    decisions: [
      "A document-first, asynchronous flow with a status for every job and a history of every file, instead of another general AI chat.",
      "Glossaries as the product's core logic, applied at translation time, not as a lookup after the fact.",
      "Three pricing models with costs visible before the job runs.",
    ],
    team: "A founding team of three: product design, engineering and domain expertise.",
    results: [
      { value: "96%+", label: "Semantic quality, human QA of 51 documents across 17 sectors" },
    ],
    record: { id: "DR-003", slug: "tati-ai" },
    links: [{ label: "tati.la", href: "https://tati.la" }],
    media: [
      {
        src: tatiLanding,
        alt: "Tati landing page in Spanish: a headline for professional translators saying the tool learns their experience, with two calls to action.",
        width: 2880,
        height: 1340,
        caption: "Landing for professional translators: it learns your terminology, it does not replace you",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: tatiEditor,
        alt: "Tati translation editor: an English contract clause on the left and its Spanish translation on the right, with language, sector and tone selectors above and actions to save a correction or add a term to the glossary.",
        width: 1920,
        height: 1394,
        caption: "Editor: sector and tone set before translating; every correction can go back to the corpus or the glossary",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: tatiSearch,
        alt: "Tati search for due diligence: three results from the Tati base, translated as Debida diligencia del cliente in finance, Debida diligencia in legal, and kept as Due diligence in business.",
        width: 1920,
        height: 1124,
        caption: "Search: the same term, a different translation in each sector, with its source",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: tatiTranslate,
        alt: "Tati document upload: a drop zone for Word, TXT or PDF, the translation settings, and a panel listing the sector glossary that will apply, with its number of terms.",
        width: 1920,
        height: 1452,
        caption: "Document flow: the glossaries that will apply are shown before the job runs",
        source: "production",
        span: "half",
        tone: "paper",
      },
      {
        src: tatiPricing,
        alt: "Tati plans page: three monthly plans in US dollars with the peso equivalent, a pay-as-you-go word pack, and two lists of what every plan includes and what it does not.",
        width: 1920,
        height: 1790,
        caption: "Plans: monthly, annual or a word pack, with what is not included written out",
        source: "production",
        span: "half",
        tone: "paper",
      },
    ],
  },
  {
    slug: "playground",
    years: "2026",
    title: "Playground",
    org: "Own projects",
    role: "built",
    position: "Designer & builder",
    lede: "Sites for my own music projects and this portfolio. Where I push art direction, motion and sound without a client brief.",
    context:
      "Spin is my DJ project and Nowhere Traveler is my live act. Each needed a site that could not be confused with the other, or with the rest of the genre.",
    problem:
      "Thin material: eight photos and sixteen covers for one, and no published recording for the other.",
    decisions: [
      "djspin.co: three art directions built as working prototypes in parallel, one chosen, against the dark-club look of the genre.",
      "Nowhere Traveler: with no recording to publish, I built a 16-step sequencer that plays in the browser and builds a different groove on every visit.",
      "This portfolio: a terminal-like system in one accent color, with keyboard navigation and a motion switch that turns everything off.",
    ],
    team: "Solo, with AI-assisted builds.",
    results: [
      { value: "5h 20m", label: "djspin.co, first commit to production" },
      { value: "100", label: "Nowhere Traveler, Lighthouse in all four categories" },
      { value: "0 / 226", label: "djspin.co texts failing WCAG AA contrast" },
    ],
    resultsNote: "Measured on Oct 6, 2026.",
    record: { id: "DR-007", slug: "nowhere-traveler" },
    links: [
      { label: "djspin.co", href: "https://djspin.co/en" },
      { label: "nowheretraveler.com", href: "https://www.nowheretraveler.com/en" },
      { label: "DR-006", href: "/case-study/djspin" },
    ],
    media: [
      {
        src: djBeforeAfter,
        alt: "The old djspin.co hero, dark with a centered logo, next to the new one: red, with the handwritten Spin logo over poster type and a halftone portrait.",
        width: 1800,
        height: 514,
        caption: "djspin.co, before and after",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: djHome,
        alt: "djspin.co home on desktop: the handwritten Spin logo over the words Progressive. Deep. House. in poster type on red, with a halftone portrait.",
        width: 2880,
        height: 1800,
        caption: "djspin.co, home",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: djMobile,
        alt: "djspin.co on a phone in three screens: the home, the latest release with a listen button, and the release list.",
        width: 2628,
        height: 1832,
        caption: "djspin.co on mobile: home, latest release, release list",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: djReleases,
        alt: "The djspin.co release list: sixteen releases with covers, format and a Bandcamp link on each row.",
        width: 2880,
        height: 1800,
        caption: "The release list, 16 of 16",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: djGiro,
        alt: "Direction A, Giro: an early prototype of the djspin.co home.",
        width: 1456,
        height: 458,
        caption: "Direction A, Giro (not chosen)",
        source: "exploration",
        span: "half",
        tone: "paper",
      },
      {
        src: djMadrugada,
        alt: "Direction B, Madrugada: an early prototype of the djspin.co home.",
        width: 1456,
        height: 458,
        caption: "Direction B, Madrugada (not chosen)",
        source: "exploration",
        span: "half",
        tone: "paper",
      },
      {
        src: ntHome,
        alt: "Nowhere Traveler home: the name in thin condensed type over topographic lines on black, with Turn on and Booking buttons.",
        width: 2880,
        height: 1800,
        caption: "Nowhere Traveler, home",
        source: "production",
        span: "wide",
        tone: "ink",
      },
      {
        src: ntSequencer,
        alt: "The 16-step sequencer on the Nowhere Traveler site with the sound off, with rows for kick, hat, bass, melody and pad, a tempo control and a Turn on button.",
        width: 1408,
        height: 1600,
        caption: "The sequencer: sound made in the browser, a new pattern on every visit",
        source: "production",
        span: "half",
        tone: "ink",
      },
      {
        src: ntSequencerPoster,
        video: ntSequencerLoop,
        alt: "Screen recording of the Nowhere Traveler sequencer with sound on: kick and hat steps light up on the beat, the bass comes in, and Mutate rewrites the pattern.",
        width: 1408,
        height: 1600,
        caption: "Sound on: the layers come in one at a time, and Mutate rewrites the pattern",
        source: "production",
        span: "half",
        tone: "ink",
      },
      {
        src: ntMobile,
        alt: "Nowhere Traveler on a phone in three screens: the home, the sequencer and the description of the act.",
        width: 2628,
        height: 1832,
        caption: "Nowhere Traveler on mobile",
        source: "production",
        span: "wide",
        tone: "ink",
      },
      {
        src: ntOptions,
        alt: "Three directions explored for the Nowhere Traveler home.",
        width: 2298,
        height: 900,
        caption: "Three directions explored for the home",
        source: "exploration",
        span: "wide",
        tone: "ink",
      },
    ],
  },
  {
    slug: "tp-design-system",
    years: "2022 – 2025",
    title: "TP Design System",
    org: "Teleperformance",
    role: "direction",
    position: "Senior Global Director of Design",
    lede: "A multi-brand design system for an organization of 500,000+ people.",
    context:
      "Teleperformance runs dozens of internal platforms across business units and regions, each with its own level of design maturity.",
    problem:
      "Decisions were fragmented: every team solved the same pattern again, and quality depended on who was in the room.",
    decisions: [
      "Positioned the system as shared language, governance and contribution models, beyond the component library.",
      "A federated model: product teams kept their autonomy and contributed back to one source.",
      "A token architecture that let one library serve several brands.",
    ],
    team: "Product teams across regions, a visual design team, and the developer assigned to build the code libraries.",
    results: [
      { value: "80%", label: "Team adoption in 6 months" },
      { value: "−70%", label: "Duplicated component creation" },
      { value: "−40%", label: "Design-to-development handoff time, est. 2023–25" },
    ],
    credits: "Visual design by Natalia Ayala and Paola Fonseca, UX design by Danny Jiménez, code libraries by Anthony Tamayo. My part was the direction. I replaced the placeholder copy in the sign-in and notification boards for this page.",
    record: { id: "DR-001", slug: "tp-design-system" },
    links: [{ label: "Figma library (password sent with my application)", href: "https://www.figma.com/design/VTdeTjS5vRC6srRU61V940" }],
    media: [
      {
        src: tpCover,
        alt: "Cover of the TP Design System library in Figma, with a key visual of pink and blue feathers.",
        width: 3172,
        height: 1800,
        caption: "The library, as of November 2025",
        source: "archive",
        span: "wide",
        tone: "ink",
      },
      {
        src: tpIllustrations,
        alt: "A set of flat illustrations from the system: people, plants, a plug and wind turbines in black, green and violet.",
        width: 3840,
        height: 1000,
        caption: "Illustration system",
        source: "archive",
        span: "wide",
        tone: "paper",
      },
      {
        src: tpColor,
        alt: "Color foundations of the system: shared shades plus three brand themes, Slate, Blue and Purple, each with primary, selector and hover colors, and message, status and notification colors.",
        width: 2005,
        height: 3238,
        caption: "Color: one structure, three brand themes",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: tpLogin,
        alt: "Sign-in screen for the TP identity platform in three states: empty with a cookie notice, filled, and the illustration alone.",
        width: 2812,
        height: 4768,
        caption: "Single sign-in, built from the library",
        source: "library",
        span: "half",
        tone: "paper",
      },
      {
        src: tpType,
        alt: "TP Sans type system: thirteen styles from Display XL to Label Bold, each with its size at five breakpoints from mobile to extra large.",
        width: 3840,
        height: 2426,
        caption: "TP Sans: one type scale across five breakpoints",
        source: "archive",
        span: "wide",
        tone: "paper",
      },
      {
        src: tpFields,
        alt: "Text field library: plain, labeled, disabled, error, success, dropdown, date, search and password fields, across three brand themes.",
        width: 2800,
        height: 3133,
        caption: "Text fields and their states, in each brand theme",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: tpNotifications,
        alt: "Ten variants of a shift swap notification card: unseen and seen, with and without a checkbox, hover, selected in each of the three brand themes, and delete.",
        width: 1948,
        height: 1701,
        caption: "Notifications: ten states of one component",
        source: "archive",
        span: "half",
        tone: "paper",
      },
    ],
  },
  {
    slug: "lineru",
    hidden: true,
    years: "2019 – 2020",
    title: "Zinobe / Lineru",
    org: "Zinobe",
    role: "direction",
    position: "Head of Product Design",
    lede: "A government credit line for independent workers, launched in about three weeks in April 2020.",
    context:
      "Zinobe ran Lineru, a digital lending platform with over 1 million loan disbursements. In April 2020 the Government needed a credit line for independent workers on a fixed date.",
    problem: "The fast option was a form. A form would not have scored, disbursed or followed up a single loan.",
    decisions: [
      "Built the line on the existing Lineru base and component library instead of a Google Form.",
      "Turned manual, fragmented credit decision flows into one digital platform.",
    ],
    team: "Product, engineering and risk at Zinobe. I led design; I do not claim the screens.",
    credits: "Captured from the live product in Dec 2026. The product has not changed since my team shipped it.",
    results: [
      { value: "3 wks", label: "To the date the Government set" },
      { value: "1M+", label: "Loan disbursements on the platform" },
    ],
    record: { id: "DR-008", slug: "lineru" },
    media: [
      {
        src: lnCalc,
        alt: "Lineru credit request: a calculator for amount and payment date next to a breakdown of every cost, interest, insurance, guarantee, administration and tax, before the customer applies. The customer name is blurred.",
        width: 1904,
        height: 1329,
        caption: "Credit request: every cost visible before applying (customer name blurred)",
        source: "production",
        span: "wide",
        tone: "paper",
      },
      {
        src: lnPlus,
        alt: "LineruPlus, the loyalty program inside the customer account: level, points and achievements with illustrated characters. Name and ID number are blurred.",
        width: 1904,
        height: 929,
        caption: "LineruPlus loyalty levels (name and ID blurred)",
        source: "production",
        span: "wide",
        tone: "paper",
      },
    ],
  },
  {
    slug: "bbva",
    years: "2016 – 2019",
    title: "BBVA Colombia",
    org: "BBVA Colombia",
    role: "direction",
    position: "UX & Design Manager",
    lede: "Digital banking during the bank's move from waterfall to Agile. I was the highest-ranking design leader and built the team from 0 to 12.",
    context:
      "BBVA Colombia was moving its digital portfolio (mobile, web, investments and FX) from waterfall to Agile, with no design culture to start from.",
    problem: "Low digital trust and a fragmented portfolio: customers still went to a branch for things the app could do.",
    decisions: [
      "Transfers: redesigned the mental model of sending money, with fewer steps, real-time validation and intent-based language.",
      "International FX: from hours at a branch to a mobile flow with no documents and no hidden fees.",
      "Founded the Design Ambassadors Program so design would not depend on one team.",
    ],
    team: "Product owners, engineering squads and the business areas of each product.",
    results: [
      { value: "760K+", label: "Transfers a month" },
      { value: "−23%", label: "Transfer time, 2:03 to 1:35, validated with 135 users" },
      { value: "80%", label: "Investment fund contracts closed on mobile" },
    ],
    credits: "Screens and boards by the BBVA Colombia design team, from its Behance cases. My part was the direction.",
    record: { id: "DR-005", slug: "cash-conversion" },
    media: [
      {
        src: bbPayHero,
        alt: "BBVA payments store on mobile: the app home with accounts and balances, and the payments challenge.",
        width: 1400,
        height: 1760,
        caption: "Payments: making paying a habit",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: bbPayStory,
        alt: "Storytelling for the payments experience: a character and four phone screens of the payment flow.",
        width: 1400,
        height: 1260,
        caption: "Payments: the narrative layer",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: bbTransfers,
        alt: "The new transfer flow in five steps: pick a contact, enter the amount, the bank recommends the option, confirm, and save as favorite.",
        width: 1400,
        height: 2060,
        caption: "Transfers: the new model, five steps",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: bbFx,
        alt: "International FX on BBVA mobile: the challenge and the main screens of a flow with no documents and no hidden fees.",
        width: 1400,
        height: 3200,
        caption: "International FX on mobile",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: bbFunds,
        alt: "Investment funds on BBVA mobile: a set of phone screens for the fully digital onboarding.",
        width: 1400,
        height: 2300,
        caption: "Investment funds: 100% digital onboarding",
        source: "archive",
        span: "half",
        tone: "paper",
      },
      {
        src: bbWeb,
        alt: "Mobile layouts of the BBVA Colombia public website.",
        width: 1400,
        height: 1830,
        caption: "Public website: mobile layouts",
        source: "archive",
        span: "half",
        tone: "paper",
      },
    ],
  },
];

/** Roles with no visual work to show. Listed for range, never padded with images. */
export const earlier = [
  { years: "2020 – 2022", org: "Globant", role: "Senior UX Designer / Technical Leader", note: "UX strategy for DIRECTV Latin America, web and connected TV. No visual work of mine to show." },
  { years: "2019 – 2020", org: "Zinobe / Lineru", role: "Head of Product Design", note: "A government credit line for independent workers, launched in about three weeks in April 2020 on the existing Lineru platform.", record: { id: "DR-008", slug: "lineru" } },
  { years: "2013 – 2016", org: "Plasticolab / Leo Burnett Colombia", role: "UX / Information Architecture Lead", note: "UX and information architecture for regional and global brands." },
];

export const readyProjects = () => projects.filter((p) => p.media.length > 0 && !p.hidden);
