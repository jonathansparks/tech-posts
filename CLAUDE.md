# tech-posts

Personal job search tool. Pulls postings from public ATS APIs, stores them in SQLite,
applies hard filters, scores survivors with the Anthropic API against my rubric,
and writes a ranked HTML digest.

## About me as a developer
I'm a beginner with git and Claude Code. I know some JavaScript/Node.js.
- Explain what you're about to do and why before big changes.
- When you use a git command, tell me in one line what it does.
- Don't commit or push unless I ask.

## Where my files live
- `resume.md`: my resume. **Private and gitignored.** Read it, never commit it, never paste it into tests or fixtures.
- `resume.example.md`: a placeholder version that is safe to commit.
- `rubric.md`: how to score jobs, including the JSON output format. "Calibration notes" at the bottom override everything above them.
- `companies.json`: companies to track, as `[{ "name", "ats", "slug", "notes" }]`. `ats` is `greenhouse`, `lever`, `ashby`, or `null` (not found).
- `config/filters.json`: hard-filter rules (title keywords, locations, pay floor).
- `src/`: app logic. `src/sources/` has one file per job source.
- `scripts/`: the commands I run (`npm run fetch`, `npm run daily`, ...). Keep them thin and put the logic in `src/`.
- `test/` and `test/fixtures/`: tests and saved sample API responses.
- `data/tech-posts.sqlite`: the database (gitignored).
- `output/`: generated digests (gitignored).

## Stack
- Node.js LTS (24+), plain JavaScript, ES modules (`import`/`export`). No TypeScript, no build step.
- HTTP: built-in `fetch`.
- Database: `better-sqlite3`.
- Scoring: `@anthropic-ai/sdk`. The model name lives in one constant in `src/score.js` (default `claude-opus-5-5`). Use structured outputs that match the schema in `rubric.md`.
- Tests: built-in `node:test` and `node:assert`. Run with `npm test`.
- Secrets: loaded with `node --env-file-if-exists=.env`. No dotenv package.
- Ask before adding any new dependency.

## Job sources
- Greenhouse: `https://boards-api.greenhouse.io/v1/boards/{slug}/jobs?content=true`
- Lever: `https://api.lever.co/v0/postings/{slug}?mode=json`
- Ashby: `https://api.ashbyhq.com/posting-api/job-board/{slug}?includeCompensation=true`
- JSearch (later): RapidAPI; needs `JSEARCH_API_KEY`.

Every source is converted by `src/normalize.js` into one common job shape before it is saved.

## Rules
1. **Secrets only in `.env`.** `.env` is gitignored. Never hardcode keys, never print them, and never put them in tests, fixtures, or commit messages. When a new secret is needed, add its name (with no value) to `.env.example`.
2. **Tests never make live network or API calls.** They use saved sample responses in `test/fixtures/`. Scoring tests use a fake Anthropic client that returns a saved response. To refresh a fixture, capture a real response once by hand, then strip anything personal.
3. **Keep code simple and commented for a beginner.** Prefer small functions, clear names, and plain loops over clever one-liners. Start each file with a short comment saying what it does, and comment the non-obvious lines. No classes or abstractions unless they clearly help.
4. **Don't spend money by surprise.** Any command that calls the Anthropic API or JSearch must accept `--limit` and `--dry-run`, and must print how many calls it will make.
5. **Be polite to public APIs.** Fetch one company at a time with a short delay, and handle a 404 (wrong slug) without crashing.
6. **Never commit** `.env`, `resume.md`, `data/`, `output/`, or `node_modules/`.

## Commands (filled in as phases land)
- `npm test`: run all tests (offline)
- `npm run discover`: find each company's ATS
- `npm run fetch`: pull jobs into SQLite
- `npm run filter`: apply hard filters
- `npm run score -- --limit 5`: score unscored jobs
- `npm run digest`: build today's HTML digest
- `npm run daily`: all of the above in order

## Build phases
0 Setup → 1 Companies + discovery → 2 ATS fetchers → 3 SQLite → 4 Hard filters →
5 Claude scoring → 6 HTML digest → 7 JSearch → 8 (optional) scheduling.
Each phase ends with a runnable command and a commit. Finish one phase before starting the next.
