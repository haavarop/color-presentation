import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styled from 'styled-components';

const LayoutContainer = styled.div`
  max-width: 1200px;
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
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 3rem;
  text-align: center;
  font-weight: 300;
  background: linear-gradient(45deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ColumnsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  flex: 1;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Column = styled.div`
  h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
    font-weight: 300;
    color: #f0f0f0;
  }

  h3 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
    font-weight: 400;
    color: #e0e0e0;
  }

  p {
    font-size: 1.3rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    color: #f5f5f5;
  }

  ul, ol {
    font-size: 1.2rem;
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
    font-size: 1.2rem;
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

interface TwoColumnLayoutProps {
  content: string;
  components: any;
}

const TwoColumnLayout: React.FC<TwoColumnLayoutProps> = ({ content, components }) => {
  // Extract title (first H1)
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : '';

  // Remove title from content
  let remainingContent = content;
  if (titleMatch) {
    remainingContent = content.replace(/^#\s+.+$/m, '').trim();
  }

  // Split content by <!-- column --> marker (including newlines around it)
  const columnSplit = remainingContent.split(/\n?\s*<!--\s*column\s*-->\s*\n?/i);
  const leftContent = columnSplit[0]?.trim() || '';
  const rightContent = columnSplit[1]?.trim() || '';

  // If no column split marker found, put all content in left column
  const hasColumnSplit = remainingContent.includes('<!-- column -->') || remainingContent.includes('<!--column-->');

  return (
    <LayoutContainer>
      {title && <Title>{title}</Title>}
      <ColumnsContainer>
        <Column>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={components}
          >
            {leftContent}
          </ReactMarkdown>
        </Column>
        <Column>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={components}
          >
            {hasColumnSplit ? rightContent : ''}
          </ReactMarkdown>
        </Column>
      </ColumnsContainer>
    </LayoutContainer>
  );
};

export default TwoColumnLayout;
