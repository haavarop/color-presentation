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

const LightnessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
`;

const LightnessBox = styled.div`
  aspect-ratio: 1;
  border-radius: 0.25rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: bold;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
`;

interface OklchShowcaseProps {
  initialHue?: number;
}

const OklchShowcase: React.FC<OklchShowcaseProps> = ({ initialHue = 0 }) => {
  const [hue, setHue] = useState(initialHue);

  // Generate lightness values from 10 to 90 in steps of 10
  const lightnessValues = Array.from({ length: 9 }, (_, i) => (i + 1) * 10);

  return (
    <Container>
      <SliderContainer>
        <Label>
          Hue: <Value>{hue}°</Value>
        </Label>
        <Slider
          type="range"
          min="0"
          max="360"
          value={hue}
          onChange={(e) => setHue(Number(e.target.value))}
        />
      </SliderContainer>

      <ComparisonGrid>
        <ColorSystem>
          <SystemTitle>HSL</SystemTitle>
          <LightnessGrid>
            {lightnessValues.map((lightness) => {
              const color = d3.hsl(hue, 1, lightness / 100).toString();
              const textColor = lightness > 50 ? "rgba(0, 0, 0, 0.8)" : "white";
              return (
                <LightnessBox
                  key={lightness}
                  style={{ backgroundColor: color, color: textColor }}
                >
                  {lightness}%
                </LightnessBox>
              );
            })}
          </LightnessGrid>
        </ColorSystem>

        <ColorSystem>
          <SystemTitle>OKLCH</SystemTitle>
          <LightnessGrid>
            {lightnessValues.map((lightness) => {
              const l = lightness / 100;
              const c = 0.15; // Moderate chroma for visible colors
              const h = hue;
              const color = `oklch(${l} ${c} ${h})`;
              const textColor = lightness > 50 ? "rgba(0, 0, 0, 0.8)" : "white";
              return (
                <LightnessBox
                  key={lightness}
                  style={{ backgroundColor: color, color: textColor }}
                >
                  {lightness}%
                </LightnessBox>
              );
            })}
          </LightnessGrid>
        </ColorSystem>
      </ComparisonGrid>
    </Container>
  );
};

export default OklchShowcase;
