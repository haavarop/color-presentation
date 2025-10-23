import React from "react";
import styled from "styled-components";
import { lch } from "d3-color";

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 4px;
`;

const Section = styled.div`
  margin-bottom: 4rem;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #333;
`;

const ColorRow = styled.div`
  margin-bottom: 2rem;
`;

const ScaleContainer = styled.div`
  display: flex;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
`;

const ColorSwatch = styled.div<{ color: string }>`
  flex: 1;
  height: 60px;
  background-color: ${(props) => props.color};
  position: relative;
`;

const LightnessLabels = styled.div`
  display: flex;
  margin-bottom: 0.5rem;
`;

const LightnessLabel = styled.div`
  flex: 1;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  color: #666;
`;

const ColorScaleComparison: React.FC = () => {
  const lightnessValues = [10, 20, 30, 40, 50, 60, 70, 80, 90];

  // Generate HSL colors
  const generateHSL = (hue: number, lightness: number) => {
    return `hsl(${hue}, 100%, ${lightness}%)`;
  };

  // Generate LCH colors
  const generateLCH = (hue: number, lightness: number) => {
    // LCH uses different ranges: L(0-100), C(0-150), H(0-360)
    // For maximum chroma at different lightness levels, we need to adjust
    const chroma = 132; // Maximum chroma for vivid colors
    const color = lch(lightness, chroma, hue);
    return color ? color.formatHex() : "#000000";
  };

  return (
    <Container>
      <Section>
        <Title>HSL</Title>
        <ColorRow>
          <LightnessLabels>
            {lightnessValues.map((l) => (
              <LightnessLabel key={l}>{l}</LightnessLabel>
            ))}
          </LightnessLabels>
          <ScaleContainer>
            {lightnessValues.map((lightness) => (
              <ColorSwatch
                key={`hsl-blue-${lightness}`}
                color={generateHSL(240, lightness)}
              />
            ))}
          </ScaleContainer>
        </ColorRow>
        <ColorRow>
          <ScaleContainer>
            {lightnessValues.map((lightness) => (
              <ColorSwatch
                key={`hsl-yellow-${lightness}`}
                color={generateHSL(60, lightness)}
              />
            ))}
          </ScaleContainer>
        </ColorRow>
      </Section>

      <Section>
        <Title>LCH</Title>
        <ColorRow>
          <LightnessLabels>
            {lightnessValues.map((l) => (
              <LightnessLabel key={l}>{l}</LightnessLabel>
            ))}
          </LightnessLabels>
          <ScaleContainer>
            {lightnessValues.map((lightness) => (
              <ColorSwatch
                key={`lch-blue-${lightness}`}
                color={generateLCH(270, lightness)}
              />
            ))}
          </ScaleContainer>
        </ColorRow>
        <ColorRow>
          <ScaleContainer>
            {lightnessValues.map((lightness) => (
              <ColorSwatch
                key={`lch-yellow-${lightness}`}
                color={generateLCH(100, lightness)}
              />
            ))}
          </ScaleContainer>
        </ColorRow>
      </Section>
    </Container>
  );
};

export default ColorScaleComparison;
