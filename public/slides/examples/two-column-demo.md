## layout: two-column

# Comparing Color Spaces

## RGB/Hex Color

RGB uses hardware-based color mixing:

- **Red**: 0-255
- **Green**: 0-255
- **Blue**: 0-255

Example: `#FF5733`

### Pros:

- Direct hardware mapping
- Simple for computers
- Universal support

### Cons:

- Unintuitive mixing
- No perceptual uniformity

<!-- column -->

## OKLCH Color

OKLCH uses perceptual color:

- **L**: Lightness (0-100%)
- **C**: Chroma (0-0.4)
- **H**: Hue (0-360°)

Example: `oklch(70% 0.15 250)`

### Pros:

- Perceptually uniform
- Predictable contrast
- Human-centric

### Cons:

- Newer standard
- Limited tooling

===

## layout: two-column

# Mixed Content Example

## Images & Text

You can combine different types of content in each column.

> "The best color space is the one that matches how humans perceive color."

This flexibility allows for creative presentation layouts!

<!-- column -->

## Interactive Demo

Try adjusting the counter:

<Component:Counter initial="10" step="10" />

### Data Visualization

<Component:Chart />

===

## layout: two-column

# Two-Column Layout Demo

## Left Column: Text & Lists

This is the left column. It can contain:

- **Text content** with markdown formatting
- Lists (ordered or unordered)
- Code blocks
- Images
- And more!

### Example Code

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

<!-- column -->

## Right Column: Interactive Components

This column shows interactive elements:

<Component:Counter initial="0" step="5" />

### Color Picker

<Component:ColorPicker />
