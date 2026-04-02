import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Chip,
  Typography,
  Divider,
} from "@mui/material";
import { useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  selected: any[];
}

const VARIABLES = [
  { label: "Nome", value: "{nome}" },
  { label: "Valor", value: "{valor}" },
  { label: "Vencimento", value: "{vencimento}" },
  { label: "Contrato", value: "{contrato}" },
];

export default function MassSendModal({ open, onClose, selected }: Props) {
  const [message, setMessage] = useState(`Olá {nome}, tudo bem?\n\nIdentificamos uma pendência no contrato {contrato}.\n\n💰 Valor: R$ {valor}\n📅 Vencimento: {vencimento}\n\nPor favor, realize o pagamento o quanto antes.\n\nSe já pagou, desconsidere esta mensagem.\n\nObrigado!`);

  const [schedule, setSchedule] = useState("");

  const insertVariable = (variable: string) => {
    setMessage((prev) => prev + " " + variable);
  };

  const replaceVariables = (msg: string, item: any) => {
    return msg
      .replace("{nome}", item.clientName || "")
      .replace("{valor}", item.value?.toString() || "")
      .replace("{vencimento}", item.dueDate || "")
      .replace("{contrato}", item.contractNumber || "");
  };

  const handleSend = () => {
    const messages = selected.map((item) => ({
      ...item,
      finalMessage: replaceVariables(message, item),
      schedule,
    }));

    console.log("ENVIAR EM MASSA", messages);

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight="bold">
        Envio de Cobrança em Massa
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Variáveis disponíveis
            </Typography>

            <Box display="flex" gap={1} flexWrap="wrap">
              {VARIABLES.map((v) => (
                <Chip
                  key={v.value}
                  label={v.label}
                  onClick={() => insertVariable(v.value)}
                  clickable
                />
              ))}
            </Box>
          </Box>

          <Divider />

          <TextField
            label="Mensagem"
            multiline
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            fullWidth
          />

          <TextField
            type="datetime-local"
            label="Agendar envio"
            InputLabelProps={{ shrink: true }}
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            fullWidth
          />

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Preview (primeiro cliente)
            </Typography>

            <Box
              p={2}
              border="1px solid #ddd"
              borderRadius={2}
              bgcolor="#fafafa"
              whiteSpace="pre-line"
              fontSize={14}
            >
              {selected.length > 0
                ? replaceVariables(message, selected[0])
                : "Nenhum cliente selecionado"}
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={handleSend}
          disabled={!message}
        >
          Confirmar envio
        </Button>
      </DialogActions>
    </Dialog>
  );
}
