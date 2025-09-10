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
import DashboardIcon from "@mui/icons-material/Dashboard";
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import InventoryIcon from '@mui/icons-material/Inventory';
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const routes = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard",key:1 },
  { text: "Products", icon: <InventoryIcon />, path: "/products" ,key:2},
  { text: "Stock", icon: <QueryStatsIcon />, path: "/stock",key:3 },
  //{ text: "Settings", icon: <SettingsIcon />, path: "/settings" },
]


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
          {routes.map((route) => (
            <ListItem onClick={() => navigate(route.path)} key={route.key}>
              <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                {route.icon}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  {route.text}
                </Typography>
              }
            />
          </ListItem>
          ))}
          {/* <ListItem onClick={() => navigate("/dashboard")}>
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

          <ListItem onClick={() => navigate("/stock")}>
            <ListItemIcon sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
              <QueryStatsIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography sx={(theme: any) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>
                  Stock
                </Typography>
              }
            />
          </ListItem> */}

          {/* <ListItem onClick={() => navigate("*")}>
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
          </ListItem> */}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
