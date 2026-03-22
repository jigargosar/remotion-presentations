# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```
pnpm run dev          # Start Remotion Studio (live preview)
pnpm run build        # Bundle for deployment
pnpm run lint         # ESLint + TypeScript type check (eslint src && tsc)
pnpm exec remotion render   # Render video to out/
pnpm exec remotion upgrade  # Upgrade all Remotion packages
```

## Architecture

Remotion project that creates videos using React components. Tailwind CSS v4 is enabled via webpack override.

1. `src/index.ts` — Entry point. Calls `registerRoot()` with the root component.
2. `src/Root.tsx` — Defines all `<Composition>` elements. Each composition specifies a video's id, component, dimensions (1280x720), fps (30), and duration in frames.
3. `src/Composition.tsx` — Video component(s) rendered by compositions.
4. `remotion.config.ts` — CLI config: JPEG output format, overwrite enabled, Tailwind v4 webpack integration via `@remotion/tailwind-v4`.
5. `src/index.css` — Global styles, imports Tailwind.

## Key Conventions

- You should add new videos by creating a component and registering a `<Composition>` in `Root.tsx`.
- You should use Tailwind classes for styling (v4 syntax — `@import "tailwindcss"` in CSS).
- Remotion config only applies to CLI usage; Node.js APIs require passing options directly.
- Rendered output goes to `out/` (gitignored).

## Stack

- Remotion 4.0.438, React 19, TypeScript (strict), Tailwind CSS v4
- ESLint via `@remotion/eslint-config-flat`, Prettier (2-space indent, no tabs)
- pnpm
