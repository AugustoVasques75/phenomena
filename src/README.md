# Frontend source

The frontend is organized around a small application shell and feature-oriented modules.

- `app/` — application entry composition and global application-level styling.
- `features/` — user-facing capabilities. Feature modules will be introduced as their UI and behavior are implemented.
- `shared/` — reusable interface elements and utilities that are genuinely cross-feature.

Keep domain and processing logic independent of React where practical. The timeline, media, geometry, processing, and composition concepts are architectural boundaries; this scaffold does not implement or prescribe their internal algorithms.
