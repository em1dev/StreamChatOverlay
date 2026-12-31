import styled from 'styled-components';

export const Container = styled.div`
  z-index: 999999999999999999;
  display: block;
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);

  > div {
    background-color: ${({ theme }) => theme.page.colors.bg };
    max-width: 80%;
    max-height: 90%;
    overflow: auto;
    width: 30em;
    padding: 2em;
    border-radius: 0.5rem;
    border: solid 0.1rem #f6d5d5;
    box-shadow: rgba(153, 105, 105, 0.45) 2px 4px 3px 0px;

    em {
      font-size: 1.2em;
      font-weight: bold;
      color: #ff2d00;
      font-style: inherit;
    }

    > div {
      display: flex;
      margin: 1.5em 0;
    }
  }

  input {
    transform: scale(1.3);
  }
`;
