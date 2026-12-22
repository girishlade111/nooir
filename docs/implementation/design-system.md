# Design System

## Identity Polarity
- Light canvas: Warm Pale Stone (`#F4F2EC`), Surface Alt (`#EAE6DC`), Hairline (`#D4CFC3`)
- Dark canvas: Deep Graphite (`#141618`), Elevated (`#1E2124`), Dark Border (`#32373D`)
- Single Primary Accent: Vivid Cobalt (`#1F4BFF`) on light, accessible Light Cobalt (`#5C7EFF`) on dark
- Ink: Off-black (`#16181A`) on light, Warm Off-white (`#F2EFE9`) on dark

## Typography
- Display: Syne (500 to 800) with fluid `clamp()` scaling (`--text-display` up to `6.75rem`)
- Body: DM Sans (400 to 700), 16px base, `64ch` reading measure
- Metadata: JetBrains Mono (400, 500) with `tabular-nums` for dates, indexes, and studio clock

## House Constraints
- Zero emojis anywhere in UI, copy, code, JSON, or docs
- Zero em-dashes or en-dashes
- Zero native `<select>` elements (replaced with custom accessible ARIA listbox)
- Zero single-sided colored borders
- Mobile-first CSS (`min-width` queries widening from 320px base)
- Full `prefers-reduced-motion` support across animations, smooth scrolling, and video loops
