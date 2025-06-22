import React from "react";
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GridViewIcon from "@mui/icons-material/GridView";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SettingsIcon from "@mui/icons-material/Settings";

const Sidebar = () => (
  <Drawer variant="permanent" anchor="left" sx={{ width: 80, flexShrink: 0,
    '& .MuiDrawer-paper': { width: 80, boxSizing: 'border-box', backgroundColor: '#1e293b', color: '#fff' },
  }}>
    <Toolbar />
    <List>
      {[DashboardIcon, GridViewIcon, PeopleIcon, AttachMoneyIcon, SettingsIcon].map((Icon, index) => (
        <ListItem button key={index} sx={{ justifyContent: 'center' }}>
          <ListItemIcon sx={{ color: '#fff', minWidth: 'auto' }}>
            <Icon />
          </ListItemIcon>
        </ListItem>
      ))}
    </List>
  </Drawer>
);

export default Sidebar;