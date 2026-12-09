# GitHub Auth Lock and Learning Path Per-User Saving

## 2026-12-09 kl. 18:25 — S3lDan1PS

### Oppgave
Verify how the Learning Path saving system works, connect Learning Path progress to the signed-in GitHub account (just like Daily Drills and Leaderboards), and enforce a strict GitHub sign-in lock so unauthenticated visitors can only view the Daily Drills homepage and cannot click anything except the "Sign in with GitHub" button. Publish the fix.

### Plan
- Bind Learning Path persistence in `src/core/learning-path.js` to the signed-in GitHub user (`byUser[login]`), automatically promoting any pre-existing local progress to the user's account on sign-in, resetting the active view on sign-out, and syncing `learningPathByUser` across devices via `/api/leaderboard` (`api/leaderboard.js` and `src/core/leaderboard.js`).
- Mark all Learning Path routes (`learning-path`, `learning-path-mode`, `language-learning`) as `auth: true` in `src/core/nav-history.js` and wrap all Learning Path route/lesson handlers in `requireAuth(...)` in `src/ui/app.js`.
- Lock all interactive buttons in the header, footer, mode tabs, and Daily Drills category cards (`disabled`, `aria-disabled="true"`, `.is-auth-locked`) when not signed in with GitHub (`!auth.isAuthenticated()`), leaving only `.sign-in-top-btn` ("Sign in with GitHub") enabled and clickable.
- Update and add automated unit tests in `tests/engine.test.js` and `tests/trainers.test.js`, commit, and push to `origin/main`.

### Resultat
- **Per-GitHub-User Learning Path Saving & Cloud Sync (`src/core/learning-path.js`, `src/core/leaderboard.js`, `api/leaderboard.js`, `src/ui/app.js`)**:
  - `createLearningPathStore` now isolates progress per GitHub account (`byUser[login]`) and exposes `setUser`, `getUserLogin`, `getAllUsersState`, `mergeRemoteLearningPath`, and `subscribe`.
  - Pre-existing unscoped local progress is automatically promoted to the first signed-in GitHub user's account, signing out (`auth.logout()`) resets the active view while keeping all saved user profiles intact, and `learningPathByUser` syncs with `/api/leaderboard` alongside leaderboard entries and preferences.
- **Strict GitHub Sign-In Lock (`src/core/nav-history.js`, `src/ui/app.js`, `src/ui/views.js`, `src/ui/styles.css`, `index.html`)**:
  - `learning-path`, `learning-path-mode`, and `language-learning` now have `auth: true` in `ROUTES`, and `goLearningPath`, `goLearningPathMode`, `startModeLesson`, `goLanguageLearning`, and `startLearningPathLesson` are guarded by `requireAuth(...)`.
  - When signed out (`!auth.isAuthenticated()`), `syncAuthLockState()` in `src/ui/app.js` and `categoriesView` in `src/ui/views.js` disable all header navigation buttons, theme toggle, mobile menu toggle, footer reset button, mode switcher tabs (`⚡ Daily Drills`, `🌱 Learning Path`), favorite stars, like/dislike buttons, and `Open <Category>` buttons, displaying a status banner while keeping only the top-right `Sign in with GitHub` button enabled and clickable.
- **Tests & Commit**:
  - All 134 automated tests in `npm test` pass (`tests/curriculum.test.js`, `tests/engine.test.js`, `tests/matrix.test.js`, `tests/morse.test.js`, `tests/trainers.test.js`).
  - Committed code and tests in `7f063c3`.

### Åpne punkter
- Ingen.
