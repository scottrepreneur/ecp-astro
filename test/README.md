# Test Suite

This directory contains all tests for the ecp-astro package.

## Structure

```
test/
├── README.md                    # This file
├── setup.ts                     # Test setup and mocks
├── vitest.config.ts            # Unit test configuration
├── vitest.config.integration.ts # Integration test configuration
├── integration-simple.test.ts  # Build output integration tests
├── unit/                       # Unit tests
│   ├── types.test.ts           # TypeScript type tests
│   └── build.test.ts           # Build and export tests
└── test-app/                   # Test Astro application
    ├── package.json            # Test app dependencies
    ├── astro.config.mjs        # Astro configuration
    └── src/pages/              # Test pages using components
```

## Running Tests

From the project root:

### Unit Tests (Fast)
```bash
# Run tests in watch mode
bun run test

# Run tests once
bun run test:run

# Run with UI
bun run test:ui

# Run with coverage
bun run test:coverage
```

### Integration Tests (Slow - requires build)
```bash
# Build the test Astro app
bun run test:build

# Run build output validation tests
bun run test:integration

# Clean test artifacts
bun run test:clean
```

## What Gets Tested

### Unit Tests (41 tests)
- ✅ TypeScript type definitions and edge cases
- ✅ Package exports and structure validation  
- ✅ Dependency declarations
- ✅ Component file existence
- ✅ Unique ID generation logic
- ✅ Props serialization and parsing
- ✅ URL handling (current URL vs custom URI)
- ✅ Component instance management
- ✅ Interactive element discovery
- ✅ Error handling scenarios

### Integration Tests (8 tests)
- ✅ Full Astro build process
- ✅ Generated HTML contains components
- ✅ Component CSS classes included
- ✅ React hydration scripts present
- ✅ Component markup structure correct

### Build Verification
- ✅ Test app installs successfully
- ✅ Components compile without errors
- ✅ Generated HTML contains components
- ✅ Client-side hydration works

## Files You Can Safely Remove

After this reorganization, the following files are no longer needed:
- ❌ `test.sh` (replaced by proper test commands)
- ❌ `TEST_README.md` (replaced by this file)
- ❌ Any test files that were in `src/` (moved to `test/unit/`)