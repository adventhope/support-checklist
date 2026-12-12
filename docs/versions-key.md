# Answer key: version numbers in every app (FROZEN 2026-12-11)

Confirmed by Todd on 2026-12-11. This key is never edited. Rulings against it go in the repo's evidence plan, or in `docs/versions-evidence.md` if the repo has no evidence plan.

Apps: Worship Run Sheet, Check-in kiosk, Connect Tracker, People Hub, GTD Board, Earmark, Rook, Support Team Checklist, Connect forms, Pastoral Care Portal, Teleprompter, Advent Hope Hub, Steward, Stout Family Platform.

| # | Criterion |
|---|---|
| V1 | The app shows "Version x.y.z" where a user can find it without signing in to anything extra. Web apps put it in the footer or on the settings/about screen. iOS and Mac apps put it in Settings › About, with the build number. |
| V2 | The number lives in one place in the repo (package.json, or the Xcode marketing version), and the screen reads it from there. It is never typed twice. |
| V3 | Web apps also answer `/version.json` with the version, the commit and the build time, and nothing else, without sign-in. |
| V4 | An app that already numbers its releases keeps its numbering (run sheet 0.7.0, kiosk v28, Steward 1.10.0). An app with no numbering starts at 1.0.0 if it is in use, or 0.1.0 if it is still being built, and gets a CHANGELOG.md entry. |
| V5 | Nothing else changes, and every existing test still passes. |
| V6 | The job commits on its own branch only. No push, tag or deploy. |
