import styled from "styled-components";
import { colors, radii, shadows } from "../../styles/theme";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  display: grid;
  place-items: center;
  z-index: 1000;
`;

export const Modal = styled.div`
  width: min(420px, 90vw);
  background: ${colors.surface};
  border-radius: ${radii.xl};
  padding: 20px;
  box-shadow: ${shadows.modal};
  border: 1px solid ${colors.borderSoft};
  display: grid;
  gap: 12px;
`;

export const Title = styled.h3`
  font-size: 16px;
  color: ${colors.textStrong};
`;

export const Message = styled.p`
  font-size: 13px;
  color: ${colors.textMuted};
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const Button = styled.button`
  border: none;
  padding: 8px 14px;
  border-radius: ${radii.sm};
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  background: ${colors.focus};
`;
