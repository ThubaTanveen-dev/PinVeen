# PinVeen — Pinterest replica

A visual discovery web app modeled on Pinterest's live interface, built with React + Vite and REA (Reverse Engineer Anything) evidence.

## REA workflow used
1. `npx -y rea-agents@latest capture-browser-scenario` on `https://www.pinterest.com/` and `https://www.pinterest.com/ideas/` to capture real DOM, accessibility trees, viewport screenshots and network activity (saved in `rea-evidence/`).
2. Extracted Pinterest's actual design tokens from the captured DOM: brand red `#e60023` (hover `#cc001f`, pressed `#b2001b`), grayscale scale `#fff → #000`, 4px rounding unit, elevation shadows, typography and modal composition.
3. Downloaded authentic image assets referenced by REA captures (curated clean photos) plus complementary high-resolution photography into `public/pins/` so everything serves locally.
4. Re-captured PinVeen itself with REA to verify rendered layout, interactions and zero console/page errors.

## Features
- Authentic Pinterest-style top bar (logo, Home/Explore, rounded search with suggestions, notifications, messages, account menu)
- Fixed sidebar with navigation and board shortcuts; mobile bottom navigation
- Responsive balanced masonry grid with category chips, infinite scroll, hover Save/Share/Like
- Board picker on save, create/delete boards, board detail with collage cover
- Full Pin detail modal (image, description, tags, creator, comments, "More like this")
- Create Pin modal (upload, URL, sample gallery, board/category selection)
- Search with filters, Explore categories & trending, Profile (Created/Saved/Boards/Likes), Updates, Messages, Settings, dark mode
- Landing/login/signup flow modeled on Pinterest's logged-out page
- LocalStorage persistence for saved pins, likes, comments, boards, profile and created pins

## Run
```bash
npm install
npm run dev
```
Then open http://127.0.0.1:5173/