import { useEffect, useState } from "react";

export type UserType = "Sistema" | "Inquilino";

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
  active: boolean;
  dateCreated: string;
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "João Silva",
    email: "joao@email.com",
    type: "Sistema",
    active: true,
    dateCreated: "2024-01-10",
  },
  {
    id: "2",
    name: "Maria Oliveira",
    email: "maria@email.com",
    type: "Inquilino",
    active: true,
    dateCreated: "2024-02-15",
  },
  {
    id: "3",
    name: "Carlos Souza",
    email: "carlos@email.com",
    type: "Inquilino",
    active: false,
    dateCreated: "2024-03-01",
  },
];

export function useUsers() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = () => {
    setLoading(true);

    // simula delay de API
    setTimeout(() => {
      setData(mockUsers);
      setLoading(false);
    }, 500);
  };

  const addUser = (user: Omit<User, "id" | "dateCreated">) => {
    const newUser: User = {
      ...user,
      id: String(Date.now()),
      dateCreated: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    data,
    loading,
    refetch: fetchUsers,
    addUser,
  };
}