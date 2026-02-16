# Minimal Landing Base (React)

## Run

```bash
npm install
npm run dev
```

## Theme Schemes

- `light-electric`: White + Electric Blue
- `dark-crimson`: Black + Crimson

Theme state is stored in `localStorage` and controlled in `src/App.jsx`.

## Fast Customization

- Colors + surface tokens: `src/styles.css` under `:root[data-theme='...']`
- Spacing/radius/shadows/fonts: `src/styles.css` under `:root`
- Section order/remove: `src/App.jsx`
- Hero copy/CTAs: `src/components/Hero.jsx`
- Feature cards: `src/components/Features.jsx`
- FAQ items: `src/components/FAQ.jsx`
- Header links + CTA: `src/components/Header.jsx`

## Components

Reusable primitives:

- `src/components/Container.jsx`
- `src/components/Section.jsx`
- `src/components/Button.jsx`
- `src/components/Card.jsx`

Page sections:

- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/SocialProof.jsx`
- `src/components/Features.jsx`
- `src/components/FAQ.jsx`
- `src/components/FinalCTA.jsx`
- `src/components/Footer.jsx`