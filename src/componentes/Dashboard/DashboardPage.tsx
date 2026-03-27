import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const dashboardData = {
  faturamentoMensal: [
    { mes: "Jan", valor: 5000 },
    { mes: "Fev", valor: 8000 },
    { mes: "Mar", valor: 12000 },
    { mes: "Abr", valor: 9000 },
    { mes: "Mai", valor: 15000 },
  ],
  processos: [
    { tipo: "Trabalhista", valor: 8000 },
    { tipo: "Cível", valor: 7000 },
    { tipo: "Família", valor: 5000 },
  ],
  beneficiarios: [
    { name: "Dr. Carlos", valor: 12000 },
    { name: "Escritório", valor: 10000 },
    { name: "Dr. Ana", valor: 6000 },
  ],
  faturamentoTotal: 28000,
  aReceber: 9000,
  vencido: 1200,
  clientesAtivos: 18,
  contratosAtivos: 14,
  recebimentosProximos: [
    { cliente: "João Silva", valor: 1200, vencimento: "26/03/2026" },
    { cliente: "Maria Santos", valor: 3000, vencimento: "30/03/2026" },
    { cliente: "Pedro Costa", valor: 1800, vencimento: "28/03/2026" },
  ],
};

const COLORS = ["#4A90E2", "#50E3C2", "#F5A623", "#D0021B", "#9013FE"];

export default function Dashboard() {
  const rankingBeneficiarios = [...dashboardData.beneficiarios].sort(
    (a, b) => b.valor - a.valor,
  );

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3}>
        {/* CARDS RESUMO */}
        <Grid size={{ xs: 6, md: 8 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 6, md: 3 }}>
              <Card sx={{ bgcolor: "#f5f5f5" }}>
                <CardContent>
                  <Typography variant="subtitle2" color="textSecondary">
                    Faturamento Total
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    R$ {dashboardData.faturamentoTotal}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Card sx={{ bgcolor: "#f5f5f5" }}>
                <CardContent>
                  <Typography variant="subtitle2" color="textSecondary">
                    A Receber
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    R$ {dashboardData.aReceber}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Card sx={{ bgcolor: "#f5f5f5" }}>
                <CardContent>
                  <Typography variant="subtitle2" color="textSecondary">
                    Vencido
                  </Typography>
                  <Typography variant="h5" fontWeight={600} color="#D0021B">
                    R$ {dashboardData.vencido}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Card sx={{ bgcolor: "#f5f5f5" }}>
                <CardContent>
                  <Typography variant="subtitle2" color="textSecondary">
                    Contratos Ativos
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    {dashboardData.clientesAtivos}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* GRÁFICO LINHA FATURAMENTO MENSAL */}
          <Box sx={{ mt: 3, height: 250 }}>
            <Typography variant="h6" gutterBottom>
              Faturamento Mensal
            </Typography>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashboardData.faturamentoMensal}>
                <XAxis dataKey="mes" stroke="#8884d8" />
                <YAxis stroke="#8884d8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#4A90E2"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Grid>

        {/* GRÁFICO PIZZA PROCESSOS + BARRA BENEFICIÁRIOS */}
        <Grid size={{ xs: 6, md: 4 }}>
          {/* Pizza por tipo de processo */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Distribuição por Tipo de Processo
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={dashboardData.processos}
                    dataKey="valor"
                    nameKey="tipo"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {dashboardData.processos.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráfico de barras beneficiários */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Beneficiários
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={rankingBeneficiarios}>
                  {/* Eixo X = nomes dos beneficiários */}
                  <XAxis dataKey="name" stroke="#8884d8" />
                  {/* Eixo Y = valores */}
                  <YAxis stroke="#8884d8" />
                  <Tooltip />
                  <Bar dataKey="valor" fill="#50E3C2" barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* PRÓXIMOS RECEBIMENTOS */}
        <Grid size={{ xs: 6, md: 8 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Próximos Recebimentos
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {dashboardData.recebimentosProximos.map((r, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    py: 1,
                    borderBottom:
                      idx < dashboardData.recebimentosProximos.length - 1
                        ? "1px solid #eee"
                        : "none",
                  }}
                >
                  <Typography>{r.cliente}</Typography>
                  <Typography>R$ {r.valor}</Typography>
                  <Typography>{r.vencimento}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
