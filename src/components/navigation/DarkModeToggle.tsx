import {useContext} from "react";
import {  DarkModeContext } from "../../contexts/DarkModeContext";

import IconButton from '@mui/material/IconButton';

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function DarkModeToggle() {
  const darkModeContext = useContext(DarkModeContext);

  if (!darkModeContext) {
    return null; // or render a fallback UI
  }

  const { isDarkMode, toggleDarkMode } = darkModeContext;

  return (
    <IconButton 
      disableRipple // disables the click ripple effect
      sx={(theme: any) => ({ 
        "&:focus": { outline: "none" }, // removes focus outline
        // primary blue on light mode, normal text color on dark
        color: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.text.primary,
      })}
      size='small' 
      onClick={toggleDarkMode}
    >
      {isDarkMode 
        ? <LightModeIcon sx={{ color: 'inherit' }} /> 
        : <DarkModeIcon sx={{ color: 'inherit' }} />
      }
    </IconButton>
  );
}