# NexusAuth

A responsive authentication-portal interface built with **React 19, TypeScript, Tailwind CSS, and Vite**. The project explores reusable UI components, form validation, responsive layouts, and accessibility-focused interaction design.

![NexusAuth preview](client/public/images/auth-hero-bg.jpg)

## Project focus

NexusAuth is a front-end portfolio project for a modern sign-in experience. The current implementation provides the interface and interaction patterns that can later be connected to a production authentication service.

## Features

- Responsive authentication layout for desktop, tablet, and mobile screens.
- Reusable React components with TypeScript types.
- Client-side form validation and clear feedback states.
- Password visibility toggle and loading-state interactions.
- Keyboard-friendly controls, semantic markup, ARIA labels, and high-contrast design choices.
- Dark glassmorphism-inspired visual system with reusable design tokens.
- Prepared integration points for external authentication providers.

## Technology stack

| Area | Technologies |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Build tool | Vite |
| UI components | shadcn/ui, Lucide React |
| Routing | Wouter |
| Package manager | pnpm |

## Getting started

### Prerequisites

- Node.js 18 or newer
- pnpm

### Installation

```bash
git clone https://github.com/codebyamine/nexus-auth-portal.git
cd nexus-auth-portal
pnpm install
pnpm dev
```

Open the local URL shown by Vite in your browser. To create a production build:

```bash
pnpm build
pnpm preview
```

## Project structure

```text
client/
├── public/       # Static assets
└── src/
    ├── components/ # Reusable UI components
    ├── contexts/   # Shared application state
    ├── hooks/      # Reusable React hooks
    ├── lib/        # Utilities
    ├── pages/      # Page-level views
    ├── App.tsx
    └── main.tsx
server/            # Server-side project area
shared/            # Shared types and constants
```

## Notes on scope

This repository currently demonstrates the client-side experience. A real authentication backend, secure session handling, rate limiting, and provider credentials should be added before production use.

## Author

**Amine Ghanjfa** — [GitHub](https://github.com/codebyamine) · [LinkedIn](https://www.linkedin.com/in/amine-ghanjfa-82a33833b/)
