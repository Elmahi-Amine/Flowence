import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from "@mui/material";

// Icons
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 240;

interface SidebarProps {
  onNavigate?: (page: string) => void; // Optional callback if you want to handle clicks
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        left: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          // start the drawer BELOW the TopBar so TopBar can span the full width
          top: "64px",
          zIndex: (theme: any) => theme.zIndex.drawer,
          backgroundColor: "#1e1e2f",
          color: "#fff",
        },
      }}
    >
      {/* keep Toolbar if you want consistent spacing */}
      <Toolbar />

      {/* Sidebar content */}
      <Box sx={{ overflowY: "auto" }}>
        <List>
          <ListItem  onClick={() => onNavigate?.("Home")}>
            <ListItemIcon>
              <HomeIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItem>

          <ListItem  onClick={() => onNavigate?.("Dashboard")}>
            <ListItemIcon>
              <DashboardIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>

          <ListItem  onClick={() => onNavigate?.("Users")}>
            <ListItemIcon>
              <PeopleIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItem>

          <ListItem  onClick={() => onNavigate?.("Settings")}>
            <ListItemIcon>
              <SettingsIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
