export type Transfer = {
  name: string;
  paid: boolean;
  paidAt?: string;
};

export type Installment = {
  number: number;
  value: number;
  dueDate: string;
  paid: boolean;
  paidAt?: string;
  pix: string;
  whatsappSent: boolean;
  whatsappSentAt?: string;
  transfers: Transfer[];
};

export type Contract = {
  contractNumber: string;
  clientName: string;
  totalValue: number;
  beneficiaries: {
    name: string;
    percentage: number;
  }[];
  installments: Installment[];
};