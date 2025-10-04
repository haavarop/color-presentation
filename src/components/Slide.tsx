import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styled from 'styled-components';
import { Slide as SlideType } from '../types/presentation';
import { getComponent, parseComponentProps, listComponents } from '../registry/componentRegistry';

const SlideContent = styled.div`
  max-width: 900px;
  width: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 2rem;

  /* Center content vertically when it fits, allow scroll when it doesn't */
  @media (min-height: 600px) {
    justify-content: center;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    text-align: center;
    font-weight: 300;
    background: linear-gradient(45deg, #fff, #f0f0f0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  h2 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    font-weight: 300;
    color: #f0f0f0;
  }

  h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
    font-weight: 400;
    color: #e0e0e0;
  }

  p {
    font-size: 1.5rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    color: #f5f5f5;
  }

  ul, ol {
    font-size: 1.3rem;
    line-height: 1.8;
    margin-bottom: 1.5rem;
    padding-left: 2rem;
  }

  li {
    margin-bottom: 0.5rem;
  }

  blockquote {
    border-left: 4px solid #4facfe;
    padding-left: 2rem;
    margin: 2rem 0;
    font-style: italic;
    font-size: 1.4rem;
    opacity: 0.9;
  }

  code {
    background: rgba(0, 0, 0, 0.3);
    padding: 0.2rem 0.5rem;
    border-radius: 0.25rem;
    font-family: 'Monaco', 'Consolas', monospace;
  }

  pre {
    margin: 2rem 0;
    border-radius: 0.5rem;
    overflow: hidden;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 2rem 0;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 0.5rem;
    overflow: hidden;
  }

  th, td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  th {
    background: rgba(255, 255, 255, 0.1);
    font-weight: 600;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 0.5rem;
    margin: 1rem 0;
  }

  .component-wrapper {
    margin: 2rem 0;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

interface SlideProps {
  slide: SlideType;
  onNextSlide: () => void;
  onPreviousSlide: () => void;
}

const Slide: React.FC<SlideProps> = ({ slide, onNextSlide, onPreviousSlide }) => {
  // Custom renderer for interactive components
  const components = {
    // Handle code blocks with syntax highlighting
    code({ node, inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || '');
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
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
              <p style={{ color: '#ff6b6b' }}>
                Component "{componentName}" not found. Available components: {listComponents().join(', ') || 'none'}
              </p>
            </div>
          );
        }
      }

      return <p {...props}>{children}</p>;
    }
  };

  return (
    <SlideContent>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {slide.content}
      </ReactMarkdown>
    </SlideContent>
  );
};

export default Slide;