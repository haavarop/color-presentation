import React, { useState } from "react";
import styled from "styled-components";
import * as d3 from "d3-color";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 0;
  gap: 2rem;
`;

const WheelContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const WheelSvg = styled.svg`
  filter: drop-shadow(0 8px 32px rgba(0, 0, 0, 0.3));
  cursor: crosshair;
`;

const ColorDisplay = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const ColorBox = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 0.5rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  position: relative;
`;

const ColorLabel = styled.div`
  margin-top: 0.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
`;

const Marker = styled.circle`
  pointer-events: none;
`;

interface HSLWheelProps {
  size?: number;
  segments?: number;
  initialLightness?: number;
}

const HSLWheel: React.FC<HSLWheelProps> = ({
  size = 500,
  segments = 360,
  initialLightness = 50,
}) => {
  const [selectedHue, setSelectedHue] = useState<number>(180);
  const [lightness, setLightness] = useState(initialLightness);

  const centerX = size / 2;
  const centerY = size / 2;
  const outerRadius = size / 2 - 40;
  const innerRadius = size / 2 - 150;
  const lightnessRingInner = outerRadius + 20;
  const lightnessRingOuter = size / 2 - 10;

  const segmentAngle = (2 * Math.PI) / segments;

  const createWheelSegmentPath = (index: number) => {
    const startAngle = index * segmentAngle - Math.PI / 2;
    const endAngle = (index + 1) * segmentAngle - Math.PI / 2;

    const x1Outer = centerX + outerRadius * Math.cos(startAngle);
    const y1Outer = centerY + outerRadius * Math.sin(startAngle);
    const x2Outer = centerX + outerRadius * Math.cos(endAngle);
    const y2Outer = centerY + outerRadius * Math.sin(endAngle);

    const x1Inner = centerX + innerRadius * Math.cos(startAngle);
    const y1Inner = centerY + innerRadius * Math.sin(startAngle);
    const x2Inner = centerX + innerRadius * Math.cos(endAngle);
    const y2Inner = centerY + innerRadius * Math.sin(endAngle);

    return `M ${x1Inner} ${y1Inner} L ${x1Outer} ${y1Outer} A ${outerRadius} ${outerRadius} 0 0 1 ${x2Outer} ${y2Outer} L ${x2Inner} ${y2Inner} A ${innerRadius} ${innerRadius} 0 0 0 ${x1Inner} ${y1Inner} Z`;
  };

  const createLightnessSegmentPath = (index: number) => {
    const startAngle = index * segmentAngle - Math.PI / 2;
    const endAngle = (index + 1) * segmentAngle - Math.PI / 2;

    const x1Outer = centerX + lightnessRingOuter * Math.cos(startAngle);
    const y1Outer = centerY + lightnessRingOuter * Math.sin(startAngle);
    const x2Outer = centerX + lightnessRingOuter * Math.cos(endAngle);
    const y2Outer = centerY + lightnessRingOuter * Math.sin(endAngle);

    const x1Inner = centerX + lightnessRingInner * Math.cos(startAngle);
    const y1Inner = centerY + lightnessRingInner * Math.sin(startAngle);
    const x2Inner = centerX + lightnessRingInner * Math.cos(endAngle);
    const y2Inner = centerY + lightnessRingInner * Math.sin(endAngle);

    return `M ${x1Inner} ${y1Inner} L ${x1Outer} ${y1Outer} A ${lightnessRingOuter} ${lightnessRingOuter} 0 0 1 ${x2Outer} ${y2Outer} L ${x2Inner} ${y2Inner} A ${lightnessRingInner} ${lightnessRingInner} 0 0 0 ${x1Inner} ${y1Inner} Z`;
  };

  const handleClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();

    // Convert client coordinates to SVG coordinates
    const scaleX = size / rect.width;
    const scaleY = size / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Check if click is in the main color wheel
    if (distance >= innerRadius && distance <= outerRadius) {
      let angle = Math.atan2(dy, dx) + Math.PI / 2;
      if (angle < 0) angle += 2 * Math.PI;
      const hue = (angle / (2 * Math.PI)) * 360;
      setSelectedHue(hue);
    }

    // Check if click is in the lightness ring
    if (distance >= lightnessRingInner && distance <= lightnessRingOuter) {
      let angle = Math.atan2(dy, dx) + Math.PI / 2;
      if (angle < 0) angle += 2 * Math.PI;
      const newLightness = Math.round((angle / (2 * Math.PI)) * 100);
      setLightness(newLightness);
    }
  };

  const getMarkerPosition = (hue: number, radius: number) => {
    const angle = (hue / 360) * 2 * Math.PI - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  };

  const selectedColor =
    selectedHue !== null
      ? d3.hsl(selectedHue, 1, lightness / 100).toString()
      : null;

  const complementaryColor =
    selectedHue !== null
      ? d3.hsl((selectedHue + 180) % 360, 1, lightness / 100).toString()
      : null;

  return (
    <Container>
      <WheelContainer>
        <WheelSvg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          onClick={handleClick}
        >
          {/* Main color wheel */}
          {Array.from({ length: segments }, (_, i) => {
            const hue = (i / segments) * 360;
            const color = d3.hsl(hue, 1, lightness / 100).toString();
            return (
              <path
                key={`wheel-${i}`}
                d={createWheelSegmentPath(i)}
                fill={color}
                stroke="none"
              />
            );
          })}

          {/* Lightness ring */}
          {Array.from({ length: segments }, (_, i) => {
            const l = (i / segments) * 100;
            const color = d3.hsl(selectedHue ?? 0, l / 100, l / 100).toString();
            return (
              <path
                key={`lightness-${i}`}
                d={createLightnessSegmentPath(i)}
                fill={color}
                stroke="none"
              />
            );
          })}

          {/* Lightness marker */}
          <Marker
            {...getMarkerPosition(
              (lightness / 100) * 360,
              (lightnessRingInner + lightnessRingOuter) / 2
            )}
            r="6"
            fill="white"
            stroke="rgba(0, 0, 0, 0.5)"
            strokeWidth="2"
          />
        </WheelSvg>
      </WheelContainer>

      {selectedColor && complementaryColor && (
        <ColorDisplay>
          <div>
            <ColorBox style={{ backgroundColor: selectedColor }} />
            <ColorLabel>
              H: {Math.round(selectedHue!)}° L: {lightness}%
            </ColorLabel>
          </div>
          <div>
            <ColorBox style={{ backgroundColor: complementaryColor }} />
            <ColorLabel>
              H: {Math.round((selectedHue! + 180) % 360)}° L: {lightness}%
            </ColorLabel>
          </div>
        </ColorDisplay>
      )}
    </Container>
  );
};

export default HSLWheel;
