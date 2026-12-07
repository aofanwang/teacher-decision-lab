# Teacher Decision Lab

A React + TypeScript scenario-based learning platform for novice early childhood educators. Lesson 01, Navigating Classroom Conflict, is the available lesson. Responses stay in browser memory for the session.

Run `npm ci` and `npm run dev` with Node 22.13+ (or Node 24). Open the URL ending in `/teacher-decision-lab/`. Run `npm run build` to type-check and generate the static site in `dist/`.

The Pages workflow expects GitHub Actions as the Pages source. The Vite base matches the intended public project URL. Do not change the portfolio CTA until the deployed lesson and its assets have been verified.

Run `node --test tests/lesson-state.test.mjs` to check lesson progression. The classroom image is an AI-generated illustration of the fictional scenario.
