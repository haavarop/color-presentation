import { Slide, PresentationConfig } from "../types/presentation";

export const parseMarkdownToSlides = (markdown: string): PresentationConfig => {
  // Extract global front matter if present (at the very start)
  let metadata: Record<string, any> = {};
  let contentAfterGlobalFrontMatter = markdown;

  const globalFrontMatterMatch = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  if (globalFrontMatterMatch) {
    const frontMatter = globalFrontMatterMatch[1];
    frontMatter.split("\n").forEach((line) => {
      const [key, ...valueParts] = line.split(":");
      if (key && valueParts.length) {
        metadata[key.trim()] = valueParts.join(":").trim();
      }
    });
    contentAfterGlobalFrontMatter = markdown
      .replace(/^---\n[\s\S]*?\n---\n/, "")
      .trim();
  }

  // Split by slide separator: ===
  const slideContents = contentAfterGlobalFrontMatter
    .split(/\n={3,}\n/)
    .map((content) => content.trim())
    .filter((content) => content.length > 0);

  const slides: Slide[] = slideContents.map((content, index) => {
    const slideMetadata = extractSlideMetadata(content);
    return {
      id: `slide-${index + 1}`,
      content: slideMetadata.cleanContent,
      title: extractSlideTitle(content),
      layout: slideMetadata.layout || "default",
      metadata: slideMetadata.metadata,
    };
  });

  return {
    title: metadata.title || "Presentation",
    author: metadata.author,
    theme: metadata.theme || "default",
    slides,
  };
};

const extractSlideTitle = (content: string): string | undefined => {
  // Extract title from first heading
  const headingMatch = content.match(/^#\s+(.+)$/m);
  return headingMatch ? headingMatch[1] : undefined;
};

const extractSlideMetadata = (
  content: string
): {
  layout: "default" | "two-column";
  cleanContent: string;
  metadata: Record<string, any>;
} => {
  let layout: "default" | "two-column" = "default";
  const metadata: Record<string, any> = {};
  let cleanContent = content;

  console.log("content:");
  console.log(content);

  // Check if slide starts with front matter (---)
  const frontMatterMatch = content.match(/^---\n([\s\S]*?)\n---\n/);

  if (frontMatterMatch) {
    const frontMatter = frontMatterMatch[1];

    // Parse front matter lines
    frontMatter.split("\n").forEach((line) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      const [key, ...valueParts] = trimmedLine.split(":");
      if (key && valueParts.length) {
        const value = valueParts.join(":").trim();
        const trimmedKey = key.trim();

        if (trimmedKey === "layout") {
          if (value === "two-column") {
            layout = "two-column";
          }
        } else {
          metadata[trimmedKey] = value;
        }
      }
    });

    // Remove front matter from content
    cleanContent = content.replace(/^---\n[\s\S]*?\n---\n/, "").trim();
  } else {
    // Alternative format: Check for heading-style metadata (formatter-resistant)
    // Matches: ## layout: two-column (at the start of the slide)
    const headingMetadataMatch = content.match(/^##\s+layout:\s*([^\n]+)\n/);

    if (headingMetadataMatch) {
      const layoutValue = headingMetadataMatch[1].trim();
      if (layoutValue === "two-column") {
        layout = "two-column";
      }
      // Remove the metadata heading from content
      cleanContent = content.replace(/^##\s+layout:\s*[^\n]+\n\n?/, "").trim();
    }
  }

  return { layout, cleanContent, metadata };
};

export const loadSlideFromFile = async (filePath: string): Promise<string> => {
  // In a real app, this would fetch from the file system or network
  // For now, we'll simulate with fetch for public files
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to load slide file: ${filePath}`);
    }
    return await response.text();
  } catch (error) {
    console.error("Error loading slide file:", error);
    return "";
  }
};
