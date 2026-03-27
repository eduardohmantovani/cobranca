import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Collapse, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import React, { useState } from "react";
import type { MenuItem } from "./menu-items";



interface MenuListProps {
    items: MenuItem[];
    open: boolean;
    perfilDoUsuario: number;
    location: import("react-router-dom").Location;
    navigate: (path: string) => void;
    nivel?: number;
}

const MenuList = ({
    items, open, perfilDoUsuario, location, navigate
}: MenuListProps) => {
    const [openStates, setOpenStates] = useState<{ [key: string]: boolean }>({});

    const toggle = (name: string) => {
        setOpenStates((prev) => ({ ...prev, [name]: !prev[name] }));
    };



    return (
        <List>
            {items.map((item) => {
     
                const hasChildren = item.children && item.children.length > 0;
                return (
                    <div key={item.name}>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() =>
                                    hasChildren ? toggle(item.name) : navigate(item.route!)
                                }

                                selected={item.route === location.pathname}
                            >
                                <ListItemIcon>
                                    {React.cloneElement(item.icon(), {
                                        style: {
                                            color:
                                                item.route === location.pathname ? "#00508b" : "inherit",
                                        },
                                    })}
                                </ListItemIcon>
                                <ListItemText primary={item.name} sx={{ textWrap: "wrap" }} />
                                {hasChildren &&
                                    (openStates[item.name] ? <ExpandLess /> : <ExpandMore />)}
                            </ListItemButton>
                        </ListItem>

                        {hasChildren && (
                            <Collapse in={openStates[item.name]} timeout="auto" unmountOnExit sx={{ pl: open ? 4 : 0 }}>
                                <MenuList
                                    items={item.children!}
                                    open={open}
                                    perfilDoUsuario={perfilDoUsuario}
                                    location={location}
                                    navigate={navigate}
                                />
                            </Collapse>
                        )
                        }
                    </div>
                );
            })}
        </List >
    )
}

export default MenuList