# Commit Conventions

Phenomena uses [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) as the basis for commit messages.

The specification defines the message structure. The project guidelines below provide writing preferences without restricting the vocabulary of commit types.

## Message Structure

```text
<type>[optional scope][optional !]: <description>

[optional body]

[optional footer(s)]
```

- **Type** identifies the kind of change. It is required by the format.
- **Scope** is optional and identifies the area affected, such as `timeline`, `geometry`, `media`, or `app`.
- **!** optionally marks a breaking change in the header.
- **Description** briefly summarizes the change.
- **Body** may provide context, motivation, or relevant implementation details.
- **Footers** may reference issues or describe breaking changes.

## Types Are Open

Conventional Commits does not define a closed vocabulary of types. Contributors and automated agents may use the type that most accurately describes the change.

The following are suggestions, not an exhaustive list or an allowlist:

| Suggested type | Typical use                                                   |
| -------------- | ------------------------------------------------------------- |
| `feat`         | Introduces a capability                                       |
| `fix`          | Corrects a defect                                             |
| `refactor`     | Restructures code without intending to change its behavior    |
| `perf`         | Improves performance                                          |
| `test`         | Adds or changes tests                                         |
| `docs`         | Changes documentation                                         |
| `build`        | Changes build tooling or dependencies                         |
| `ci`           | Changes continuous integration configuration                  |
| `chore`        | Performs maintenance that does not fit a more specific type  |
| `style`        | Makes formatting-only changes without changing meaning       |

Other types are equally acceptable when they communicate the change more precisely. Do not force a change into one of the examples when another type is more appropriate. Prefer consistent terminology for recurring kinds of work.

## Writing Guidelines

These are project style preferences, not additional requirements imposed by the Conventional Commits specification:

- Write commit messages in English.
- Prefer an imperative description, such as `add clip selection` or `correct frame extraction`.
- Keep the header concise; 72 characters is a useful guideline, not a hard limit.
- Do not end the description with a period.
- Use a scope when it adds useful context; omit it when it would be vague or redundant.
- Keep each commit focused on one coherent change.

## Breaking Changes

Mark a breaking change with `!` before the colon, and explain it in the body or with a `BREAKING CHANGE:` footer.

Example:

```text
feat(geometry)!: use normalized control coordinates

BREAKING CHANGE: control geometry coordinates are now normalized
to the source image dimensions.
```

The footer is useful even when `!` is present because it explains the impact. A `BREAKING CHANGE:` footer may also be used without `!`, as described by the specification.

## Examples

The examples illustrate possible messages; they do not define a restricted set of types.

```text
feat(timeline): add clip selection
fix(media): correct frame extraction
refactor(geometry): isolate segment generation
test(app): cover composition rendering
docs(architecture): describe processing boundaries
build: update Vite configuration
experiment(morphing): compare interpolation strategies
```

Use the structure consistently while choosing terminology that accurately represents the actual change.
