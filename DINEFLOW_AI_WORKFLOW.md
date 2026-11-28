# DineFlow AI Development Workflow

## 1. Project purpose

DineFlow is a reusable, full-stack restaurant website and
restaurant-management platform.

The project has three delivery phases:

-   **Phase 1 --- Functional MVP:** Build and verify the complete core
    functionality with a simple, consistent UI.
-   **Phase 2 --- UI/UX upgrade:** Improve the visual design without
    breaking Phase 1 functionality.
-   **Phase 3 --- Deployment and commercialization:** Dockerize,
    automate CI/CD, deploy, secure, document, and prepare the product
    for customization by restaurant clients.

## 2. Agreed technology direction

Use these technologies unless the project owner approves a change:

-   Frontend: React + Vite
-   Language: JavaScript
-   Styling: Tailwind CSS
-   Routing: React Router
-   Backend: Node.js + Express
-   Database: MongoDB + Mongoose
-   Authentication: JWT with securely hashed passwords
-   Image storage: Cloudinary (when configured)
-   API testing: Postman or an equivalent REST client
-   Version control: Git + GitHub
-   Later deployment: Docker, Docker Compose, GitHub Actions, Nginx, and
    a cloud VM

Do not silently switch the frontend to Next.js, TypeScript, another CSS
framework, or another database. Ask the project owner before changing
the agreed stack.

## 3. AI tool responsibilities

### ChatGPT --- Technical advisor and reviewer

-   Help clarify requirements, user stories, use cases, architecture,
    and acceptance criteria.
-   Explain technical concepts in Sinhala when requested, retaining
    standard English technical terms.
-   Review proposed designs, API contracts, code diffs, security, and
    test results.
-   Identify risks and recommend focused fixes.
-   Do not claim to have inspected or changed repository files unless
    those files were actually provided or accessed.

### v0 --- UI concept and component generator

-   Generate visual concepts, page layouts, and React component starting
    points.
-   Focus on customer-facing pages and admin dashboard visual design.
-   Follow the agreed React + Vite + JavaScript + Tailwind stack.
-   Do not introduce Next.js-specific APIs, server components, server
    actions, or unrelated dependencies.
-   Treat generated code as a starting point: inspect and adapt it to
    the existing project.
-   Do not overwrite working application code without approval.

### Codex --- Frontend lead

-   Own the React frontend implementation and frontend architecture.
-   Integrate approved v0 concepts into the existing client application.
-   Build reusable components, layouts, routes, forms, and frontend
    state.
-   Integrate with the agreed backend API contract.
-   Preserve existing working functionality and conventions.
-   Add or update frontend tests where practical.

### Google Antigravity --- Backend, integration, and functional-testing lead

-   Own Node.js, Express, Mongoose models, backend routes, controllers,
    services, and validation.
-   Implement authentication, authorization, and business rules.
-   Implement and test menu, category, reservation, order, and
    restaurant-settings APIs.
-   Coordinate API contracts with the frontend lead.
-   Verify end-to-end flows in the browser when browser testing is
    available.
-   Do not redesign or overwrite frontend components unless explicitly
    assigned.

These are task responsibilities, not a claim that the tools
automatically share context or coordinate with one another. The project
owner must provide the same current specifications to each tool.

## 4. Shared project documents

Keep these documents in the repository:

-   `AGENTS.md` --- instructions that coding agents must follow.
-   `DINEFLOW_AI_WORKFLOW.md` --- team responsibilities and
    collaboration process.
-   `docs/PROJECT_REQUIREMENTS.md` --- approved product scope and use
    cases.
-   `docs/DATABASE_SCHEMA.md` --- approved collections, fields,
    relationships, and constraints.
-   `docs/API_CONTRACT.md` --- endpoints, request/response formats,
    status codes, and authorization rules.
-   `docs/DECISIONS.md` --- important architecture and product
    decisions.

If an approved decision changes, update the relevant document and tell
all agents to reread it.

## 5. Collaboration process

For every feature, follow this sequence:

1.  The project owner defines the feature and its acceptance criteria.
2.  ChatGPT helps clarify requirements and edge cases.
3.  The relevant agent inspects the existing code and proposes a plan.
4.  The project owner approves the plan.
5.  Backend and frontend work are split using the agreed API contract.
6.  Each agent works in its assigned files and Git branch/worktree.
7.  Changes are reviewed before merging.
8.  Run relevant unit, API, and integration tests.
9.  The project owner manually verifies the feature.
10. Commit the verified result and update documentation.

Do not assume v0, Codex, Antigravity, and ChatGPT automatically share
project context. Supply relevant documents and API contracts to each
tool.

## 6. Git and file-safety rules

-   Keep `main` stable.
-   Use feature branches, for example:
    -   `feature/menu-api`
    -   `feature/menu-ui`
    -   `feature/reservations`
-   Avoid having two agents edit the same files simultaneously.
-   Prefer separate Git worktrees when agents must work in parallel on
    the same repository.
-   Review `git diff` before accepting changes.
-   Do not force-push, delete branches, reset user changes, or overwrite
    files without explicit approval.
-   Never commit secrets, `.env` files, API keys, credentials, or real
    customer data.
-   Keep `.env.example` populated with placeholder values only.

## 7. API coordination rules

Before frontend integration, agree on:

-   HTTP method and endpoint path.
-   Authentication requirements.
-   Request body and query parameters.
-   Response shape and field names.
-   Validation rules.
-   Error response shape and HTTP status codes.
-   Pagination and filtering behavior, where applicable.

The frontend must not invent endpoints or response fields. If the API
contract is unclear, ask before implementing the integration.

## 8. Phase 1 scope

Build a functional MVP with simple, usable styling:

### Customer website

-   Homepage and restaurant information.
-   Menu listing, category filtering, and search.
-   Food details.
-   Cart and checkout/order submission.
-   Table reservation request.
-   Contact information.

### Admin application

-   Secure admin login.
-   Dashboard with real database-backed summary figures.
-   Category CRUD.
-   Menu-item CRUD and availability management.
-   Reservation list and confirm/reject workflow.
-   Order list and order-status workflow.
-   Restaurant settings and opening hours.

### Phase 1 exclusions unless separately approved

-   Complex animations and premium visual effects.
-   Multi-restaurant SaaS tenancy.
-   Advanced staff permissions.
-   Live delivery tracking.
-   Production payment processing.
-   SMS automation.

Online payments can be added after the core order workflow is stable.
Use a sandbox/test environment before any real payment processing.

## 9. Quality and security requirements

-   Validate all untrusted input on the server.
-   Hash passwords using a suitable password-hashing algorithm.
-   Protect admin routes with authentication and authorization.
-   Never trust prices, totals, roles, or booking availability supplied
    only by the browser.
-   Calculate order totals on the server using current database prices.
-   Check reservation capacity and conflicts on the server.
-   Use centralized error handling and safe error messages.
-   Apply sensible rate limiting to authentication and public submission
    endpoints.
-   Do not expose secrets or internal stack traces to clients.
-   Add indexes where useful and avoid leaking private customer
    information.
-   Test invalid input, unauthorized access, missing records, and
    failure cases.

## 10. Definition of done

A feature is complete only when:

-   Its acceptance criteria are met.
-   Frontend and backend integration works.
-   Validation and error states are handled.
-   Relevant tests pass.
-   No known critical security issue remains.
-   The project owner has manually verified the workflow.
-   Documentation is updated where necessary.
-   Changes are reviewed and committed.

## 11. Working style

-   Work one feature at a time.
-   Inspect before editing.
-   Plan before implementation.
-   Prefer small, reviewable changes.
-   Explain changed files and important decisions.
-   Ask before making destructive or scope-changing decisions.
-   Do not claim tests passed unless they were actually run.
