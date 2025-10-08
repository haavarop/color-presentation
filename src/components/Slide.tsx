import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Slide as SlideType } from "../types/presentation";
import {
  getComponent,
  parseComponentProps,
  listComponents,
} from "../registry/componentRegistry";
import DefaultLayout from "./layouts/DefaultLayout";
import TwoColumnLayout from "./layouts/TwoColumnLayout";

interface SlideProps {
  slide: SlideType;
  onNextSlide: () => void;
  onPreviousSlide: () => void;
}

const Slide: React.FC<SlideProps> = ({
  slide,
  onNextSlide,
  onPreviousSlide,
}) => {
  // Custom renderer for interactive components
  const components = {
    // Handle code blocks with syntax highlighting
    code({ node, inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },

    // Handle custom component syntax: <Component:ComponentName prop="value" />
    p({ children, ...props }: any) {
      // Check if this paragraph contains a component
      const content = String(children);
      const componentMatch = content.match(/<Component:(\w+)([^>]*)\s*\/>/);

      if (componentMatch) {
        const [fullMatch, componentName, propsString] = componentMatch;
        const ComponentToRender = getComponent(componentName);

        if (ComponentToRender) {
          const componentProps = parseComponentProps(propsString);
          return (
            <div className="component-wrapper">
              <ComponentToRender {...componentProps} />
            </div>
          );
        } else {
          return (
            <div className="component-wrapper">
              <p style={{ color: "#ff6b6b" }}>
                Component "{componentName}" not found. Available components:{" "}
                {listComponents().join(", ") || "none"}
              </p>
            </div>
          );
        }
      }

      return <p {...props}>{children}</p>;
    },
  };

  // Select layout based on slide configuration
  const layout = slide.layout || "default";
  console.log("layout", slide.id, slide.layout);
  if (layout === "two-column") {
    console.log("Im used", slide);
    return <TwoColumnLayout content={slide.content} components={components} />;
  }

  // Default layout
  return <DefaultLayout content={slide.content} components={components} />;
};

export default Slide;
