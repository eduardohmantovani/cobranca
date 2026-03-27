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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import PersonIcon from "@mui/icons-material/Person";

export default function UsuariosPage() {
  const [filterType, setFilterType] = useState("todos");
  const [search, setSearch] = useState("");

  const data = [
    {
      id: 1,
      name: "Eduardo",
      email: "edu@email.com",
      type: "Admin",
      active: true,
      dateCreated: new Date(),
    },
    {
      id: 2,
      name: "Maria",
      email: "maria@email.com",
      type: "Sistema",
      active: false,
      dateCreated: new Date(),
    },
  ];

  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "Sistema",
    active: true,
  });

  const filtered = useMemo(() => {
    return data.filter((u) => {
      const matchesType = filterType === "todos" || u.type === filterType;
      const matchesSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());

      return matchesType && matchesSearch;
    });
  }, [data, filterType, search]);

  const handleCreateUser = () => {
    setEditingUser(null);
    setForm({ name: "", email: "", type: "Sistema", active: true });
    setOpen(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setForm(user);
    setOpen(true);
  };

  const handleSave = () => {
    console.log(editingUser ? "Atualizando" : "Criando", form);
    setOpen(false);
  };

  return (
    <Box p={4} sx={{ background: "#f4f6f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight="bold">
          <ManageAccountsIcon sx={{ mr: 1 }} /> Gestão de Usuários
        </Typography>
        <Typography color="text.secondary">
          Controle de acessos e permissões
        </Typography>
      </Box>

      {/* FILTROS */}
      <Card sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            placeholder="Buscar usuário"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1 }} /> }}
          />

          <TextField
            select
            label="Tipo"
            size="small"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <MenuItem value="todos">Todos</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Sistema">Sistema</MenuItem>
          </TextField>

          <Box flex={1} />

          <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreateUser}>
            Novo
          </Button>
        </CardContent>
      </Card>

      {/* LISTA */}
      <Grid container spacing={2}>
        {filtered.map((user) => (
          <Grid size={12} key={user.id}>
            <Card
              sx={{
                borderRadius: 4,
                transition: "0.2s",
                ":hover": { transform: "translateY(-4px)", boxShadow: 6 },
              }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar>
                    <PersonIcon />
                  </Avatar>

                  <Box>
                    <Typography fontWeight="bold">{user.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="caption" color="text.secondary">
                  Criado em: {new Date(user.dateCreated).toLocaleDateString("pt-BR")}
                </Typography>

                <Box mt={2} display="flex" gap={1}>
                  <Chip label={user.type} color="primary" size="small" />
                  <Chip
                    label={user.active ? "Ativo" : "Inativo"}
                    color={user.active ? "success" : "error"}
                    size="small"
                  />
                </Box>

                <Button fullWidth variant="outlined" sx={{ mt: 2 }} onClick={() => handleEditUser(user)}>
                  Editar
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* MODAL */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingUser ? "Editar Usuário" : "Novo Usuário"}
        </DialogTitle>

        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

          <TextField select label="Tipo" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <MenuItem value="Sistema">Sistema</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
          </TextField>

          <TextField
            select
            label="Status"
            value={form.active ? "ativo" : "inativo"}
            onChange={(e) => setForm({ ...form, active: e.target.value === "ativo" })}
          >
            <MenuItem value="ativo">Ativo</MenuItem>
            <MenuItem value="inativo">Inativo</MenuItem>
          </TextField>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button variant="contained" onClick={handleSave}>
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}