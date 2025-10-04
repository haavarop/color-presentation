import React from 'react';
import styled from 'styled-components';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

const NavigationContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem 2rem;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(15px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 1000;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Button = styled.button<{ disabled?: boolean }>`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.5 : 1};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }
`;

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNextSlide: () => void;
  onPreviousSlide: () => void;
  onToggleFullscreen: () => void;
}

const Navigation: React.FC<NavigationProps> = ({
  currentSlide,
  totalSlides,
  onNextSlide,
  onPreviousSlide,
  onToggleFullscreen
}) => {
  const canGoPrevious = currentSlide > 0;
  const canGoNext = currentSlide < totalSlides - 1;

  return (
    <NavigationContainer>
      <ButtonGroup>
        <Button
          onClick={onPreviousSlide}
          disabled={!canGoPrevious}
          title="Previous slide (← or Backspace)"
        >
          <ChevronLeft size={20} />
        </Button>
        <Button
          onClick={onNextSlide}
          disabled={!canGoNext}
          title="Next slide (→ or Space)"
        >
          <ChevronRight size={20} />
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button
          onClick={onToggleFullscreen}
          title="Toggle fullscreen (F or F11)"
        >
          <Maximize size={20} />
        </Button>
      </ButtonGroup>
    </NavigationContainer>
  );
};

export default Navigation;