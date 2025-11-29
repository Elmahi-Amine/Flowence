import React from 'react';
import { Helmet } from "react-helmet-async";
import TopBar from "../navigation/TopBar";
import Sidebar from "../navigation/Sidebar";
import { Box } from "@mui/material";

type LayoutProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

const drawerWidth = 240; // keep in sync with Sidebar


const Layout: React.FC<LayoutProps> = ({ title, description, children }) => {

  return (
    <>
      <Helmet>
        <title>{title}</title>
        {description ? <meta name="description" content={description} /> : null}
      </Helmet>
      
        {/* Top Bar - FULL WIDTH (remove width/ml) */}
        <TopBar currentPage={title} />

        <Sidebar />

        {/* Main content sits below fixed AppBar */}
        <Box component="main" sx={{ width: `calc(100vw - ${drawerWidth}px - 10px)`,display:'flex',mt: "64px", ml: `${drawerWidth}px`, p: 2 }}>
          {children}
        </Box>
    </>
  );
};

export default Layout;
