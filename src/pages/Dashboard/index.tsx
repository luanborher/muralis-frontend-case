import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { areaData, barData, pieData } from "../../data/dashboard";
import { ChartCard } from "../../components/ChartCard/ChartCard";
import { colors } from "../../styles/theme";
import {
  Page,
  Card,
  CardHeader,
  GridMiddle,
  GridTop,
  Header,
  KpiCard,
  PieBody,
  PieLabel,
  Title,
  TotalCard,
  TotalLabel,
  TotalValue,
  Column
} from "./styles";

export function Dashboard() {
  const users = 1255;
  const chartLegend = [
    { label: "Curso A", color: colors.info },
    { label: "Curso B", color: colors.accent }
  ];

  return (
    <Page>
      <Header>
        <Title>CONTROLE GERAL</Title>
      </Header>

      <GridTop>
        {Array.from({ length: 3 }).map((_, index) => (
          <KpiCard key={index} />
        ))}

        <TotalCard>
          <TotalLabel>Total de Inscritos</TotalLabel>
          <TotalValue>{users}</TotalValue>
        </TotalCard>
      </GridTop>

      <GridMiddle>
        <Column>
          <ChartCard title="Inscritos" legend={chartLegend}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barSize={18}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: colors.background }} />
                <Bar dataKey="cursoA" fill={colors.info} radius={[6, 6, 0, 0]} />
                <Bar dataKey="cursoB" fill={colors.accent} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Engajamento" legend={chartLegend}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip cursor={{ stroke: colors.borderSoft }} />
                <Area
                  type="monotone"
                  dataKey="cursoA"
                  stroke={colors.info}
                  fill={colors.info}
                  fillOpacity={0.25}
                />
                <Area
                  type="monotone"
                  dataKey="cursoB"
                  stroke={colors.accent}
                  fill={colors.accent}
                  fillOpacity={0.35}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Column>

        <Card>
          <CardHeader>Distribuição</CardHeader>

          <PieBody>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === "Curso A" ? colors.info : colors.accent
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </PieBody>

          <PieLabel>
            <span>45% Curso A</span>
            <span>55% Curso B</span>
          </PieLabel>
        </Card>
      </GridMiddle>
    </Page>
  );
}