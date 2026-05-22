import styled from "styled-components";
import { colors, radii } from "../../styles/theme";

export const Wrapper = styled.div`
  display: grid;
  gap: 6px;
  font-size: 14px;
  color: ${colors.textStrong};
`;

export const Label = styled.label`
  font-weight: 500;
`;

export const InputControl = styled.input`
  width: 100%;
  min-height: 40px;
  border: 1px solid ${colors.borderInput};
  border-radius: ${radii.md};
  padding: 10px 12px;
  background: ${colors.surface};
  color: ${colors.text};

  &:focus {
    outline: 2px solid ${colors.focus};
    border-color: transparent;
  }
`;

export const Error = styled.span`
  font-size: 11px;
  color: #e05252;
`;
