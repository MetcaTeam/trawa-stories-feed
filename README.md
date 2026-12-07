# Trawa stories feed

Install dependencies with `npm ci`. Use Node.js 20.19+ on the 20.x line, 22.13+ on the 22.x line, or 24+. The app uses React and Vite.

- `npm start` starts the development server at http://localhost:3000 with hot reload. Set `PORT` to use another port.
- `npm test` runs the Vitest suite in watch mode in an interactive terminal. Use `npm test -- --run` for one run.
- `npm run build` runs ESLint and TypeScript checks and writes the optimized site to `build/`.

Deploy the contents of `build/` to a static host. Configure a fallback to `index.html` so direct visits to routes such as `/story/:categoryName` work.
