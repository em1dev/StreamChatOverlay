import styled, { keyframes } from 'styled-components';

const spinAnimation = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const Container = styled.div`
  display: flex;
  padding-top: 3em;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  svg {
      animation: ${spinAnimation} 0.6s ease-in infinite;
  }
`;
