import { useState, useMemo } from "react";
import {
  Box,
  Paper,
  TextField,
  MenuItem,
  Button,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import MassSendModal from "../../componentes/Modal/MassSendModal";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function ParcelasPage() {
  const [search, setSearch] = useState("");
  const [scheduleFilter, setScheduleFilter] = useState("todos");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [openMassModal, setOpenMassModal] = useState(false);
  const rows = [
    {
      id: 1,
      clientName: "João Silva",
      contractNumber: "CTR-2026-0001",
      value: 2000,
      dueDate: "2024-03-10",
      phone: "5511999999999",
      hasSchedule: true,
      scheduleDate: "2026-03-30T14:00:00",
      lastChargeAt: "2026-03-20T10:30:00",
    },
    {
      id: 2,
      clientName: "Maria Oliveira",
      contractNumber: "CTR-2026-0002",
      value: 2500,
      dueDate: "2026-04-05",
      phone: "5511988888888",
      hasSchedule: false,
      scheduleDate: null,
      lastChargeAt: null,
    },
  ];

  const today = new Date();

  const getStatus = (row: any) => {
    if (row.paid) return "pago";
    if (new Date(row.dueDate) < today) return "vencido";
    return "aberto";
  };

  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const matchText =
        search === "" ||
        r.clientName.toLowerCase().includes(search.toLowerCase()) ||
        r.contractNumber.toLowerCase().includes(search.toLowerCase());

      const status = getStatus(r);

      const matchStatus = statusFilter === "todos" || status === statusFilter;

      const matchSchedule =
        scheduleFilter === "todos" ||
        (scheduleFilter === "agendados" && r.hasSchedule) ||
        (scheduleFilter === "nao_agendados" && !r.hasSchedule);

      return matchText && matchStatus && matchSchedule;
    });
  }, [search, statusFilter, scheduleFilter]);

  // ✅ colunas tipadas corretamente
  const columns: GridColDef[] = [
    { field: "clientName", headerName: "Cliente", flex: 1 },
    { field: "contractNumber", headerName: "Contrato", flex: 1 },

    {
      field: "value",
      headerName: "Valor",
      flex: 1,
      renderCell: (params) => `R$ ${params.row.value.toLocaleString("pt-BR")}`,
    },

    {
      field: "dueDate",
      headerName: "Vencimento",
      flex: 1,
      renderCell: (params) => new Date(params.row.dueDate).toLocaleDateString(),
    },
    {
      field: "actions",
      headerName: "Ações",
      flex: 1,
      sortable: false,
      renderCell: (params) => {
        const p = params.row;

        const handleManual = () => {
          const message = `Olá ${p.clientName}, parcela do contrato ${
            p.contractNumber
          } no valor de R$ ${p.value.toLocaleString("pt-BR")}.`;

          const url = `https://wa.me/${p.phone}?text=${encodeURIComponent(
            message,
          )}`;

          window.open(url, "_blank");
        };

        return (
          <Button
            size="small"
            variant="contained"
            startIcon={<WhatsAppIcon />}
            sx={{
              backgroundColor: "#25D366",
              "&:hover": { backgroundColor: "#1ebe5d" },
            }}
            onClick={handleManual}
          >
            Enviar
          </Button>
        );
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      sortable: false,
      renderCell: (params) => {
        const status = getStatus(params.row);

        const color =
          status === "pago"
            ? "#4caf50"
            : status === "vencido"
              ? "#f56359"
              : "#f5ae44";

        return (
          <Box
            sx={{
              background: color,
              color: "#fff",
              px: 1,
              borderRadius: 1,
              fontSize: 12,
              textTransform: "capitalize",
            }}
          >
            {status}
          </Box>
        );
      },
    },
    {
      field: "schedule",
      headerName: "Agendamento",
      flex: 1,
      sortable: false,
      renderCell: (params) => {
        const { hasSchedule, scheduleDate } = params.row;

        if (!hasSchedule) {
          return (
            <Typography fontSize={12} color="text.secondary">
              Sem agendamento
            </Typography>
          );
        }

        const date = new Date(scheduleDate);

        return (
          <Box>
            <Typography fontSize={12}>{date.toLocaleDateString()}</Typography>
            <Typography fontSize={11} color="text.secondary">
              {date.toLocaleTimeString()}
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "lastCharge",
      headerName: "Última cobrança",
      flex: 1,
      sortable: false,
      renderCell: (params) => {
        const { lastChargeAt } = params.row;

        if (!lastChargeAt) {
          return (
            <Typography fontSize={12} color="text.secondary">
              Nunca cobrado
            </Typography>
          );
        }

        const date = new Date(lastChargeAt);

        return (
          <Box>
            <Typography fontSize={12}>{date.toLocaleDateString()}</Typography>
            <Typography fontSize={11} color="text.secondary">
              {date.toLocaleTimeString()}
            </Typography>
          </Box>
        );
      },
    },
  ];

  const [selectionModel, setSelectionModel] = useState<GridRowSelectionModel>({
    type: "include",
    ids: new Set(),
  });

  const selectedRows = useMemo(() => {
    const ids = Array.from(selectionModel.ids);

    return filteredRows.filter((r) => ids.includes(r.id));
  }, [filteredRows, selectionModel]);

  const totalSelected = useMemo(() => {
    return selectedRows.reduce((acc, item) => acc + item.value, 0);
  }, [selectedRows]);

  return (
    <Box p={4}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Gestão de Cobranças
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Gerencie parcelas em aberto, vencidas e acompanhe ações de cobrança e
          agendamentos.
        </Typography>
      </Box>
      {/* FILTROS */}
      <Box display="flex" gap={2} mb={2}>
        <TextField
          placeholder="Buscar cliente ou contrato"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          size="small"
          label="Agendamento"
          value={scheduleFilter}
          onChange={(e) => setScheduleFilter(e.target.value)}
        >
          <MenuItem value="todos">Todos</MenuItem>
          <MenuItem value="agendados">Agendados</MenuItem>
          <MenuItem value="nao_agendados">Não agendados</MenuItem>
        </TextField>

        <Button
          variant="contained"
          disabled={selectedRows.length === 0}
          onClick={() => setOpenMassModal(true)}
        >
          Enviar em massa ({selectedRows.length})
        </Button>
      </Box>

      {/* RESUMO */}
      <Typography mb={1}>
        Total selecionado:{" "}
        <strong>R$ {totalSelected.toLocaleString("pt-BR")}</strong>
      </Typography>

      {/* GRID */}
      <Paper sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          checkboxSelection
          pageSizeOptions={[5, 10]}
          onRowSelectionModelChange={(newSelection) =>
            setSelectionModel(newSelection)
          }
          sx={{ border: 0 }}
        />
      </Paper>

      {/* MODAL */}
      <MassSendModal
        open={openMassModal}
        onClose={() => setOpenMassModal(false)}
        selected={selectedRows}
      />
    </Box>
  );
}
