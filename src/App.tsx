import React, { useEffect, useState } from "react";
import SlideShow from "./components/SlideShow";
import { parseMarkdownToSlides } from "./utils/slideParser";
import { initializeComponents } from "./registry";
import { PresentationConfig } from "./types/presentation";

function App() {
  const [presentation, setPresentation] = useState<PresentationConfig | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize interactive components
    initializeComponents();

    // Load example slides
    const loadSlides = async () => {
      try {
        // In development, we'll use the imported markdown
        // In production, you might want to fetch from public folder
        const response = await fetch("/slides/colors.md");
        let markdownContent: string;

        if (response.ok) {
          markdownContent = await response.text();
        } else {
          // Fallback to inline content for development
          markdownContent = `# Welcome to React Presentations! 🚀

A modern way to create interactive presentations using **Markdown** and **React components**.

---

## Features

- ✨ **Markdown-based slides** - Write slides in familiar Markdown syntax
- 🎮 **Interactive components** - Embed React components directly in slides
- ⌨️ **Keyboard navigation** - Arrow keys, space, and number keys
- 📱 **Responsive design** - Works on desktop and mobile
- 🎨 **Beautiful styling** - Modern gradients and animations

---

## Interactive Demo

<Component:Counter initialValue="0" step="1" title="Try this counter!" />

---

## Color Picker

<Component:ColorPicker title="Pick your favorite color" />

---

## Thank You!

Press **Space** or **→** to navigate between slides.
Press **F** for fullscreen mode.

**Happy presenting! 🎉**`;
        }

        const parsedPresentation = parseMarkdownToSlides(markdownContent);
        setPresentation(parsedPresentation);
      } catch (err) {
        console.error("Error loading slides:", err);
        setError("Failed to load presentation slides");
      }
    };

    loadSlides();
  }, []);

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
          color: "white",
          fontSize: "1.5rem",
        }}
      >
        Error: {error}
      </div>
    );
  }

  if (!presentation) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
          color: "white",
          fontSize: "1.5rem",
        }}
      >
        Loading presentation...
      </div>
    );
  }

  return <SlideShow presentation={presentation} />;
}

export default App;
