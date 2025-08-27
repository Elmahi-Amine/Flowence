import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
} from "@mui/material";

// Icons
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        left: 0,
        "& .MuiDrawer-paper": (theme: any) => ({
          width: drawerWidth,
          boxSizing: "border-box",
          // start the drawer BELOW the TopBar so TopBar can span the full width
          top: "0",
          zIndex: theme.zIndex.drawer,
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          borderRight: `1px solid ${theme.palette.divider}`, // outlined look
        }),
      }}
    >
      {/* keep Toolbar if you want consistent spacing */}
      <Toolbar />

      {/* Sidebar content */}
      <Box sx={{ overflowY: "auto" }}>
        <List>
          <ListItem onClick={() => navigate("/dashboard")}>
            <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  Home
                </Typography>
              }
            />
          </ListItem>

          <ListItem onClick={() => navigate("/invoice-editor")}>
            <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  Invoice Editor
                </Typography>
              }
            />
          </ListItem>

          <ListItem onClick={() => navigate("*")}>
            <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  Users
                </Typography>
              }
            />
          </ListItem>

          <ListItem onClick={() => navigate("*")}>
            <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  Settings
                </Typography>
              }
            />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
