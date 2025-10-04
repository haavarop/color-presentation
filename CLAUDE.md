# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based presentation system that renders Markdown files as interactive slideshow presentations. The core concept allows users to write slides in Markdown while embedding live React components for interactive demos and visualizations.

## Development Commands

- `npm start` - Start development server at http://localhost:3000
- `npm run build` - Build for production
- `npm test` - Run tests in watch mode

## Core Architecture

### Slide System
- **SlideShow** (`src/components/SlideShow.tsx`) - Main presentation container managing state, keyboard navigation, and layout
- **Slide** (`src/components/Slide.tsx`) - Individual slide renderer that processes Markdown with custom component support
- **Navigation** (`src/components/Navigation.tsx`) - Fixed bottom navigation with arrow buttons and fullscreen toggle

### Markdown Processing
- **slideParser.ts** - Converts Markdown to slide objects, splitting on `---` separators and parsing front matter
- Uses `react-markdown` with `remark-gfm` for GitHub Flavored Markdown support
- Custom renderers handle syntax highlighting and component embedding

### Interactive Component System
The system's key innovation is embedding React components in Markdown using special syntax:
```markdown
<Component:ComponentName prop="value" step="2" />
```

**Component Registry** (`src/registry/componentRegistry.ts`):
- `registerComponent(name, component)` - Register components for use in slides
- `getComponent(name)` - Retrieve registered components
- `parseComponentProps(propsString)` - Parse component props from Markdown syntax

**Built-in Components** (`src/components/interactive/`):
- **Counter** - Interactive counter with customizable step and initial value
- **ColorPicker** - RGB color picker with live preview
- **Chart** - Simple bar chart for data visualization

### Presentation Controls
**Keyboard Navigation**:
- Arrow keys / Space - Navigate slides
- F / F11 - Toggle fullscreen
- M - Toggle minimal mode (hide header/navigation)
- Number keys 1-9 - Jump to specific slides
- Home/End - First/last slide

**Responsive Design**:
- Fixed bottom navigation that never disappears
- Scrollable slide content for long slides
- Adaptive centering based on screen height

## Slide Content

Slides are stored in `src/slides/` and `public/slides/`. The system first tries to fetch from `/slides/example.md`, then falls back to inline content. Slides support:

- Standard Markdown (headings, lists, tables, code blocks)
- Front matter metadata (title, author, theme)
- Syntax highlighting via `react-syntax-highlighter`
- Interactive React component embedding

## Adding New Interactive Components

1. Create component in `src/components/interactive/`
2. Register in `src/registry/index.ts` using `registerComponent()`
3. Use in Markdown with `<Component:YourComponentName prop="value" />`

## Styling

Uses `styled-components` with a modern gradient theme. The design features:
- Glass morphism effects with backdrop blur
- Responsive typography scaling
- Smooth transitions and hover effects
- Fixed navigation with proper z-indexing