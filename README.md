# atharvbajpai.vercel.app

My resume as an interactive page. React 19, TypeScript, Vite.

- `src/data.ts`: all content, and the skill matching.
- `src/SkillMap.tsx`: force-directed skill graph on a 2D canvas, no library.
- `src/CommandMenu.tsx`: ⌘K menu on the native `<dialog>`.
- The skill filter is kept in the URL (`?skill=React`).

```
npm install
npm run dev
npm run check   # data and matching checks
npm run build
```
