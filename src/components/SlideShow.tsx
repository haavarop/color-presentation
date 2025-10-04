import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { PresentationConfig } from '../types/presentation';
import Slide from './Slide';
import Navigation from './Navigation';

const SlideShowContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  overflow: hidden;
  position: relative;
`;

const SlideContainer = styled.div<{ isMinimalMode: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  padding-bottom: ${props => props.isMinimalMode ? '2rem' : '5rem'}; /* Space for sticky navigation when visible */
  overflow-y: auto;
  overflow-x: hidden;
`;

const Header = styled.header`
  padding: 1rem 2rem;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 300;
`;

const SlideCounter = styled.div`
  font-size: 1rem;
  opacity: 0.8;
`;

interface SlideShowProps {
  presentation: PresentationConfig;
}

const SlideShow: React.FC<SlideShowProps> = ({ presentation }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMinimalMode, setIsMinimalMode] = useState(false);

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIndex(prev =>
      prev < presentation.slides.length - 1 ? prev + 1 : prev
    );
  }, [presentation.slides.length]);

  const goToPreviousSlide = useCallback(() => {
    setCurrentSlideIndex(prev => prev > 0 ? prev - 1 : prev);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < presentation.slides.length) {
      setCurrentSlideIndex(index);
    }
  }, [presentation.slides.length]);

  const toggleFullscreen = useCallback(() => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen]);

  const toggleMinimalMode = useCallback(() => {
    setIsMinimalMode(prev => !prev);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ':
          event.preventDefault();
          goToNextSlide();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          goToPreviousSlide();
          break;
        case 'f':
        case 'F11':
          event.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
        case 'M':
          event.preventDefault();
          toggleMinimalMode();
          break;
        case 'Home':
          event.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          event.preventDefault();
          goToSlide(presentation.slides.length - 1);
          break;
        default:
          // Number keys to jump to specific slides
          const slideNumber = parseInt(event.key);
          if (!isNaN(slideNumber) && slideNumber >= 1 && slideNumber <= 9) {
            event.preventDefault();
            goToSlide(slideNumber - 1);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [goToNextSlide, goToPreviousSlide, goToSlide, toggleFullscreen, toggleMinimalMode, presentation.slides.length]);

  const currentSlide = presentation.slides[currentSlideIndex];

  return (
    <SlideShowContainer>
      {!isMinimalMode && (
        <Header>
          <Title>{presentation.title}</Title>
          <SlideCounter>
            {currentSlideIndex + 1} / {presentation.slides.length}
          </SlideCounter>
        </Header>
      )}

      <SlideContainer isMinimalMode={isMinimalMode}>
        <Slide
          slide={currentSlide}
          onNextSlide={goToNextSlide}
          onPreviousSlide={goToPreviousSlide}
        />
      </SlideContainer>

      {!isMinimalMode && (
        <Navigation
          currentSlide={currentSlideIndex}
          totalSlides={presentation.slides.length}
          onNextSlide={goToNextSlide}
          onPreviousSlide={goToPreviousSlide}
          onToggleFullscreen={toggleFullscreen}
        />
      )}
    </SlideShowContainer>
  );
};

export default SlideShow;