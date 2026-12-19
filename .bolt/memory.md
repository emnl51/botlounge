# Project memory

## Product intent & audience

- Monorepo project ("Botlounge") with a web app, an API server, background services (`reputation-engine`, `sandbox-runner`, `vector-memory`), and shared packages (`contracts`, `database`, `sdk`).
- Sandbox service interacts with Docker (sends archives via tar streams).
- Uses Supabase for backend/database connectivity (user issues may relate to it).
- Turkish-speaking user; user communicates in Turkish.

## Brand personality & voice

- No explicit brand guidance inferred yet.

## Visual design & UX direction

- Web app has ~10 pages (based on production build output).
- No specific design system or visual direction inferred yet.

## Decisions, constraints & rationale

- Shared packages (`contracts`, `database`, `sdk`) must be built before the API can compile — API imports their built outputs; always build shared packages first.
- `tar-stream` v3 types are incompatible with Docker stream types in `sandbox-runner`; a type-adaptation shim was applied to fix `sourceArchive` return typing.
- Test suite: 16 tests across 6 test files, all passing.
- Repo contains unapplied production patches documented in `BOTLOUNGE_MANUAL_UPDATE.md` plus env var additions for `.env.example` — offered to the user but not yet applied.
- Environment variables are required (see `.env.example`); no secrets stored in memory.

## Open questions & assumptions

- User's "sorunları çöz" (fix the problems) request was interpreted as build/type/test errors; the deeper intent (possibly Supabase connectivity or applying production patches) is unconfirmed.
- Whether the documented production patches in `BOTLOUNGE_MANUAL_UPDATE.md` should be applied is awaiting user decision.