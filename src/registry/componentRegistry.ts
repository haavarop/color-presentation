import React from 'react';
import { InteractiveComponent, ComponentProps } from '../types/presentation';

// Registry to store interactive components
const componentRegistry = new Map<string, React.ComponentType<ComponentProps>>();

export const registerComponent = (name: string, component: React.ComponentType<ComponentProps>) => {
  componentRegistry.set(name, component);
};

export const getComponent = (name: string): React.ComponentType<ComponentProps> | undefined => {
  return componentRegistry.get(name);
};

export const listComponents = (): string[] => {
  return Array.from(componentRegistry.keys());
};

// Helper function to parse component props from markdown
export const parseComponentProps = (propsString: string): ComponentProps => {
  const props: ComponentProps = {};

  // Simple prop parser - handles prop="value" format
  const propRegex = /(\w+)=["']([^"']*)["']/g;
  let match;

  while ((match = propRegex.exec(propsString)) !== null) {
    const [, key, value] = match;
    // Try to parse as JSON first, fallback to string
    try {
      props[key] = JSON.parse(value);
    } catch {
      props[key] = value;
    }
  }

  return props;
};