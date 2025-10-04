import React from 'react';
import styled from 'styled-components';

const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
`;

const BarChart = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  height: 200px;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.5rem;
`;

const Bar = styled.div<{ height: number; color: string }>`
  width: 40px;
  height: ${props => props.height}%;
  background: ${props => props.color};
  border-radius: 4px 4px 0 0;
  position: relative;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: scaleY(1.05);
    filter: brightness(1.2);
  }

  &::after {
    content: '${props => props.height}%';
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-size: 0.8rem;
    font-weight: bold;
  }
`;

const Legend = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const LegendItem = styled.div<{ color: string }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  font-size: 0.9rem;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    background: ${props => props.color};
    border-radius: 2px;
  }
`;

interface ChartData {
  label: string;
  value: number;
  color?: string;
}

interface ChartProps {
  title?: string;
  data?: ChartData[];
  type?: 'bar';
}

const Chart: React.FC<ChartProps> = ({
  title = "Sample Chart",
  data = [
    { label: "React", value: 85, color: "#61dafb" },
    { label: "Vue", value: 70, color: "#4fc08d" },
    { label: "Angular", value: 65, color: "#dd0031" },
    { label: "Svelte", value: 55, color: "#ff3e00" }
  ],
  type = "bar"
}) => {
  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <ChartContainer>
      <h3 style={{ margin: 0, color: '#fff' }}>{title}</h3>

      {type === 'bar' && (
        <BarChart>
          {data.map((item, index) => (
            <Bar
              key={index}
              height={(item.value / maxValue) * 100}
              color={item.color || `hsl(${index * 60}, 70%, 60%)`}
              title={`${item.label}: ${item.value}`}
            />
          ))}
        </BarChart>
      )}

      <Legend>
        {data.map((item, index) => (
          <LegendItem
            key={index}
            color={item.color || `hsl(${index * 60}, 70%, 60%)`}
          >
            {item.label}: {item.value}
          </LegendItem>
        ))}
      </Legend>
    </ChartContainer>
  );
};

export default Chart;