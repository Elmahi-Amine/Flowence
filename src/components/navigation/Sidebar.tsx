import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Divider,
  ListSubheader,
  alpha,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

// (Keep all your icon imports as they were)
import DashboardIcon from "@mui/icons-material/Dashboard";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import InventoryIcon from "@mui/icons-material/Inventory";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import SummarizeIcon from "@mui/icons-material/Summarize";
import EditNoteIcon from '@mui/icons-material/EditNote';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';


const drawerWidth = 240;

const mainRoutes = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard", key: 1 },
  { text: "Products", icon: <InventoryIcon />, path: "/products", key: 2 },
  { text: "Stock", icon: <QueryStatsIcon />, path: "/stock", key: 3 },
  { text: "Operations", icon: <RequestQuoteIcon />, path: "/operations", key: 4 },
  { text: "Sales Reports", icon: <SummarizeIcon />, path: "/sales-reports", key: 5 },
];

const quickActionRoutes = [
    
    { text: "Edit Stock", icon: <EditNoteIcon />, path: "/operations/new", key: 7 },
    { text: "M Report", icon: <AssessmentIcon />, path: "/operations/new", key: 8 },
    { text: "Purchase Report", icon: <ReceiptLongIcon />, path: "/operations/new", key: 9 },
]

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const commonItemStyles = (theme: any) => ({
    // Default state: Set text and icon color to your primary blue
    color: theme.palette.primary.main,
    '& .MuiListItemIcon-root': {
      color: 'inherit', // Makes icon inherit the blue color
    },

    // Hover state for non-selected items
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.04),
    },
  });

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflowY: "auto" }}>
        <List>
          {mainRoutes.map((route) => (
            <ListItemButton
              key={route.key}
              selected={location.pathname === route.path}
              onClick={() => navigate(route.path)}
              sx={(theme) => ({
                ...commonItemStyles(theme),
                // Selected state: ONLY change the background
                '&.Mui-selected': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.12),
                  },
                },
              })}
            >
              <ListItemIcon>{route.icon}</ListItemIcon>
              <ListItemText primary={route.text} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ my: 1 }} />

        <List
          subheader={
            <ListSubheader component="div" sx={{ bgcolor: 'transparent' }}>
              Quick Actions
            </ListSubheader>
          }
        >
          {quickActionRoutes.map((action) => (
             <ListItemButton
                key={action.key}
                onClick={() => navigate(action.path)}
                sx={commonItemStyles} // Apply the same consistent styles
            >
                <ListItemIcon>{action.icon}</ListItemIcon>
                <ListItemText primary={action.text} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;