# tech-posts

A personal job search tool. It pulls job postings from public job-board APIs
(Greenhouse, Lever, Ashby, and later JSearch), stores them in SQLite, filters out
obvious misses, scores the rest with Claude against `rubric.md`, and writes a ranked
HTML digest.

## Setup

1. Install Node.js 24 or newer.
2. Copy `.env.example` to `.env` and fill in your keys. `.env` is never committed.
3. Copy `resume.example.md` to `resume.md` and replace it with your real resume.
   `resume.md` is never committed.
4. Run the tests:

   ```
   npm test
   ```

## Commands

| Command | What it does | Available from |
|---|---|---|
| `npm test` | Runs all tests offline | Phase 0 |
| `npm run discover` | Finds which job board each company uses | Phase 1 |
| `npm run fetch` | Pulls jobs into the database | Phase 2–3 |
| `npm run filter` | Applies hard filters | Phase 4 |
| `npm run score -- --limit 5` | Scores jobs with Claude | Phase 5 |
| `npm run digest` | Builds today's HTML digest | Phase 6 |
| `npm run daily` | Runs every step in order | Phase 6 |

See `CLAUDE.md` for the project rules and the full build plan.
