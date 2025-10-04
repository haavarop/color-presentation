import { Slide, PresentationConfig } from '../types/presentation';

export const parseMarkdownToSlides = (markdown: string): PresentationConfig => {
  // Split by horizontal rules (---) or heading separators
  const slideContents = markdown
    .split(/^---$/gm)
    .map(content => content.trim())
    .filter(content => content.length > 0);

  // Extract front matter if present (first slide)
  let metadata: Record<string, any> = {};
  let actualSlides = slideContents;

  if (slideContents[0] && slideContents[0].startsWith('---\n')) {
    // Parse YAML front matter (simple implementation)
    const frontMatterMatch = slideContents[0].match(/^---\n([\s\S]*?)\n---/);
    if (frontMatterMatch) {
      const frontMatter = frontMatterMatch[1];
      frontMatter.split('\n').forEach(line => {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length) {
          metadata[key.trim()] = valueParts.join(':').trim();
        }
      });
      actualSlides = [slideContents[0].replace(/^---\n[\s\S]*?\n---/, '').trim(), ...slideContents.slice(1)];
    }
  }

  const slides: Slide[] = actualSlides.map((content, index) => ({
    id: `slide-${index + 1}`,
    content: content.trim(),
    title: extractSlideTitle(content),
    metadata: {}
  }));

  return {
    title: metadata.title || 'Presentation',
    author: metadata.author,
    theme: metadata.theme || 'default',
    slides
  };
};

const extractSlideTitle = (content: string): string | undefined => {
  // Extract title from first heading
  const headingMatch = content.match(/^#\s+(.+)$/m);
  return headingMatch ? headingMatch[1] : undefined;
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
    console.error('Error loading slide file:', error);
    return '';
  }
};