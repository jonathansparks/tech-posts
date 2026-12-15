# Progress

## Done
- **Phase 0: Setup** (commit `7fcab9c`)
  - `CLAUDE.md` with the stack, rules and file locations
  - `.gitignore` (blocks `.env`, `resume.md`, `data/`, `output/`, `node_modules/`) and `.env.example`
  - `package.json`, `README.md` and `resume.example.md`
  - `test/setup.test.js`: 3 offline tests, all passing (`npm test`)
  - Branch renamed from `master` to `main`; git name and email configured

## Next: Phase 1, Companies + ATS discovery
1. Convert `companies.json` from a plain list of names into real JSON: `[{ "name", "ats", "slug", "notes" }]`.
   - Remove the duplicates (Moment Factory, Local Projects).
   - Remove **The Factory NYC** (current employer, decided 2026-12-15).
2. Write `scripts/discover.js`, which checks Greenhouse, Lever and Ashby for each company and records which job board it uses.
3. Run it with `npm run discover`. It reads public job boards over the internet and needs no keys.
4. Commit: "Company list + ATS discovery".

## Decisions
- The digest is a local HTML file, not email.
- `resume.md` stays private and gitignored.
- The Factory NYC is excluded from the company list.
