import type { Article, Author } from "@/types/content";

export const authors: Author[] = [
  {
    id: "author-editorial",
    name: "Korta Editorial Desk",
    role: "Strategy & Systems",
    bio: "Original essays and working notes on brand systems, editorial web architecture, typography, and motion craft.",
  },
];

export const articles: Article[] = [
  {
    id: "art-strategy-systems",
    slug: "strategy-as-structural-grid-for-brand-identity",
    title: "Strategy as a Structural Grid for Brand Identity",
    subtitle: "Why resilient visual systems begin with operational decisions rather than moodboards.",
    excerpt:
      "A strong identity behaves like architecture: strategy defines the load-bearing axes so color, typography, and motion can adapt without losing coherence.",
    coverImage: {
      id: "img-art-strategy",
      src: "/assets/journal/journal-strategy.webp",
      alt: "Matte white, charcoal, and cobalt acrylic blocks aligned in a crisp grid on pale concrete",
      width: 1200,
      height: 900,
    },
    category: "Brand Strategy",
    tags: ["strategy", "identity", "systems"],
    authorId: "author-editorial",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14",
    readingTime: 4,
    featured: true,
    published: true,
    relatedArticleIds: ["art-clarity-idea", "art-typography-voice"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "When teams treat strategy as a slide deck separate from design, visual identity quickly drifts into decoration. Typography feels borrowed, campaigns contradict product screens, and every new launch demands a fresh round of guesswork.",
      },
      {
        type: "heading",
        level: 2,
        text: "Define the load-bearing choices early",
      },
      {
        type: "paragraph",
        text: "Useful brand strategy answers three plain questions before anyone opens a canvas: who relies on the work, what trade-off separates it from adjacent peers, and which visual rule stays constant when formats shrink to a phone screen.",
      },
      {
        type: "list",
        items: [
          "Anchor tone and vocabulary to real audience literacy instead of vague adjectives.",
          "Limit primary color accents so hierarchy survives fast scanning.",
          "Document explicit anti-patterns so future teams know what to refuse.",
        ],
      },
      {
        type: "quote",
        text: "A visual system proves its value not on launch day, but in the fortieth page built without the original art director in the room.",
        citation: "Korta Working Notes",
      },
      {
        type: "heading",
        level: 2,
        text: "Translate positioning into tokens",
      },
      {
        type: "paragraph",
        text: "When positioning principles map directly to spacing scales, type ratios, contrast rules, and image framing guidelines, designers and engineers share one grammar. Speed improves because fewer decisions start from zero.",
      },
    ],
    seo: {
      title: "Strategy as a Structural Grid for Brand Identity | Korta Journal",
      description: "How clear strategic positioning translates into durable design tokens and coherent brand systems.",
    },
  },
  {
    id: "art-human-experience",
    slug: "designing-digital-interfaces-that-hold-attention-calmly",
    title: "Designing Digital Interfaces That Hold Attention Calmly",
    subtitle: "Clarity, pacing, and tactile response outperform visual noise.",
    excerpt:
      "Visitors remember digital spaces that respect their time: readable line lengths, predictable controls, and motion that clarifies state instead of hijacking scroll.",
    coverImage: {
      id: "img-art-experience",
      src: "/assets/journal/journal-experience.webp",
      alt: "Hand resting softly against a curved frosted glass architectural handrail in diffused natural light",
      width: 1200,
      height: 900,
    },
    category: "Digital Experience",
    tags: ["ux", "accessibility", "pacing"],
    authorId: "author-editorial",
    publishedAt: "2026-09-28",
    updatedAt: "2026-09-28",
    readingTime: 4,
    featured: false,
    published: true,
    relatedArticleIds: ["art-purposeful-product", "art-visual-direction"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Loud websites often mistake interruption for memorability. Pop-ups, competing tickers, and aggressive scroll hijacking create friction that makes visitors leave faster rather than look closer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Give the eye one unmistakable anchor",
      },
      {
        type: "paragraph",
        text: "On every screen, hierarchy should resolve in less than a second. Generous negative space, decisive headline scale, and restrained neutral surfaces let focal imagery and concise actions breathe.",
      },
      {
        type: "list",
        items: [
          "Keep native scroll behavior intact across keyboard and touch devices.",
          "Honor reduced-motion preferences with crisp, immediate static states.",
          "Pair subtle feedback transitions with clear focus indicators for keyboard users.",
        ],
      },
      {
        type: "paragraph",
        text: "Calm craft is not minimal for its own sake. It removes obstacles so the actual work, story, and invitation carry the weight.",
      },
    ],
    seo: {
      title: "Designing Digital Interfaces That Hold Attention Calmly | Korta Journal",
      description: "Notes on readable pacing, respectful scroll, and tactile clarity in digital agency web design.",
    },
  },
  {
    id: "art-clarity-idea",
    slug: "clarity-before-craft-in-brand-concepting",
    title: "Clarity Before Craft in Brand Concepting",
    subtitle: "Why sharp underlying ideas outlast short-lived visual trends.",
    excerpt:
      "Polished gradients and complex shaders cannot rescue a muddy point of view. Strong creative work starts with one legible sentence.",
    coverImage: {
      id: "img-art-idea",
      src: "/assets/journal/journal-idea.webp",
      alt: "Clear glass prism casting a crisp cobalt refraction line across textured warm cotton paper",
      width: 1200,
      height: 900,
    },
    category: "Creative Direction",
    tags: ["concepts", "strategy", "direction"],
    authorId: "author-editorial",
    publishedAt: "2026-09-09",
    updatedAt: "2026-09-09",
    readingTime: 3,
    featured: false,
    published: true,
    relatedArticleIds: ["art-strategy-systems", "art-visual-direction"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Every studio knows how tempting it is to jump straight into lighting rigs, typography pairings, and motion prototypes. Yet execution multiplies whatever idea sits underneath: if the concept is vague, high craft simply produces very expensive ambiguity.",
      },
      {
        type: "heading",
        level: 2,
        text: "Test ideas in plain language first",
      },
      {
        type: "paragraph",
        text: "If a campaign direction cannot be summarized in one unembellished sentence without buzzwords, it is not ready for production. Clear ideas guide photography angles, lighting temperature, copy length, and component geometry automatically.",
      },
      {
        type: "quote",
        text: "Restraint is easier when the underlying concept already carries tension and meaning.",
        citation: "Korta Working Notes",
      },
    ],
    seo: {
      title: "Clarity Before Craft in Brand Concepting | Korta Journal",
      description: "Why durable creative direction begins with a plain, testable idea before visual polish.",
    },
  },
  {
    id: "art-visual-direction",
    slug: "how-light-and-crop-shape-brand-perception",
    title: "How Light and Crop Shape Brand Perception",
    subtitle: "Consistent art direction turns separate images into a recognizable world.",
    excerpt:
      "Color grading alone rarely creates visual cohesion. Lighting direction, focal distance, and intentional negative space unify photography across print and web.",
    coverImage: {
      id: "img-art-direction",
      src: "/assets/journal/journal-direction.webp",
      alt: "Spiral concrete staircase viewed from below with a bright sliver of cobalt blue sky at the oculus",
      width: 1200,
      height: 900,
    },
    category: "Creative Direction",
    tags: ["photography", "direction", "media"],
    authorId: "author-editorial",
    publishedAt: "2026-08-18",
    updatedAt: "2026-08-18",
    readingTime: 4,
    featured: false,
    published: true,
    relatedArticleIds: ["art-clarity-idea", "art-typography-voice"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Two photographs taken in completely different cities can still feel part of one monograph when they share shadow hardness, color temperature, and disciplined framing.",
      },
      {
        type: "heading",
        level: 2,
        text: "Plan responsive crops during production",
      },
      {
        type: "paragraph",
        text: "Images placed behind full-bleed headlines must anticipate narrow mobile viewports as well as wide monitors. Defining focal-point metadata and preserving breathing room around primary subjects prevents awkward clipping without forcing duplicate art shoots.",
      },
      {
        type: "list",
        items: [
          "Shoot or generate media with explicit container aspect ratios in mind.",
          "Calculate overlay strength from real foreground-background contrast.",
          "Avoid blurring high-resolution photography solely to mask weak framing.",
        ],
      },
    ],
    seo: {
      title: "How Light and Crop Shape Brand Perception | Korta Journal",
      description: "Practical art direction rules for consistent photography and responsive image framing.",
    },
  },
  {
    id: "art-purposeful-product",
    slug: "building-distinctive-web-systems-without-bloat",
    title: "Building Distinctive Web Systems Without Bloat",
    subtitle: "Why performance, semantic HTML, and expressive design reinforce each other.",
    excerpt:
      "Fast pages feel sharper and more expensive. Relying on browser-native layout, compositor transforms, and optimized media keeps expressive sites responsive everywhere.",
    coverImage: {
      id: "img-art-purpose",
      src: "/assets/journal/journal-purpose.webp",
      alt: "Precision anodized aluminum architectural scale model of interlocking pavilions on warm gray sweep",
      width: 1200,
      height: 900,
    },
    category: "Engineering",
    tags: ["performance", "web", "architecture"],
    authorId: "author-editorial",
    publishedAt: "2026-07-30",
    updatedAt: "2026-07-30",
    readingTime: 4,
    featured: false,
    published: true,
    relatedArticleIds: ["art-human-experience", "art-typography-voice"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Creative websites often suffer a false choice between visual ambition and engineering discipline. Heavy third-party scripts, unoptimized background loops, and synchronous layout reads erode the very polish the team worked hard to design.",
      },
      {
        type: "heading",
        level: 2,
        text: "Spend complexity only where visitors feel it",
      },
      {
        type: "paragraph",
        text: "Static generation, WebP and AVIF responsive derivatives, lazy video playback managed by IntersectionObserver, and transform-only animations deliver crisp motion at a fraction of the JavaScript budget.",
      },
      {
        type: "list",
        items: [
          "Reserve explicit aspect ratios on every media container to prevent layout shift.",
          "Play only the active hero scene video and pause clips outside the viewport.",
          "Audit keyboard focus order and screen-reader landmarks early in development.",
        ],
      },
    ],
    seo: {
      title: "Building Distinctive Web Systems Without Bloat | Korta Journal",
      description: "Engineering creative editorial websites with strong performance and zero unnecessary bloat.",
    },
  },
  {
    id: "art-typography-voice",
    slug: "typography-as-the-primary-interface-surface",
    title: "Typography as the Primary Interface Surface",
    subtitle: "Scale, rhythm, and tabular precision carry brand character before imagery loads.",
    excerpt:
      "Even before the hero photograph finishes decoding, font proportions, line height, and tracking already signal whether a studio takes its craft seriously.",
    coverImage: {
      id: "img-art-typography",
      src: "/assets/journal/journal-typography.webp",
      alt: "Abstract wood and matte metal relief blocks inspired by modernist letterpress forms on dark slate",
      width: 1200,
      height: 900,
    },
    category: "Typography",
    tags: ["typography", "identity", "web"],
    authorId: "author-editorial",
    publishedAt: "2026-07-08",
    updatedAt: "2026-07-08",
    readingTime: 3,
    featured: false,
    published: true,
    relatedArticleIds: ["art-strategy-systems", "art-purposeful-product"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Type accounts for the largest share of visible pixels on most editorial websites. Treating it as an afterthought forces every card and section to rely on decorative borders and heavy backgrounds just to create hierarchy.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pair character with restraint",
      },
      {
        type: "paragraph",
        text: "Expressive display faces earn their presence when surrounded by quiet body copy and clean monospaced metadata. Tabular lining figures keep dates, indexes, and studio times steady without horizontal jitter.",
      },
      {
        type: "quote",
        text: "Display type sets the voice; body text proves the studio cares about reading.",
        citation: "Korta Working Notes",
      },
    ],
    seo: {
      title: "Typography as the Primary Interface Surface | Korta Journal",
      description: "How fluid display scales, readable measures, and monospaced metadata establish identity.",
    },
  },
];
