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

  const darkModeContext = useContext(DarkModeContext);
  const isDarkMode = darkModeContext?.isDarkMode ?? false;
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
      <MenuItem onClick={handleMenuClose} sx={(theme: Theme) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>Profile</MenuItem>
      <MenuItem onClick={handleMenuClose} sx={(theme: Theme) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>My account</MenuItem>
      <MenuItem onClick={handleSignOut} sx={(theme: Theme) => ({ color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary })}>Sign Out</MenuItem>
    </Menu>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={1}
        color="default" // use background.paper instead of primary
        sx={(theme: Theme) => ({
          height: "64px",
          // make sure AppBar is above the Drawer
          zIndex: theme.zIndex.drawer + 2,
          backgroundColor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`, // outlined look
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
                style={{ width: "120px", height: "auto", objectFit: "contain", filter: isDarkMode ? 'none' : undefined }}
              />
            </IconButton>

            {/* Center: Page title */}
            <Typography
              variant="h6"
              sx={{
                textAlign: 'center',
                flexGrow: 1,
                color: (theme: Theme) =>
                  theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary,
              }}
            >
              {currentPage}
            </Typography>

            {/* Right: Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: (theme: Theme) => theme.palette.text.primary }}>
              <DarkModeToggle />
              <IconButton
                sx={(theme: Theme) => ({
                  "&:focus": { outline: "none" },
                  color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary,
                })}
                disableRipple
                size="large"
                aria-label="show new notifications"
              >
                <Badge badgeContent={notificationCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              <IconButton
                disableRipple
                sx={(theme: Theme) => ({
                  "&:focus": { outline: "none" },
                  color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary,
                })}
                size="large"
                edge="end"
                aria-label="manage settings and personalisation"
                aria-controls={menuId}
                aria-haspopup="true"
                onClick={handleMenuOpen}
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
