import { Card, CardHeader, ChartBody, Dot, Legend, LegendItem } from "./styles";

type ChartCardProps = {
  title: string;
  children: React.ReactNode;
  legend?: Array<{ label: string; color: string }>;
};

export const ChartCard = ({ title, children, legend }: ChartCardProps) => {
  return (
    <Card>
      <CardHeader>{title}</CardHeader>

      <ChartBody>{children}</ChartBody>

      {legend && (
        <Legend>
          {legend.map((item) => (
            <LegendItem key={item.label}>
              <Dot $color={item.color} /> {item.label}
            </LegendItem>
          ))}
        </Legend>
      )}
    </Card>
  );
};