# AGENTS.md --- DineFlow Repository Instructions

## Project context

DineFlow is a full-stack restaurant website and restaurant-management
MVP.

Read `DINEFLOW_AI_WORKFLOW.md` before substantial work. Also read the
relevant files under `docs/` before implementing a feature.

## Approved stack

-   React + Vite + JavaScript
-   Tailwind CSS
-   React Router
-   Node.js + Express
-   MongoDB + Mongoose
-   JWT authentication
-   Git and GitHub

Do not change the stack or add major dependencies without the project
owner's approval.

## General rules for every agent

1.  Inspect the existing repository before making changes.
2.  Explain a concise implementation plan before substantial edits.
3.  Follow the existing folder structure and coding conventions.
4.  Make small, focused, reviewable changes.
5.  Do not overwrite or remove working code without a clear reason and
    approval.
6.  Do not edit files assigned to another agent unless coordination is
    explicit.
7.  Do not invent API endpoints, fields, or business rules.
8.  Read `docs/API_CONTRACT.md` before frontend/backend integration.
9.  Run relevant tests and report the actual result.
10. Do not claim a command, test, or deployment succeeded unless it was
    executed and verified.
11. Ask before destructive operations, production changes, or scope
    changes.
12. Never commit secrets, credentials, `.env` files, or real customer
    data.

## Frontend agent responsibilities

-   Work in `client/` unless explicitly assigned otherwise.
-   Use React + Vite + JavaScript and Tailwind CSS.
-   Build reusable components and clear page/layout separation.
-   Keep API calls in service modules rather than scattering fetch logic
    across components.
-   Handle loading, empty, success, and error states.
-   Follow the approved API contract.
-   Keep Phase 1 styling simple and consistent; do not spend time on
    elaborate animations.
-   Do not introduce Next.js-specific features.

## Backend agent responsibilities

-   Work in `server/` unless explicitly assigned otherwise.
-   Use Express routes, controllers, services, models, middleware, and
    validators consistently.
-   Validate input on the server.
-   Hash passwords securely.
-   Enforce authentication and authorization on protected routes.
-   Calculate prices and totals on the server.
-   Validate reservation capacity and conflicts on the server.
-   Use centralized error handling.
-   Return consistent response and error shapes defined in
    `docs/API_CONTRACT.md`.
-   Never expose secrets, passwords, or sensitive customer information.

## UI-generation tool guidance

When using v0, generate React-compatible UI that fits the existing Vite
project. Treat generated output as a reference or starting point. Review
imports, dependencies, routing, styling, and component structure before
integrating it.

## Git safety

-   Keep `main` stable.
-   Use feature branches for changes.
-   Do not have multiple agents edit the same files at the same time.
-   Review `git diff` before merging.
-   Never force-push, reset, clean, or delete user work without explicit
    approval.

## Completion report

At the end of each task, report:

-   What was implemented.
-   Files created or changed.
-   Commands and tests actually run.
-   Test results.
-   Known limitations or follow-up tasks.
-   Any API contract or documentation updates needed.
