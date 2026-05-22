import styled from "styled-components";
import { colors, radii, shadows } from "../../styles/theme";

export const Page = styled.div`
  display: grid;
  gap: 2rem;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.h1`
  font-size: 24px;
`;

export const GridTop = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  gap: 2rem;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(180px, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: ${colors.surface};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.cardSoft};
  border: 1px solid ${colors.borderSoft};
`;

export const KpiCard = styled(Card)`
  background: ${colors.primary};
`;

export const TotalCard = styled(Card)`
  padding: 1rem;
  display: grid;
  align-items: center;
  text-align: center;
  gap: 0.3rem;
`;

export const TotalLabel = styled.span`
  font-size: 1rem;
  color: ${colors.text};
`;

export const TotalValue = styled.span`
  font-size: 24px;
  font-weight: 700;
  color: ${colors.textStrong};
`;

export const GridMiddle = styled.section`
  display: grid;
  grid-template-columns: 3.2fr 1fr;
  gap: 2rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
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

export const Dot = styled.span<{ $color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const PieBody = styled.div`
  width: 100%;
  height: 250px;
  display: grid;
  place-items: center;
  padding: 8px 12px 12px;

  @media (max-width: 480px) {
    height: 210px;
    padding: 6px 8px 10px;
  }
`;

export const PieLabel = styled.div`
  font-size: 16px;
  color: ${colors.text};
  display: grid;
  gap: 6px;
  padding: 16px;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 12px;
  }
`;
