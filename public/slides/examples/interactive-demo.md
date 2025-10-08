---
title: React Presentation Demo
author: Claude Code
theme: default
---

# Welcome to React Presentations! 🚀

A modern way to create interactive presentations using **Markdown** and **React components**.

---

## Features

- ✨ **Markdown-based slides** - Write slides in familiar Markdown syntax
- 🎮 **Interactive components** - Embed React components directly in slides
- ⌨️ **Keyboard navigation** - Arrow keys, space, and number keys
- 📱 **Responsive design** - Works on desktop and mobile
- 🎨 **Beautiful styling** - Modern gradients and animations

---

## Markdown Support

All standard markdown features are supported:

### Code Blocks

```javascript
const presentation = {
  slides: parseMarkdown(content),
  interactive: true,
  awesome: true
};
```

### Lists and Tables

| Feature | Status |
|---------|--------|
| Markdown | ✅ |
| React Components | ✅ |
| Syntax Highlighting | ✅ |
| Navigation | ✅ |

---

## Interactive Components

Here's a live counter you can interact with:

<Component:Counter initialValue="5" step="2" title="Live Demo Counter" />

Try clicking the buttons above! This is a real React component embedded in the slide.

---

## Color Picker Demo

<Component:ColorPicker title="Interactive Color Mixer" initialColor="#ff6b6b" />

---

## Chart Visualization

<Component:Chart title="Framework Popularity" />

---

## Navigation Tips

- **Arrow Keys** or **Space** - Navigate slides
- **F** or **F11** - Toggle fullscreen
- **Number Keys** (1-9) - Jump to specific slides
- **Home/End** - First/last slide

---

## Creating Your Own Slides

1. Write slides in Markdown format
2. Separate slides with `---`
3. Add front matter for metadata
4. Embed components with `<Component:ComponentName prop="value" />`
5. Register custom components in the registry

---

## Thank You!

Ready to create amazing presentations?

Start editing the markdown files and watch your slides come to life!

**Happy presenting! 🎉**