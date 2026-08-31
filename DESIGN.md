# AIORA LumoraX Dark Design System

## Intent

This is the separate black AIORA variant. It preserves the original LumoraX template's dark visual grammar, grid, proportions, abstract dot-matrix imagery and restrained motion. The approved white Bonsai release is a different project and must not influence this build.

## Source fidelity

- Canvas: pure black `#000000`.
- Panels: `#050505`, `#090909`, and `#101010` only.
- Structural lines: `#1f1f1f` and translucent white hairlines.
- Primary type: `Schibsted Grotesk`.
- Technical type: `Fragment Mono` with `JetBrains Mono` fallback.
- Primary text: `#ffffff`.
- Muted text: `rgba(255,255,255,.70)`.
- Accent: `#ff6b35`, with the source orange range from `#fbb168` to `#f9562f` used only for live signals and controlled glow.
- Layout: centered framed canvas, thin borders, strict split grids, compact mono labels, large unrounded editorial type.
- Imagery: original LumoraX black dot-wave and dash-field assets. No Bonsai, ivory, gold, photographic client stand-ins, gradient blobs, pill-heavy SaaS cards or generic AI imagery.

## Component grammar

- Header stays one thin row with a technical `AIORA /` mark, small mono navigation and one rectangular call button.
- Hero is a 44/56 split. Copy is bottom-weighted on the left. A live operational panel floats over an animated dot field on the right.
- Section transitions use a narrow diagonal track, matching the source template's industrial rhythm.
- Cards are square, thin-bordered and black. Hover movement is limited to 2 to 4 pixels plus a controlled orange indicator.
- Buttons are rectangular, one high-contrast fill and one quiet outline. Corners remain 2 to 4 pixels.
- Proof that is not approved remains visibly gated. Decorative art is never presented as client evidence.

## Motion

- Dot fields drift at low amplitude.
- Workflow rows advance one state at a time.
- Cards reveal with short opacity and vertical translation.
- Marquees move continuously and pause when motion is reduced.
- Route-specific diagrams animate only transform, opacity and stroke dash offset.
- Reduced-motion users receive static final states with no loss of information.

## Responsive behavior

- Desktop preserves the split-template composition.
- Tablet reduces to two columns where useful.
- Mobile stacks every split, keeps the operational card inside the viewport and converts navigation into an accessible full-screen drawer.
- No horizontal page overflow at 390 pixels.

## Copy and evidence

The copy in `src/data/siteContent.ts` is authoritative. Preserve supplied spelling and phrasing. Every supplied commercial metric, trial claim, turnaround claim and client outcome must retain its evidence or source-required gate until approved proof exists.

## Non-negotiable exclusions

- No Framer branding or runtime.
- No white Bonsai assets or presentation classes.
- No invented testimonials, ratings, logos, metrics, integrations or deployment outcomes.
- No redesign that makes this stop reading as the original LumoraX black template.
