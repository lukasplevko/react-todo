# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun install        # Install dependencies
bun run dev        # Start both the Bun server (port 3000) and Parcel dev server (port 1234) in parallel
```

No test or lint scripts are configured.

## Architecture

This is a React + Bun todo app. The client and server are intentionally decoupled — the server (`server/server.ts`) exposes only a `/figlet` ASCII art endpoint and is not called by the frontend.

**Frontend stack:** React 19, TypeScript, Parcel (bundler), plain CSS

**State:** All todo state lives in `client/app/hooks/useTodos.tsx` — a single custom hook using `React.useState` with a `Map<string, ITodoItem>` as the data structure. There is no persistence; state is lost on refresh.

**Component tree:**
```
App
└── TodoLayout
    ├── TodoSearch
    └── TodoItems
        ├── AddNewTodo  (conditionally rendered)
        └── TodoItem[]
```

**CSS convention:** Each component has a co-located CSS file in its own folder (e.g. `AddNewTodo/add-new-todo.css`).

**TypeScript:** Strict mode enabled with `noUnusedLocals`, `noUnusedParameters`, and `noUncheckedIndexedAccess` — keep these clean.
