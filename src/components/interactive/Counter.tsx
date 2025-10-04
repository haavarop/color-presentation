import React, { useState } from 'react';
import styled from 'styled-components';

const CounterContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
`;

const CounterDisplay = styled.div`
  font-size: 3rem;
  font-weight: bold;
  color: #4facfe;
  text-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
`;

const CounterButton = styled.button`
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  border: none;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ResetButton = styled(CounterButton)`
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);

  &:hover {
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
  }
`;

interface CounterProps {
  initialValue?: number;
  step?: number;
  title?: string;
}

const Counter: React.FC<CounterProps> = ({
  initialValue = 0,
  step = 1,
  title = "Interactive Counter"
}) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + step);
  const decrement = () => setCount(prev => prev - step);
  const reset = () => setCount(initialValue);

  return (
    <CounterContainer>
      <h3 style={{ margin: 0, color: '#fff' }}>{title}</h3>
      <CounterDisplay>{count}</CounterDisplay>
      <ButtonGroup>
        <CounterButton onClick={decrement}>-{step}</CounterButton>
        <ResetButton onClick={reset}>Reset</ResetButton>
        <CounterButton onClick={increment}>+{step}</CounterButton>
      </ButtonGroup>
    </CounterContainer>
  );
};

export default Counter;