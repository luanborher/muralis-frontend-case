import styled from "styled-components";
import { colors, radii, shadows } from "../../styles/theme";

export const Page = styled.div`
  height: calc(100vh - 72px);
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 640px) {
    height: auto;
    padding: 16px 12px 24px;
    align-items: flex-start;
  }
`;

export const Card = styled.div`
  width: 360px;
  background: ${colors.surface};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.border};
  overflow: hidden;

  @media (max-width: 640px) {
    width: 100%;
    max-width: 420px;
  }
`;

export const CardHeader = styled.header`
  background: ${colors.primary};
  color: #fff;
  padding: 10px 16px;
  font-size: 18px;
  font-weight: 600;
  text-align: center;

  @media (max-width: 640px) {
    font-size: 16px;
    padding: 10px 12px;
  }
`;

export const CardBody = styled.div`
  padding: 16px;
  display: grid;
  gap: 12px;

  @media (max-width: 640px) {
    padding: 14px 12px 12px;
    gap: 10px;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 16px 16px;
  gap: 1rem;

  @media (max-width: 640px) {
    flex-direction: column;
    padding: 0 12px 14px;
    gap: 0.75rem;
  }
`;

export const Button = styled.button<{ $variant?: "primary" | "secondary" }>`
  width: 100%;
  border: none;
  padding: 8px 14px;
  border-radius: ${radii.sm};
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  background: ${({ $variant }) =>
    $variant === "secondary" ? colors.accent : colors.success};
  box-shadow: ${shadows.button};

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;
