import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    font-family: 'Itim', sans-serif;
    background-color: ${(props) => ( props.theme.page.colors.bg )};
    color: ${(props) => ( props.theme.page.colors.text )};
  }

  html {
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    scrollbar-gutter: stable;
  }

  body, html, #root {
    margin: 0;
    min-height: 100vh;
  }

  @media (${({ theme }) => theme.page.query.mobile}){
    body.noScroll {
      overflow: hidden;
    }
  }

  *, *:before, *:after {
    -webkit-box-sizing: inherit;
    -moz-box-sizing: inherit;
    box-sizing: inherit;
  }

  ::selection {
    color: #ffcccc;
    background: #ff7878;
    border-radius: 2em;
  }

  button {
    cursor: pointer;
    font-size: inherit;
    font-family: inherit;
  }
`;
