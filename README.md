# Markdown Presentation System

A React-based presentation system that converts Markdown files into interactive slideshow presentations. Write your slides in Markdown and embed live React components for interactive demos and visualizations.

## Features

- **Markdown-Based Slides** - Write presentations using standard Markdown syntax
- **Interactive Components** - Embed React components directly in your slides
- **Keyboard Navigation** - Full keyboard controls for seamless presentation flow
- **Syntax Highlighting** - Beautiful code blocks with syntax highlighting
- **Responsive Design** - Adapts to any screen size

## Getting Started

### Installation

```bash
npm install
```

### Running the Presentation

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the presentation.

### Building for Production

```bash
npm run build
```

## Creating Slides

Slides are written in Markdown and stored in `src/slides/` or `public/slides/`. Separate slides with `---`:

```markdown
# Welcome to My Presentation

This is the first slide.

---

## Second Slide

- Bullet points
- More content
- Interactive components

<Component:Counter step="1" initialValue="0" />

---

## Code Examples

```javascript
function hello() {
  console.log("Hello, World!");
}
```
```

### Front Matter

Add metadata to your slides using front matter:

```markdown
---
title: My Presentation
author: Your Name
theme: default
---

# First Slide
```

## Interactive Components

Embed React components using the special syntax:

```markdown
<Component:ComponentName prop="value" />
```

### Built-in Components

- **Counter** - Interactive counter with customizable step and initial value
  ```markdown
  <Component:Counter step="5" initialValue="0" />
  ```

- **Chart** - Simple bar chart for data visualization
  ```markdown
  <Component:Chart data="10,20,30,40" />
  ```

### Adding Custom Components

1. Create your component in `src/components/interactive/`
2. Register it in `src/registry/index.ts`:
   ```javascript
   registerComponent('MyComponent', MyComponent);
   ```
3. Use it in your slides:
   ```markdown
   <Component:MyComponent prop="value" />
   ```

## Keyboard Controls

- **Arrow Keys / Space** - Navigate between slides
- **F / F11** - Toggle fullscreen
- **M** - Toggle minimal mode (hide header/navigation)
- **1-9** - Jump to specific slides
- **Home / End** - Jump to first/last slide

## Project Structure

```
src/
├── components/
│   ├── SlideShow.tsx        # Main presentation container
│   ├── Slide.tsx            # Individual slide renderer
│   ├── Navigation.tsx       # Presentation controls
│   └── interactive/         # Interactive components
├── slides/                  # Markdown slide files
├── utils/
│   └── slideParser.ts       # Markdown processing
└── registry/
    └── componentRegistry.ts # Component registration system
```

## Technologies

- React 18
- TypeScript
- react-markdown with remark-gfm
- styled-components
- react-syntax-highlighter
