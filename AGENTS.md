# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project Overview

This is an Astro component library that provides drop-in Ethereum Comments Protocol integration for Astro blogs and websites. The package is named `ecp-astro` and provides three main Astro components for displaying and editing Web3-based comments.

## Architecture

### Component Structure
- **Astro Components** (`/src/*.astro`): Server-side rendered Astro components that handle hydration and mounting
  - `EthereumComments.astro`: Full-featured component with both display and editor
  - `EthereumCommentsEmbed.astro`: Display-only component for showing comments
  - `EthereumCommentsEditor.astro`: Editor-only component for writing comments

- **React Client Components** (`/src/client/*.tsx`): Client-side React components that get hydrated on the browser
  - `comments-embed.tsx`: Mounts the ECP SDK's CommentsEmbed component
  - `comments-editor.tsx`: Mounts the ECP SDK's Editor component with upload support

- **Type Definitions** (`/types/index.ts`): TypeScript interfaces for component props and configuration

### Key Dependencies
- `@ecp.eth/sdk`: Core SDK for Ethereum Comments Protocol
- `@ecp.eth/react-editor`: React-based rich text editor with Web3 features
- React, React DOM, Viem, Wagmi: Required peer dependencies for Web3 functionality
- `@tanstack/react-query`: For data fetching and caching

### Component Hydration Pattern
The Astro components generate unique IDs and pass props via data attributes, which are then picked up by client-side scripts that mount the React components using `ReactDOM.createRoot()`.

## Development Commands

```bash
# Install dependencies
bun install

# Testing
bun run type-check     # Check TypeScript types only
bun run test           # Run unit tests in watch mode
bun run test:run       # Run unit tests once
bun run test:types     # Check TypeScript types AND run tests
bun run test:ui        # Interactive test UI
bun run test:coverage  # Test coverage report
bun run test:build     # Build test Astro app to verify integration
bun run test:clean     # Clean test artifacts

# No build step required - this is a source-distributed package
# The package exports raw .astro and .tsx files that are compiled by the consumer's build process
```

## Package Structure

The package uses direct source exports rather than pre-built distributions:
- Main entry: `index.ts`
- Export paths defined in `package.json`:
  - `.`: Main exports (all components)
  - `./embed`: Just the embed component
  - `./editor`: Just the editor component
  - `./full`: The full-featured component

## Testing

The package includes comprehensive tests to ensure reliability:

### Test Structure
- **Unit Tests** (`test/unit/`): Type definitions, exports, and package structure validation
- **Integration Tests** (`test/test-app/`): Full Astro application that uses all components
- **Test Results**: 15 tests covering TypeScript types, component exports, and build verification

### Running Tests
- Use `bun run test:build` to verify the package works in a real Astro environment
- All tests must pass before making changes to ensure compatibility
- The test Astro app serves as both validation and usage examples

## Important Notes

- This package requires the consuming Astro project to have React integration configured (`@astrojs/react`)
- Components use client-side hydration with the `<script>` tag approach
- Styles are scoped within each component using Astro's built-in CSS scoping
- The package expects peer dependencies to be installed by the consumer
- Astro components use default exports, not named exports (e.g., `import EthereumCommentsEmbed from 'ecp-astro/embed'`)
- All component props are optional and have sensible defaults