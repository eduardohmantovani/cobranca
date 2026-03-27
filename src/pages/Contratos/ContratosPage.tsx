import { useMemo, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function ContratosPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("todos");

  const data = [
    {
      id: 1,
      contractNumber: "CTR-2026-0001",
      clientName: "João Silva",
      totalValue: 6000,
      contractDate: "2024-01-10",
      beneficiaries: [
        { name: "Dr. Carlos Mendes", percentage: 60 },
        { name: "Escritório Central", percentage: 40 },
      ],
      installments: [
        { paid: true },
        { paid: true },
        { paid: false },
        { paid: false },
      ],
    },
    {
      id: 2,
      contractNumber: "CTR-2026-0002",
      clientName: "Maria Oliveira",
      totalValue: 8000,
      contractDate: "2024-02-05",
      beneficiaries: [
        { name: "Dra. Fernanda Alves", percentage: 50 },
        { name: "Dr. Ricardo Souza", percentage: 20 },
        { name: "Escritório Central", percentage: 30 },
      ],
      installments: [
        { paid: true },
        { paid: true },
        { paid: true },
        { paid: false },
      ],
    },
    {
      id: 3,
      contractNumber: "CTR-2026-0003",
      clientName: "Empresa XPTO Ltda",
      totalValue: 25000,
      contractDate: "2024-03-15",
      beneficiaries: [
        { name: "Dr. Lucas Martins", percentage: 70 },
        { name: "Escritório Central", percentage: 30 },
      ],
      installments: [
        { paid: false },
        { paid: false },
        { paid: false },
      ],
    },
  ];

  const getStatus = (c: any) => {
    const open = c.installments.filter((i: any) => !i.paid).length;

    if (open > 0) return { label: "Ativo", color: "warning" as const };
    return { label: "Encerrado", color: "success" as const };
  };

  const filtered = useMemo(() => {
    return data.filter((c) => {
      const matchText =
        search === "" ||
        c.clientName.toLowerCase().includes(search.toLowerCase()) ||
        c.contractNumber.toLowerCase().includes(search.toLowerCase());

      const status = getStatus(c).label.toLowerCase();

      const matchStatus =
        statusFilter === "todos" ||
        (statusFilter === "ativo" && status === "ativo") ||
        (statusFilter === "encerrado" && status === "encerrado");

      return matchText && matchStatus;
    });
  }, [search, statusFilter]);

  return (
    <Box p={4} sx={{ background: "#f4f6f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Contratos
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        Controle de contratos, parcelas e repasses
      </Typography>

      {/* FILTROS */}
      <Card sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2 }}>
          <TextField
            placeholder="Buscar por cliente ou nº contrato..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <TextField
            select
            label="Status"
            size="small"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="todos">Todos</MenuItem>
            <MenuItem value="ativo">Ativos</MenuItem>
            <MenuItem value="encerrado">Encerrados</MenuItem>
          </TextField>
        </CardContent>
      </Card>

      {/* LISTA */}
      <Grid container spacing={2}>
        {filtered.map((c) => {
          const status = getStatus(c);

          const paidCount = c.installments.filter(
            (i: any) => i.paid
          ).length;

          const openCount = c.installments.length - paidCount;

          return (
            <Grid size={12} key={c.id}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent sx={{ py: 2 }}>
                  {/* HEADER */}
                  <Box display="flex" alignItems="center">
                    <Box flex={1}>
                      <Typography fontWeight="bold">
                        {c.contractNumber}
                      </Typography>

                      <Typography fontSize={13}>
                        {c.clientName}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {new Date(c.contractDate).toLocaleDateString()}
                      </Typography>
                    </Box>

                    <Chip
                      label={status.label}
                      color={status.color}
                      size="small"
                    />
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  {/* BENEFICIÁRIOS */}
                  <Box display="flex" gap={1} flexWrap="wrap" mb={1}>
                    {c.beneficiaries.map((b: any, i: number) => (
                      <Chip
                        key={i}
                        label={`${b.name} (${b.percentage}%)`}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>

                  {/* INFO */}
                  <Grid container spacing={1}>
                    <Grid size={4}>
                      <Typography variant="caption">Total</Typography>
                      <Typography fontWeight="bold">
                        R$ {c.totalValue.toLocaleString("pt-BR")}
                      </Typography>
                    </Grid>

                    <Grid size={4}>
                      <Typography variant="caption">Pagas</Typography>
                      <Typography color="success.main" fontWeight="bold">
                        {paidCount}
                      </Typography>
                    </Grid>

                    <Grid size={4}>
                      <Typography variant="caption">Em aberto</Typography>
                      <Typography color="warning.main" fontWeight="bold">
                        {openCount}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* AÇÃO */}
                  <Box mt={1}>
                    <Button
                      size="small"
                      fullWidth
                      variant="outlined"
                      onClick={() => navigate(`/contratos/${c.id}`)}
                    >
                      Ver detalhes
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}