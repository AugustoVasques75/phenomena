# Source Code Instructions for AI Agents

These instructions apply to files under `src/` and complement the repository-root `AGENTS.md`.

## Before Modifying Source Code

- Read `src/README.md` for the source directory organization.
- Read the relevant feature or shared-area documentation before changing its implementation, when such documentation exists.
- Inspect neighboring code and tests before introducing or modifying patterns.

## Structure and Boundaries

- Keep application composition and global presentation concerns in `app/`.
- Organize user-facing functionality in `features/`; keep feature-specific components, state, and tests with their feature.
- Put resources in `shared/` only when they are genuinely reused across features.
- Keep framework-independent domain logic and processing code independent from React.
- Do not create subsystem directories merely to reserve names for functionality that has not been implemented.

## Implementation

- Preserve existing TypeScript strictness and project tooling conventions.
- Keep dependencies between features explicit.
- Do not move feature-specific behavior into shared code solely to reduce duplication.
- Add or update tests when changing observable behavior or established contracts.
