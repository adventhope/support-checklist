# Versions key: rulings and evidence

Answer key: `docs/versions-key.md` (frozen 2026-12-11, never edited).

## Rulings

- **V4, starting number.** The repo had no numbering before this job: no `version` in `package.json`, no git tags, no changelog, no cache-version strings. Todd calls the app "in use", so it starts at 1.0.0 and gets a `CHANGELOG.md` entry.
- **V1, where it shows.** The page has no settings or about screen, so "Version x.y.z" goes in the footer of the one page, which needs no sign-in.
- **V2, single source.** The number is typed only in `package.json`. `scripts/build-version.mjs` copies it into `public/version.json` at build time (generated, git-ignored), and the footer reads it from `/version.json`. `package-lock.json` is left untouched so the number is not typed there either.
- **V3, fields.** `/version.json` holds exactly `version`, `commit` and `buildTime`. The commit is Netlify's `COMMIT_REF` at deploy time, or `git rev-parse HEAD` on a local build.
- **V5, existing tests.** The repo has no test suite. Its only existing check is `npm run build`, which validates `checklist.md`; that is what was run.

## Port onto newer main (2026-12-17)

- The first job's commits (`92fef2b`, `dd87876`) were cherry-picked onto `main` at `4735b23`. The four newer commits on `main` are unchanged.
- One clash, in the footer of `public/index.html`: `main` had removed "List from the Support Team Guide, <date>." The footer keeps `main`'s wording and adds only the version after it.
- The starting number stays 1.0.0. Nothing was released between the two jobs, so the changelog date stays as written.
