import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ReceiptIcon from "@mui/icons-material/Receipt";

import type { Contract } from "../../types";

export default function ContratoDetalhe() {
  const contract: Contract = {
    contractNumber: "CTR-2026-0001",
    clientName: "João Silva",
    totalValue: 6000,
    beneficiaries: [
      { name: "Dr. Carlos Mendes", percentage: 60 },
      { name: "Escritório Central", percentage: 40 },
    ],
    installments: [
      {
        number: 1,
        value: 3000,
        dueDate: "2024-02-10",
        paid: true,
        paidAt: "2024-02-09",
        pix: "11999999999",
        whatsappSent: true,
        whatsappSentAt: "2024-02-08",
        transfers: [
          {
            name: "Dr. Carlos Mendes",
            paid: true,
            paidAt: "2024-02-10",
          },
          {
            name: "Escritório Central",
            paid: true,
            paidAt: "2024-02-10",
          },
        ],
      },
      {
        number: 2,
        value: 3000,
        dueDate: "2024-03-10",
        paid: false,
        pix: "11999999999",
        whatsappSent: false,
        transfers: [
          {
            name: "Dr. Carlos Mendes",
            paid: false,
          },
          {
            name: "Escritório Central",
            paid: false,
          },
        ],
      }
    ],
  };

  const getStatus = (p: any) => {
    if (p.paid) return { label: "Pago", color: "success" };
    if (new Date(p.dueDate) < new Date())
      return { label: "Atrasado", color: "error" };
    return { label: "Pendente", color: "warning" };
  };

  const copyPix = (pix: string) => {
    navigator.clipboard.writeText(pix);
  };

  const openWhatsApp = (phone: string, installment: any) => {
    const message = `Olá! 

Referente ao contrato ${contract.contractNumber}.

Parcela ${installment.number} no valor de R$ ${installment.value.toLocaleString(
      "pt-BR",
    )} está ${installment.paid ? "paga" : "pendente"}.

Vencimento: ${new Date(installment.dueDate).toLocaleDateString()}

Chave PIX: ${installment.pix}

Fico à disposição `;

    const url = `https://wa.me/5517997592213?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  const downloadBoleto = (installment: any) => {
    const url = `/api/boletos/${installment.number}`;
    window.open(url, "_blank");
  };

  return (
    <Box p={4} sx={{ background: "#f4f6f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <Typography variant="h5" fontWeight="bold">
        {contract.contractNumber}
      </Typography>

      <Typography color="text.secondary" mb={3}>
        {contract.clientName} • R$ {contract.totalValue.toLocaleString("pt-BR")}
      </Typography>

      {/* PARCELAS */}
      <Grid container spacing={2}>
        {contract.installments.map((p) => {
          const status = getStatus(p);

          return (
            <Grid size={12} key={p.number}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent sx={{ py: 2 }}>
                  {/* HEADER */}
                  <Box display="flex" alignItems="center">
                    <Box flex={1}>
                      <Typography fontWeight="bold">
                        Parcela {p.number}
                      </Typography>

                      <Typography variant="caption">
                        Vencimento: {new Date(p.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>

                    <Chip
                      label={status.label}
                      color={status.color as any}
                      size="small"
                    />
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  {/* INFO */}
                  <Grid container spacing={1}>
                    <Grid size={6}>
                      <Typography variant="caption">Valor</Typography>
                      <Typography fontWeight="bold">
                        R$ {p.value.toLocaleString("pt-BR")}
                      </Typography>
                    </Grid>

                    <Grid size={6}>
                      <Typography variant="caption">Pago em</Typography>
                      <Typography fontWeight="bold">
                        {p.paid && p.paidAt
                          ? new Date(p.paidAt).toLocaleDateString()
                          : "-"}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* PIX + AÇÕES */}
                  <Box
                    mt={1}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      background: "#eef6ff",
                      borderRadius: 2,
                      px: 1.5,
                      py: 1,
                    }}
                  >
                    <Typography variant="caption">PIX: {p.pix}</Typography>

                    <Box display="flex" alignItems="center" gap={1}>
                      {/* COPIAR */}
                      <Tooltip title="Copiar PIX">
                        <IconButton size="small" onClick={() => copyPix(p.pix)}>
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      {/* WHATSAPP */}
                      <Tooltip
                        title={
                          p.paid
                            ? "Parcela já paga"
                            : p.whatsappSent && p.whatsappSentAt
                              ? `Enviado em ${new Date(
                                  p.whatsappSentAt,
                                ).toLocaleDateString()}`
                              : "Enviar cobrança"
                        }
                      >
                        <span>
                          <IconButton
                            size="small"
                            disabled={p.paid}
                            onClick={() => openWhatsApp(p.pix, p)}
                          >
                            <WhatsAppIcon
                              fontSize="small"
                              color={p.whatsappSent ? "success" : "disabled"}
                            />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Baixar boleto">
                        <span>
                          <IconButton
                            size="small"
                            disabled={p.paid}
                            onClick={() => downloadBoleto(p)}
                          >
                            <ReceiptIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  {/* REPASSE */}
                  <Typography variant="caption" color="text.secondary">
                    Repasse para beneficiários
                  </Typography>

                  <Grid container spacing={1} mt={0.5}>
                    {contract.beneficiaries.map((b, i) => {
                      const transfer = p.transfers.find(
                        (t: any) => t.name === b.name,
                      );

                      const value = (p.value * b.percentage) / 100;

                      return (
                        <Grid size={12} key={i}>
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{
                              background: "#fafafa",
                              borderRadius: 2,
                              px: 1.5,
                              py: 1,
                            }}
                          >
                            <Box>
                              <Typography fontSize={13}>{b.name}</Typography>

                              <Typography variant="caption">
                                {b.percentage}% • R${" "}
                                {value.toLocaleString("pt-BR")}
                              </Typography>
                            </Box>

                            <Box textAlign="right">
                              <Chip
                                label={transfer?.paid ? "Pago" : "Pendente"}
                                color={transfer?.paid ? "success" : "warning"}
                                size="small"
                              />

                              <Typography variant="caption" display="block">
                                {transfer?.paidAt
                                  ? new Date(
                                      transfer.paidAt,
                                    ).toLocaleDateString()
                                  : "-"}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
