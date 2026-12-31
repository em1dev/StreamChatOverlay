import styled, { createGlobalStyle } from 'styled-components';

export const BaseCSS = createGlobalStyle`
  html, body, body > * {
    height: 100%;
    margin: 0;
  }
`;

export const ErrorModal = styled.div`
  background-color: ${({ theme }) => theme.page.colors.bg };
  margin: auto;
  max-width: 95%;
  max-height: 95%;
  overflow: auto;
  padding: 2em;
  border-radius: 0.5rem;
  border: solid 0.1rem #f6d5d5;
  box-shadow: rgba(153, 105, 105, 0.45) 2px 4px 3px 0px;

  font-size: 1.3em;
  h1 {
      font-size: 1.5em;
  }
  p {
      font-size: 1.2em;
  }

  em {
    font-size: 1.2em;
    font-weight: bold;
    color: #ff2d00;
    font-style: inherit;
  }
`;
