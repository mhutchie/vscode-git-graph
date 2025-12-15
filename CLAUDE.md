# Git Graph - AI Assistant Development Guide

This document provides guidance for AI assistants (like Claude) working with the Git Graph codebase.

## Project Overview

**Git Graph** is a Visual Studio Code extension that visualizes Git repositories as interactive graphs. Users can view commit history, branches, tags, and perform Git operations directly from the graph interface.

- **Name**: git-graph
- **Publisher**: mhutchie
- **Version**: 1.30.0
- **Repository**: https://github.com/mhutchie/vscode-git-graph

## Architecture

This is a VSCode extension with a split architecture:

### Backend (Extension Host)
- **Language**: TypeScript
- **Entry Point**: `src/extension.ts`
- **Compiled Output**: `out/extension.js`
- **Runtime**: Node.js environment in VSCode Extension Host

### Frontend (Webview)
- **Language**: TypeScript
- **Entry Point**: `web/main.ts`
- **Compiled Output**: Minified JavaScript bundles
- **Runtime**: Webview (isolated browser context)

### Communication
- Frontend and backend communicate via message passing
- Backend has access to VSCode API and Git operations
- Frontend handles UI rendering and user interactions

## Key Files and Directories

```
vscode-git-graph-contd/
├── src/                    # Backend TypeScript source
│   ├── extension.ts        # Extension entry point, activation
│   ├── commands.ts         # VSCode command registrations
│   ├── gitGraphView.ts     # Main webview panel controller
│   ├── dataSource.ts       # Git data operations
│   ├── repoManager.ts      # Repository management
│   ├── extensionState.ts   # Persistent state management
│   ├── avatarManager.ts    # User avatar fetching/caching
│   ├── diffDocProvider.ts  # Diff document provider
│   ├── logger.ts           # Logging utilities
│   ├── types.ts            # TypeScript type definitions
│   └── utils/              # Utility modules
│
├── web/                    # Frontend TypeScript source
│   ├── main.ts             # Frontend entry point
│   └── ...                 # UI components and logic
│
├── tests/                  # Test files
│   ├── unit/               # Unit tests
│   └── integration/        # Integration tests
│
├── resources/              # Static resources (icons, images)
├── out/                    # Compiled backend output
├── package.json            # Extension manifest & dependencies
├── tsconfig.json           # TypeScript configuration
└── .eslintrc.json          # ESLint configuration
```

## Development Setup

### Prerequisites
1. **Node.js** (see `engines` in package.json for version requirements)
2. **VSCode** (^1.38.0 or later)
3. **ESLint extension** for VSCode

### Initial Setup
```bash
# Install dependencies
npm install

# Compile backend (required first time to generate types)
npm run compile-src

# Compile everything
npm run compile
```

### Build Scripts

| Script | Purpose |
|--------|---------|
| `npm run compile` | Compile both backend and frontend |
| `npm run compile-src` | Compile backend only (generates types for frontend) |
| `npm run compile-web` | Compile frontend with minification |
| `npm run compile-web-debug` | Compile frontend without minification |
| `npm run package-and-install` | Package as VSIX and install locally |

**Important**: Run `npm run compile-src` before working on frontend code to ensure type definitions are available.

## Code Structure Patterns

### Backend Code
- Uses VSCode Extension API (`vscode` module)
- Git operations through child processes
- State persistence via `ExtensionState`
- Event-driven architecture using `Event` and `EventEmitter` patterns

### Frontend Code
- No direct Node.js or VSCode API access
- Communicates with backend via `postMessage`
- Renders Git graph visualization
- Handles user interactions and context menus

### Type Definitions
- Shared types defined in `src/types.ts`
- Frontend accesses backend types via `GG` namespace after compilation
- Must compile backend before frontend when types change

## Testing

### Running Extension in Debug
1. Press **F5** to launch Extension Development Host
2. Open Git Graph in the new window
3. View Webview Developer Tools: `Developer: Open Webview Developer Tools`

### Packaging for Local Testing
```bash
# Install VSCE if needed
npm install -g vsce

# Update version in package.json (e.g., "1.30.0-alpha.0")
# Then package and install
npm run package-and-install

# Restart VSCode to use the installed version
```

## Git Integration

Git Graph interacts with Git through:
- **Command-line Git**: Spawns Git processes
- **git.path** setting: Respects user's configured Git path
- **Repository detection**: Automatically finds Git repositories in workspace
- **Git operations**: Fetch, merge, rebase, checkout, etc.

## Guidelines for AI-Assisted Development

### When Making Changes

1. **Read Before Modifying**
   - Always read files before proposing changes
   - Understand existing patterns and conventions
   - Check related files for context

2. **Type Safety**
   - If modifying backend types in `src/types.ts`, recompile backend before working on frontend
   - Ensure TypeScript compilation passes without errors
   - Don't use `any` unless absolutely necessary

3. **Avoid Over-Engineering**
   - Make minimal changes to address the specific issue
   - Don't add features beyond what was requested
   - Don't refactor surrounding code unless asked
   - Don't add comments/docs to unchanged code

4. **Security Considerations**
   - Validate user input at system boundaries
   - Be careful with command injection in Git operations
   - Sanitize file paths and commit messages
   - Avoid XSS vulnerabilities in webview rendering

5. **Testing Changes**
   - Test with F5 debug launch before packaging
   - Verify both frontend and backend functionality
   - Check Webview Developer Tools console for errors
   - Test Git operations on actual repositories

6. **Code Style**
   - Use "Format Document" in VSCode (follows project ESLint config)
   - Follow existing naming conventions
   - Match indentation and spacing of surrounding code

### Common Tasks

#### Adding a New Git Operation
1. Add command to backend (`src/commands.ts` or `src/dataSource.ts`)
2. Update types if needed (`src/types.ts`)
3. Add UI trigger in frontend (button, context menu)
4. Implement message passing between frontend/backend
5. Add error handling and user feedback

#### Modifying the Graph Display
1. Frontend changes in `web/` directory
2. May need to update backend data fetching
3. Recompile with `npm run compile-web-debug` for easier debugging
4. Use Webview Developer Tools to inspect rendering

#### Adding Extension Settings
1. Define in `package.json` under `contributes.configuration`
2. Access in backend via `vscode.workspace.getConfiguration('git-graph')`
3. Update documentation in README.md
4. Consider migration for existing users

## Additional Resources

- [Codebase Outline](https://github.com/mhutchie/vscode-git-graph/wiki/Codebase-Outline) - Detailed architecture documentation
- [Extension Settings](https://github.com/mhutchie/vscode-git-graph/wiki/Extension-Settings) - Complete settings reference
- [Contributing Guide](CONTRIBUTING.md) - Development workflow and guidelines
- [VSCode Extension API](https://code.visualstudio.com/api) - VSCode extension development reference

## Known Patterns

### Event Handling
- Backend uses custom `Event`/`EventEmitter` utilities (`src/utils/event.ts`)
- Frontend posts messages to backend, backend sends responses
- File watchers track repository changes (`src/repoFileWatcher.ts`)

### State Management
- Extension state persisted via `ExtensionState` (`src/extensionState.ts`)
- Workspace state vs. global state distinction
- State includes: view settings, code reviews, repository configurations

### Error Handling
- Logger utility for debugging (`src/logger.ts`)
- User-facing errors shown via VSCode notifications
- Backend errors logged to Output channel

## Notes for AI Assistants

- This extension has been actively maintained since 2019
- Large user base - changes should be conservative and well-tested
- Performance matters - this extension works with large repositories
- Accessibility features are important (see `enhanced-accessibility` setting)
- I18n is not currently supported - all strings are in English
- The codebase follows strict TypeScript and ESLint rules

When in doubt, refer to existing code patterns and ask for clarification before implementing significant architectural changes.
