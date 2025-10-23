import React, { useState } from "react";
import styled from "styled-components";
import * as d3 from "d3-color";

const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
`;

const SliderContainer = styled.div`
  margin-bottom: 2rem;
`;

const Label = styled.label`
  display: block;
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
`;

const Slider = styled.input`
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.2);
  outline: none;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }

  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
`;

const Value = styled.span`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin-left: 1rem;
`;

const ComparisonGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 1rem;
`;

const ColorSystem = styled.div``;

const SystemTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
`;

const ColorStrip = styled.div`
  display: flex;
  height: 100px;
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.2);
`;

const ColorBox = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
`;

interface OklchUniformityProps {
  initialLightness?: number;
}

const OklchUniformity: React.FC<OklchUniformityProps> = ({
  initialLightness = 60,
}) => {
  const [lightness, setLightness] = useState(initialLightness);

  // Define hues to showcase
  const hues = [
    { angle: 60, name: "Yellow" },
    { angle: 120, name: "Green" },
    { angle: 240, name: "Blue" },
  ];

  return (
    <Container>
      <SliderContainer>
        <Label>
          Lightness: <Value>{lightness}%</Value>
        </Label>
        <Slider
          type="range"
          min="20"
          max="90"
          value={lightness}
          onChange={(e) => setLightness(Number(e.target.value))}
        />
      </SliderContainer>

      <ComparisonGrid>
        <ColorSystem>
          <SystemTitle>HSL</SystemTitle>
          <ColorStrip>
            {hues.map((hue) => {
              const color = d3.hsl(hue.angle, 1, lightness / 100).toString();
              return (
                <ColorBox
                  key={`hsl-${hue.angle}`}
                  style={{ backgroundColor: color }}
                >
                  {hue.name}
                </ColorBox>
              );
            })}
          </ColorStrip>
        </ColorSystem>

        <ColorSystem>
          <SystemTitle>OKLCH</SystemTitle>
          <ColorStrip>
            {hues.map((hue) => {
              const l = lightness / 100;
              const c = 0.25; // Higher chroma for more vibrant colors
              const color = `oklch(${l} ${c} ${hue.angle + 30})`;
              return (
                <ColorBox
                  key={`oklch-${hue.angle}`}
                  style={{ backgroundColor: color }}
                >
                  {hue.name}
                </ColorBox>
              );
            })}
          </ColorStrip>
        </ColorSystem>
      </ComparisonGrid>
    </Container>
  );
};

export default OklchUniformity;
