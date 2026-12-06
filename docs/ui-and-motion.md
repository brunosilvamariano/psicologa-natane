# UI and motion foundation

- `motion`: React animation, springs, gestures and scroll-linked effects. Import from `motion/react` inside client components, or `motion/react-client` for declarative server-component composition.
- `radix-ui`: accessible, unstyled primitives such as Dialog, Accordion and Tooltip. Import only the primitive used by a component.
- `lucide-react`: consistent SVG icons. Import named icons rather than a dynamic icon registry.

Keep existing palette, typography and CSS surfaces. Installing these packages does not change the live design. Use CSS for gradients, shadows and simple hover transitions; Motion for coordinated interaction. Respect reduced-motion preferences, preserve keyboard focus and keep content readable before animations run.

Avoid adding another animation or component suite for the same purpose. No global scroll interception is enabled.

Documentation: https://motion.dev/docs/react-installation · https://www.radix-ui.com/primitives/docs/overview/getting-started · https://lucide.dev/guide/react/getting-started

## Active integrations

- `OxnodNavbar.tsx`: controlled Radix Popover with Motion enter/exit; outside dismissal, Escape, trigger focus restoration and links that close the panel. Native page scrolling remains available.
- `ui/Reveal.tsx`: explicit hidden/visible entry states with a no-JavaScript visibility fallback and once-per-viewport transitions, short service-card staggering and reduced-motion support.
- `ui/JourneyTrack.tsx`: scroll-linked progression with Motion values rather than React state on every scroll. SVG clipping on desktop and a slim vertical progress line on mobile.
- Lucide `ArrowUpRight`, `Menu` and `X` icons; existing thematic marquee icons remain custom SVG.
- `site.css`: hover/focus depth and pressed feedback. A noscript fallback reveals content when JavaScript is disabled; reduced-motion CSS also keeps all reveal content visible.
- `OxnodHero.tsx`: mount-time entrance for both title lines, CTA, photo, large wordmark and specialty text. Photo/wordmark animate only opacity, preserving their responsive CSS transforms. Navbar also enters on mount. Reduced-motion and no-JavaScript fallbacks keep content visible.
