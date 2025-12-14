# snapshot-tests

React component snapshot testing with Jest + React Testing Library.

## What this shows
- Snapshot tests for UI components
- When to use snapshots vs behavioral assertions
- Snapshot update workflow
- Inline snapshots for small components

## How to run

npm install
npm test
npm test -- --updateSnapshot
npm test -- -u
npm test -- --testPathPattern=Badge
CI=true npm test

## When to use snapshots

DO use for complex render output and catching unintended structural regressions.
DO NOT use for large page-level renders or components with dynamic dates/IDs.
