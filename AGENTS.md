# Agent instructions

1. Read [docs/AI-DEVELOPMENT-HANDOFF.md](docs/AI-DEVELOPMENT-HANDOFF.md) before making changes, and update it after each major phase.
2. Never fabricate hardware specifications, inventory or telemetry. Every value in `src/hardware/specs.ts` needs a source; unknown data stays unknown.
3. 2D and 3D must be built from the same shared hardware model (`src/hardware/`).
4. Validate with `npx tsc --noEmit -p .`, `npm test` and `npm run build`, and check the rendered 2D and 3D output.
5. Commit the rebuilt `dist/netapp-ontap-card.js` with source changes; HACS serves it directly.
6. Do not tag or publish a release unless asked.
