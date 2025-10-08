export interface Slide {
  id: string;
  content: string;
  title?: string;
  layout?: 'default' | 'two-column';
  metadata?: Record<string, any>;
}

export interface PresentationConfig {
  title: string;
  author?: string;
  theme?: string;
  slides: Slide[];
}

export interface ComponentProps {
  [key: string]: any;
}

export interface InteractiveComponent {
  name: string;
  component: React.ComponentType<ComponentProps>;
}