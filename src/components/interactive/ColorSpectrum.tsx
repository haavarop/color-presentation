import React from "react";
import styled from "styled-components";
import * as d3 from "d3-color";
import { scaleSequential } from "d3-scale";


const SpectrumBar = styled.div`
  width: 100%;
  max-width: 800px;
  height: 80px;
  border-radius: 0.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
`;

interface ColorSpectrumProps {
  steps?: number;
  height?: number;
}

const ColorSpectrum: React.FC<ColorSpectrumProps> = ({
  steps = 360,
  height = 80,
}) => {
  // Create the angry rainbow scale
  const angryRainbow = scaleSequential((t: number) =>
    d3.hsl(t * 360, 1, 0.5).toString()
  );

  // Generate color stops
  const colors = Array.from({ length: steps }, (_, i) =>
    angryRainbow(i / steps)
  );

  return (
    <SpectrumBar style={{ height: `${height}px` }}>
      <div style={{ display: "flex", height: "100%" }}>
        {colors.map((color, i) => (
          <div
            key={i}
            style={{
              background: color,
              flex: 1,
              height: "100%",
            }}
          />
        ))}
      </div>
    </SpectrumBar>
  );
};

export default ColorSpectrum;
