# Instructions for AI Agents

These instructions apply to the entire repository unless a more specific `AGENTS.md` adds or overrides guidance for its directory.

## Before Making Changes

- Read `README.md` to understand the project purpose and repository conventions.
- Read the relevant directory-level README and `AGENTS.md` files before modifying files in that area.
- Consult existing documentation and architectural decisions before proposing or making structural changes.
- Inspect the existing implementation before describing its behavior or changing its contracts.

## Project Conventions

- Preserve established architectural decisions and invariants.
- Do not invent requirements, undocumented behavior, or implementation details.
- Keep domain and processing logic independent from the React presentation layer.
- Avoid introducing abstractions or directory structures without a concrete need.
- Keep changes focused on the requested task.
- Update relevant documentation when changing documented contracts or established behavior.
- Follow `docs/development/COMMIT_CONVENTIONS.md` when creating commit messages.
- Do not claim that commands, tests, builds, or local changes were performed unless they were actually executed.

## Documentation

- Follow the instructions in `docs/AGENTS.md` when creating or modifying documentation under `docs/`.
- Use the existing documentation templates where applicable.
- Distinguish confirmed decisions from proposals, assumptions, and unresolved questions.
