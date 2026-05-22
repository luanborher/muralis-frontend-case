import { createGlobalStyle } from "styled-components";
import { colors, fonts, radii } from "./theme";

export const GlobalStyles = createGlobalStyle`
  @import url("https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&display=swap");

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${fonts.base};
    background: ${colors.background};
    color: ${colors.text};
  }

  button, input, select, textarea {
    font-family: inherit;
  }

  button {
    cursor: pointer;
  }

  input, select, textarea {
    border: 1px solid ${colors.borderInput};
    border-radius: ${radii.md};
    padding: 10px 12px;
    font-size: 14px;
    background: ${colors.surface};
    color: ${colors.text};
  }

  input:focus, select:focus, textarea:focus {
    outline: 2px solid ${colors.focus};
    border-color: transparent;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;
