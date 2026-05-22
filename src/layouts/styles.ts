import styled from "styled-components";
import { colors } from "../styles/theme";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${colors.background};

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

export const Content = styled.main`
  flex: 1;
  padding: 32px 36px 40px 286px;

  @media (min-width: 1400px) {
    padding-left: 316px;
  }

  @media (max-width: 1200px) {
    padding-left: 256px;
  }

  @media (max-width: 1024px) {
    padding: 24px 20px 32px;
  }
`;
