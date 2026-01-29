# Repository Guidelines

## Project Structure & Module Organization

This repository is currently a blank workspace with no tracked source files or folders. When adding code, keep a predictable layout so future contributors can navigate quickly. Suggested structure:

- `src/` for application or library code
- `tests/` or `__tests__/` for automated tests
- `scripts/` for dev tooling and automation
- `docs/` for design notes or architecture docs
- `assets/` for static files (images, fixtures, sample data)

If you introduce a different layout, document it in this file and keep paths consistent.

## Build, Test, and Development Commands

No build or test commands are configured yet. After adding tooling, list the canonical commands here. Examples to adopt if relevant:

- `npm run build` to compile production assets
- `npm test` to run the full test suite
- `npm run dev` or `make dev` to start local development

## Coding Style & Naming Conventions

No formatting or linting rules are currently defined. When you add them, document the baseline rules here. A good default:

- Indentation: 2 spaces for JS/TS, 4 spaces for Python
- Filenames: kebab-case for folders, camelCase or PascalCase for modules
- Prefer a formatter (e.g., Prettier, Black, gofmt) and run it before commits

## Testing Guidelines

No test framework is configured yet. Once added, specify:

- Framework (e.g., Jest, Pytest, Go test)
- Naming pattern (e.g., `*.test.ts`, `test_*.py`)
- How to run unit vs. integration tests

## Commit & Pull Request Guidelines

There is no Git history to infer conventions from yet. Until established, use concise, descriptive commits (e.g., `feat: add initial scaffold`). For pull requests:

- Include a clear description of changes and rationale
- Link related issues or tasks when applicable
- Add screenshots or logs for UI/behavior changes

## Agent-Specific Instructions

If you add automation or agent workflows, document required tools, environment variables, and safe default commands here.
