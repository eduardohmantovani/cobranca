import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Divider,
  Chip,
  Avatar,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";

import { formatCpfCnpj } from "../../utils";

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("todos");

  const data = [
    {
      id: 1,
      name: "João Silva",
      cpfCnpj: "12345678901",
      email: "joao@email.com",
      createdAt: "2024-01-10",
      contractsOpen: 2,
      contractsClosed: 5,
      totalDebt: 12500,
    },
    {
      id: 2,
      name: "Empresa XPTO",
      cpfCnpj: "12345678000199",
      email: "contato@empresa.com",
      createdAt: "2023-08-22",
      contractsOpen: 0,
      contractsClosed: 3,
      totalDebt: 0,
    },
  ];

  const getStatus = (c: any) => {
    if (c.contractsOpen > 0)
      return { label: "Com contratos ativos", color: "warning" as const };

    if (c.contractsClosed > 0)
      return { label: "Encerrado", color: "success" as const };

    return { label: "Sem contratos", color: "default" as const };
  };

  const filtered = useMemo(() => {
    return data.filter((c) => {
      const matchesText =
        search.length === 0 ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.cpfCnpj.includes(search.replace(/\D/g, ""));

      const matchesType =
        filterType === "todos" ||
        (filterType === "com_aberto" && c.contractsOpen > 0) ||
        (filterType === "sem_contrato" &&
          c.contractsOpen === 0 &&
          c.contractsClosed === 0) ||
        (filterType === "encerrados" &&
          c.contractsOpen === 0 &&
          c.contractsClosed > 0);

      return matchesText && matchesType;
    });
  }, [data, search, filterType]);

  return (
    <Box p={4} sx={{ background: "#f4f6f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Clientes
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        Gerencie seus clientes e situação jurídica
      </Typography>

      {/* FILTROS */}
      <Card sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            placeholder="Pesquisar por nome ou CPF/CNPJ"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            }}
            sx={{ minWidth: 280 }}
          />

          <TextField
            select
            label="Situação"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            size="small"
            sx={{ minWidth: 220 }}
          >
            <MenuItem value="todos">Todos</MenuItem>
            <MenuItem value="com_aberto">Com contratos ativos</MenuItem>
            <MenuItem value="sem_contrato">Sem contratos</MenuItem>
            <MenuItem value="encerrados">Encerrados</MenuItem>
          </TextField>

          <Box flex={1} />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ borderRadius: 3, px: 3 }}
          >
            Novo Cliente
          </Button>
        </CardContent>
      </Card>

      {/* LISTA */}
      <Grid container spacing={2}>
        {filtered.map((c) => {
          const status = getStatus(c);

          return (
            <Grid size={12} key={c.id}>
              <Card
                sx={{
                  borderRadius: 4,
                  transition: "0.2s",
                  ":hover": {
                    transform: "translateY(-2px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ py: 2, px: 2.5 }}>
                  {/* HEADER */}
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        width: 36,
                        height: 36,
                      }}
                    >
                      {c.cpfCnpj.length <= 11 ? (
                        <PersonIcon fontSize="small" />
                      ) : (
                        <BusinessIcon fontSize="small" />
                      )}
                    </Avatar>

                    <Box flex={1}>
                      <Typography fontWeight="bold" fontSize={14}>
                        {c.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {c.email}
                      </Typography>
                    </Box>

                    <Chip
                      label={status.label}
                      color={status.color}
                      size="small"
                    />
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  {/* DOCUMENTO */}
                  <Typography variant="caption" color="text.secondary">
                    Documento
                  </Typography>
                  <Typography fontSize={13} mb={0.5}>
                    {formatCpfCnpj(c.cpfCnpj)}
                  </Typography>

                  {/* INFO GRID */}
                  <Grid container spacing={1} mt={0.5}>
                    <Grid size={4}>
                      <Typography variant="caption" color="text.secondary">
                        Ativos
                      </Typography>
                      <Typography
                        fontWeight="bold"
                        fontSize={13}
                        color="warning.main"
                      >
                        {c.contractsOpen}
                      </Typography>
                    </Grid>

                    <Grid size={4}>
                      <Typography variant="caption" color="text.secondary">
                        Encerrados
                      </Typography>
                      <Typography
                        fontWeight="bold"
                        fontSize={13}
                        color="success.main"
                      >
                        {c.contractsClosed}
                      </Typography>
                    </Grid>

                    <Grid size={4}>
                      <Typography variant="caption" color="text.secondary">
                        Em aberto
                      </Typography>
                      <Typography
                        fontWeight="bold"
                        fontSize={13}
                        color={
                          c.totalDebt > 0 ? "error.main" : "text.primary"
                        }
                      >
                        R$ {c.totalDebt.toLocaleString("pt-BR")}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* ALERTA DE DÍVIDA */}
                  {c.totalDebt > 0 && (
                    <Box mt={1}>
                      <Chip
                        label={`R$ ${c.totalDebt.toLocaleString(
                          "pt-BR"
                        )} em aberto`}
                        color="error"
                        size="small"
                      />
                    </Box>
                  )}

                  {/* AÇÃO */}
                  <Box mt={1}>
                    <Button
                      size="small"
                      fullWidth
                      variant="outlined"
                      sx={{ borderRadius: 2 }}
                    >
                      Ver cliente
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