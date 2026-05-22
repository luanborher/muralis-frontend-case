import styled from "styled-components";
import { colors, radii, shadows } from "../../styles/theme";

export const Card = styled.div`
  background: ${colors.surface};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.cardSoft};
  border: 1px solid ${colors.borderSoft};
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  font-weight: 600;
  font-size: 16px;
  color: ${colors.text};
`;

export const ChartBody = styled.div`
  height: 220px;
  padding: 8px 12px 12px;

  @media (max-width: 480px) {
    height: 190px;
    padding: 6px 8px 10px;
  }
`;

export const Dot = styled.span<{ $color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const Legend = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
  font-size: 16px;
  color: ${colors.textMuted};

  @media (max-width: 480px) {
    padding: 12px;
    font-size: 13px;
    gap: 10px;
  }
`;

export const LegendItem = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
`;
