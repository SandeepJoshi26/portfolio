# features/

Feature folders (Redux slices / feature-specific logic) live here.
Currently the portfolio feature slice lives in `src/store/portfolioSlice.js`
so the store stays in one obvious place; add per-feature folders here
(e.g. `features/contact/`) as the app grows, rather than scattering logic
across pages.
