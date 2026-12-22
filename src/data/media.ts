import type { HeroScene, MediaAsset } from "@/types/content";

export const sharedMedia: Record<string, MediaAsset> = {
  aboutHero: {
    id: "media-about-hero",
    src: "/assets/hero/about-hero.webp",
    alt: "Daylit architectural studio with limestone walls, matte black steel drafting tables, and white scale models",
    width: 1600,
    height: 900,
    focalPoint: "50% 45%",
  },
  contactCta: {
    id: "media-contact-cta",
    src: "/assets/contact/contact-cta.webp",
    alt: "Suspended curved translucent frosted glass and cobalt acrylic planes glowing softly in a graphite space",
    width: 1600,
    height: 900,
    focalPoint: "65% 50%",
  },
};

export const heroScenes: HeroScene[] = [
  {
    id: "scene-architecture",
    index: "01",
    label: "Spatial Light",
    sceneTitle: "Brutalist Atrium Study",
    description:
      "Directional vivid cobalt illumination intersecting raw concrete volume and reflective terrazzo floor.",
    desktopVideo: "/assets/motion/hero-scene-01.mp4",
    poster: "/assets/hero/hero-scene-01.webp",
    alt: "Brutalist architectural atrium lit by a directional cobalt blue beam with a solitary minimalist silhouette",
    durationLabel: "00:08",
    attribution: "Original generated studio visual (Korta demo suite)",
    autoplay: true,
  },
  {
    id: "scene-editorial",
    index: "02",
    label: "Form & Drape",
    sceneTitle: "Structured Outerwear Study",
    description:
      "Sculptural wool silhouette set against warm pale limestone with restrained cobalt edge light.",
    desktopVideo: "/assets/motion/hero-scene-02.mp4",
    poster: "/assets/hero/hero-scene-02.webp",
    alt: "Avant-garde fashion editorial profile in structured charcoal outerwear against pale stone with cobalt rim light",
    durationLabel: "00:08",
    attribution: "Original generated studio visual (Korta demo suite)",
    autoplay: true,
  },
  {
    id: "scene-material",
    index: "03",
    label: "Material Optics",
    sceneTitle: "Prism & Travertine Study",
    description:
      "Anodized aluminum, optical cobalt glass, and raw travertine staged on matte deep graphite.",
    desktopVideo: "/assets/motion/hero-scene-03.mp4",
    poster: "/assets/hero/hero-scene-03.webp",
    alt: "Macro still life of anodized aluminum cylinder, cobalt glass prism, and raw travertine cube on dark graphite",
    durationLabel: "00:08",
    attribution: "Original generated studio visual (Korta demo suite)",
    autoplay: true,
  },
];

export const contactSheetItems = [
  {
    id: "sheet-1",
    label: "Plate 01",
    title: "Monograph Binding",
    category: "Print & Identity",
    src: "/assets/projects/project-solis-grid.webp",
    alt: "Stacked warm stone hardcover art monographs with cobalt debossed geometry",
    href: "/project/solis-grid-system",
  },
  {
    id: "sheet-2",
    label: "Plate 02",
    title: "Cobalt Monoliths",
    category: "Spatial Motion",
    src: "/assets/projects/project-kinetik-expo.webp",
    alt: "Three vertical cobalt light monoliths inside a dark architectural gallery",
    href: "/project/kinetik-pavilion",
  },
  {
    id: "sheet-3",
    label: "Plate 03",
    title: "Refraction Study",
    category: "Creative Direction",
    src: "/assets/journal/journal-idea.webp",
    alt: "Clear glass prism casting a single cobalt refraction line across cotton paper",
    href: "/blogs/clarity-before-craft-in-brand-concepting",
  },
  {
    id: "sheet-4",
    label: "Plate 04",
    title: "Acoustic Form",
    category: "Product Launch",
    src: "/assets/projects/project-forma-audio.webp",
    alt: "Machined brushed aluminum acoustic speaker resting on raw travertine plinth",
    href: "/project/forma-acoustics",
  },
  {
    id: "sheet-5",
    label: "Plate 05",
    title: "Light Ribbon",
    category: "Motion System",
    src: "/assets/services/service-motion.webp",
    alt: "Abstract long-exposure ribbons of electric cobalt and silver light on graphite",
    href: "/contact?service=motion-design",
  },
  {
    id: "sheet-6",
    label: "Plate 06",
    title: "Courtyard Coat",
    category: "Campaign Direction",
    src: "/assets/projects/project-verge-fashion.webp",
    alt: "Model in structured off-white and black outerwear inside a brutalist courtyard",
    href: "/project/verge-archive",
  },
];
