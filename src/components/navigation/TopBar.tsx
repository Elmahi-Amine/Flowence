// react
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// mui 
import { AppBar, Toolbar, Typography, Container, Box, IconButton, Badge, Menu, MenuItem } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
// mui icons
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
// contexts
import { DarkModeContext } from "../../contexts/DarkModeContext";
// components
import DarkModeToggle from "./DarkModeToggle";

export default function TopBar({ currentPage, sx }: { currentPage: string; sx?: SxProps<Theme> }) {
  const [notificationCount, setNotificationCount] = useState(0);
  useEffect(() => {
    const fetchNotificationCount = async () => {
      const response = await fetch('/api/notifications/count');
      const data = await response.json();
      setNotificationCount(data.count);
    };
    fetchNotificationCount();
  }, []);

  const isDarkMode = useContext(DarkModeContext);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleSignOut = () => {
    navigate('/login');
    console.log('sign out');
  };
  const menuId = 'primary-search-account-menu';
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      id={menuId}
      keepMounted
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
      <MenuItem onClick={handleMenuClose}>My account</MenuItem>
      <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
    </Menu>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={1}
        sx={(theme: Theme) => ({
          height: "64px",
          // make sure AppBar is above the Drawer
          zIndex: theme.zIndex.drawer + 2,
          // merge any incoming sx (object or function result)
          ...(typeof sx === "function" ? (sx as any)(theme) : (sx as any)),
        })}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Left: Logo */}
            <IconButton
              disableRipple
              sx={{
                "&:focus": { outline: "none" },
              }}
              onClick={() => navigate('/dashboard')}
            >
              <img
                src={isDarkMode ? "/images/logo_dark.png" : "/images/logo_light.png"}
                alt="Logo"
                style={{ width: "80px", height: "auto", objectFit: "contain" }}
              />
            </IconButton>

            {/* Center: Page title */}
            <Typography variant="h6" sx={{ textAlign: 'center', flexGrow: 1 }}>
              {currentPage}
            </Typography>

            {/* Right: Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <DarkModeToggle />
              <IconButton
                sx={{
                  "&:focus": { outline: "none" },
                }}
                disableRipple
                size="large"
                aria-label="show new notifications"
                color="inherit"
              >
                <Badge badgeContent={notificationCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              <IconButton
                disableRipple
                sx={{
                  "&:focus": { outline: "none" },
                }}
                size="large"
                edge="end"
                aria-label="manage settings and personalisation"
                aria-controls={menuId}
                aria-haspopup="true"
                onClick={handleMenuOpen}
                color="inherit"
              >
                <SettingsIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {renderMenu}
    </>
  );
}
