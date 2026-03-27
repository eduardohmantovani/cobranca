import { useEffect, useState } from "react";

export type ComissionarioType = "advogado_interno" | "advogado_externo";

export interface Comissionario {
  id: string;
  name: string;
  cpfCnpj: string;
  email: string;
  type: ComissionarioType;
  active: boolean;
  dateCreated: string;
}

const mock: Comissionario[] = [
  {
    id: "1",
    name: "Carlos Mendes",
    cpfCnpj: "12345678901",
    email: "carlos@imob.com",
    type: "advogado_interno",
    active: true,
    dateCreated: "2024-01-10",
  },
  {
    id: "2",
    name: "Imobiliária XPTO",
    cpfCnpj: "12345678000199",
    email: "contato@xpto.com",
    type: "advogado_interno",
    active: true,
    dateCreated: "2024-02-01",
  },
  {
    id: "3",
    name: "Ana Souza",
    cpfCnpj: "98765432100",
    email: "ana@email.com",
    type: "advogado_externo",
    active: false,
    dateCreated: "2024-03-05",
  },
];

export function useComissionarios() {
  const [data, setData] = useState<Comissionario[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchData = () => {
    setIsLoading(true);
    setError(false);

    setTimeout(() => {
      try {
        setData(mock);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }, 500);
  };

  const addComissionario = (
    payload: Omit<Comissionario, "id" | "dateCreated">
  ) => {
    const novo: Comissionario = {
      ...payload,
      id: String(Date.now()),
      dateCreated: new Date().toISOString(),
    };

    mock.push(novo);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
    addComissionario,
  };
}