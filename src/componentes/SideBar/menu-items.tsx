import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import type { JSX } from "react";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";

export type MenuItem = {
  name: string;
  route?: string;
  icon: () => JSX.Element;
  accessibleFor: number[];
  children?: MenuItem[];
};

export const menuItem: MenuItem[] = [
  {
    name: "Dashboard",
    route: "/dashboard",
    icon: () => <DashboardOutlinedIcon />,
    accessibleFor: [1, 2],
  },
  {
    name: "Contratos",
    route: "/ContratosPage",
    icon: () => <DescriptionOutlinedIcon />,
    accessibleFor: [1, 2],
  },
    {
    name: "Cobrança",
    route: "/ParcelasPage",
    icon: () => <DescriptionOutlinedIcon />,
    accessibleFor: [1, 2],
  },
  {
    name: "Cadastros",
    icon: () => <FolderSharedOutlinedIcon />,
    accessibleFor: [1],
    children: [
      {
        name: "Beneficiários",
        route: "/BeneficiariosPage",
        icon: () => <AccountBalanceOutlinedIcon />,
        accessibleFor: [1],
      },
      {
        name: "Clientes",
        route: "/ClientesPage",
        icon: () => <BadgeOutlinedIcon />,
        accessibleFor: [1],
      },
      {
        name: "Usuários",
        route: "/UsuariosPage",
        icon: () => <PersonAddAltOutlinedIcon />,
        accessibleFor: [1],
      },
    ],
  },
  {
    name: "Configurações",
    icon: () => <SettingsOutlinedIcon />,
    accessibleFor: [1],
    children: [
      {
        name: "Automações",
        route: "/alcada",
        icon: () => <AutoFixHighOutlinedIcon />,
        accessibleFor: [1],
      },
    ],
  },
];