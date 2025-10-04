import React, { useState } from 'react';
import styled from 'styled-components';

const ColorPickerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
`;

const ColorDisplay = styled.div<{ color: string }>`
  width: 200px;
  height: 200px;
  background: ${props => props.color};
  border-radius: 1rem;
  border: 3px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
`;

const ColorControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
`;

const SliderGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 300px;
`;

const SliderLabel = styled.label`
  color: white;
  font-weight: bold;
  min-width: 30px;
`;

const ColorSlider = styled.input`
  flex: 1;
  height: 8px;
  border-radius: 4px;
  outline: none;
  background: linear-gradient(90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000);

  &::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }

  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }
`;

const ValueDisplay = styled.span`
  color: white;
  font-family: monospace;
  min-width: 50px;
  text-align: right;
`;

const ColorValue = styled.div`
  color: white;
  font-family: monospace;
  font-size: 1.2rem;
  background: rgba(0, 0, 0, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
`;

interface ColorPickerProps {
  title?: string;
  initialColor?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  title = "Color Picker",
  initialColor = "#4facfe"
}) => {
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 79, g: 172, b: 254 };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  const initialRgb = hexToRgb(initialColor);
  const [r, setR] = useState(initialRgb.r);
  const [g, setG] = useState(initialRgb.g);
  const [b, setB] = useState(initialRgb.b);

  const currentColor = `rgb(${r}, ${g}, ${b})`;
  const currentHex = rgbToHex(r, g, b);

  return (
    <ColorPickerContainer>
      <h3 style={{ margin: 0, color: '#fff' }}>{title}</h3>
      <ColorDisplay color={currentColor} />
      <ColorControls>
        <SliderGroup>
          <SliderLabel>R:</SliderLabel>
          <ColorSlider
            type="range"
            min="0"
            max="255"
            value={r}
            onChange={(e) => setR(parseInt(e.target.value))}
          />
          <ValueDisplay>{r}</ValueDisplay>
        </SliderGroup>
        <SliderGroup>
          <SliderLabel>G:</SliderLabel>
          <ColorSlider
            type="range"
            min="0"
            max="255"
            value={g}
            onChange={(e) => setG(parseInt(e.target.value))}
          />
          <ValueDisplay>{g}</ValueDisplay>
        </SliderGroup>
        <SliderGroup>
          <SliderLabel>B:</SliderLabel>
          <ColorSlider
            type="range"
            min="0"
            max="255"
            value={b}
            onChange={(e) => setB(parseInt(e.target.value))}
          />
          <ValueDisplay>{b}</ValueDisplay>
        </SliderGroup>
        <ColorValue>{currentHex}</ColorValue>
      </ColorControls>
    </ColorPickerContainer>
  );
};

export default ColorPicker;