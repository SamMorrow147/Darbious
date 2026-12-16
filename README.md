# Darbious Apothecary

A brand site for Darbious. Products are presented as sold out. There is no cart, checkout, or account system.

## Develop

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying so canonical URLs, the sitemap, and Open Graph links resolve correctly. The app is ready to deploy on Vercel.

Product copy, availability, pricing, and inventory live in `lib/products.ts`. Add photographs to a product’s `images` array to replace the illustrated plates. Set `purchasable`, `price`, and `inventory` when the shop is ready to sell.

## The paper garden

Every illustration is cut paper drawn in code, with no image files.

- `components/paper/plants.tsx`: the flowers (tulip, daisy, fern, poppy, foxglove, sprout). Each piece is placed in a 500 × 1000 box and says when it arrives as its plant grows from 0 to 1.
- `components/garden-scroll.tsx`: the home page garden. `beds` sets where each plant stands and over which part of the scroll it grows. `chapters` holds the text cards.
- `components/paper-meadow.tsx`: hills and plants that grow on load, used on the About, Store and 404 pages.
- `components/product-plate.tsx`: the layered product still lifes.
- `components/paper/ink.ts`: the paper colours.
