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
  IconButton,
  Tooltip,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import PixIcon from "@mui/icons-material/Pix";
import { formatCpfCnpj } from "../../utils";

export default function BeneficiariosPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("todos");

  const data = [
    {
      id: 1,
      name: "João Silva",
      cpfCnpj: "12345678901",
      email: "joao@email.com",
      type: "advogado_interno",
      active: true,
      pix: "11999999999",
    },
    {
      id: 2,
      name: "Empresa XPTO",
      cpfCnpj: "12345678000199",
      email: "contato@empresa.com",
      type: "advogado_externo",
      active: false,
      pix: "empresa@pix.com",
    },
  ];

  const filtered = useMemo(() => {
    return data.filter((c) => {
      const matchesText =
        search.length === 0 ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.cpfCnpj.includes(search.replace(/\D/g, ""));

      const matchesType = filterType === "todos" ? true : c.type === filterType;

      return matchesText && matchesType;
    });
  }, [data, search, filterType]);

  const copyPix = (pix:any) => {
    navigator.clipboard.writeText(pix);
  };

  return (
    <Box p={4} sx={{ background: "#f4f6f8", minHeight: "100vh" }}>
    <Typography variant="h4" fontWeight="bold" mb={3}>
      Beneficiários
    </Typography>

    <Typography variant="body2" color="text.secondary">
      Gerencie os parceiros que recebem participação nos pagamentos (split)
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
            label="Tipo"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            size="small"
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="todos">Todos</MenuItem>
            <MenuItem value="advogado_interno">Interno</MenuItem>
            <MenuItem value="advogado_externo">Externo</MenuItem>
          </TextField>

          <Box flex={1} />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ borderRadius: 3, px: 3 }}
          >
            Novo
          </Button>
        </CardContent>
      </Card>

      {/* LISTA */}
      <Grid container spacing={2}>
        {filtered.map((c) => (
          <Grid  size={12} key={c.id}>
            <Card
              sx={{
                borderRadius: 4,
                transition: "0.2s",
                ":hover": { transform: "translateY(-4px)", boxShadow: 6 },
              }}
            >
              <CardContent>
                {/* HEADER */}
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ bgcolor: "primary.main" }}>
                    {c.type === "advogado_interno" ? (
                      <PersonIcon />
                    ) : (
                      <BusinessIcon />
                    )}
                  </Avatar>

                  <Box>
                    <Typography fontWeight="bold">{c.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {c.email}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="body2" mb={1}>
                  Documento: {formatCpfCnpj(c.cpfCnpj)}
                </Typography>

                {/* PIX */}
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    background: "#eef6ff",
                    borderRadius: 2,
                    px: 2,
                    py: 1,
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1}>
                    <PixIcon fontSize="small" />
                    <Typography variant="body2">{c.pix}</Typography>
                  </Box>

                  <Tooltip title="Copiar chave PIX">
                    <IconButton size="small" onClick={() => copyPix(c.pix)}>
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>

                {/* TAGS */}
                <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                  <Chip
                    label={
                      c.type === "advogado_interno"
                        ? "Interno"
                        : "Externo"
                    }
                    color="primary"
                    size="small"
                  />

                  <Chip
                    label={c.active ? "Ativo" : "Inativo"}
                    color={c.active ? "success" : "error"}
                    size="small"
                  />
                </Box>

                {/* AÇÃO */}
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{ mt: 2, borderRadius: 2 }}
                >
                  Ver detalhes
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
