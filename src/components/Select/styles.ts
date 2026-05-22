import styled from "styled-components";
import { colors, radii } from "../../styles/theme";

export const Wrapper = styled.div`
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: ${colors.textStrong};
`;

export const Label = styled.label`
  font-weight: 500;
`;

export const Error = styled.span`
  font-size: 11px;
  color: #e05252;
`;

export const ArrowBox = styled.div`
  width: 24px;
  height: 20px;
  border: 1px solid ${colors.borderInput};
  border-radius: ${radii.md};
  display: grid;
  place-items: center;
  background: ${colors.lightAlt};
`;

export const ArrowIcon = styled.span<{ $isOpen?: boolean }>`
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 7px solid ${colors.textStrong};
  transform: rotate(${({ $isOpen }) => ($isOpen ? "180deg" : "0deg")});
  transition: transform 0.2s ease;
`;
