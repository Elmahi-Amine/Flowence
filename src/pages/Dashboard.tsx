import { Helmet } from "react-helmet-async";
import TopBar from "../components/navigation/TopBar";
import Sidebar from "../components/navigation/Sidebar.tsx";
import { Box } from "@mui/material";

const drawerWidth = 240; // keep in sync with Sidebar


const Dashboard = () => {

  return (
    <>
      <Helmet>
        <title>Dashboard</title>
        <meta name="description" content="Dashboard page" />
      </Helmet>
      
        {/* Top Bar - FULL WIDTH (remove width/ml) */}
        <TopBar currentPage={"Dashboard"} />

        <Sidebar />

        {/* Main content sits below fixed AppBar */}
        <Box component="main" sx={{ mt: "64px", ml: `${drawerWidth}px`, p: 2 }}>
          {/* ... page content goes here ... */}
        </Box>
    </>
  );
};

export default Dashboard;
