import React, { useState } from "react";
import { Box, CssBaseline } from "@mui/material";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const loggedUserEmail = localStorage.getItem("email");
  const loggedUserPhone = localStorage.getItem("phone_number");
  const loggedUserId = localStorage.getItem("userId");
  const loggedUserroleName = localStorage.getItem("roleName");
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <Sidebar isSidebarOpen={isSidebarOpen} />
      <Box
 
        sx={{
          flexGrow: 1,
          p: 3,
          mt: "64px",
          ml: { sm: isSidebarOpen ? "240px" : "65px" },
          transition: "margin 0.3s ease",
          width: "100%",
          minHeight: "100vh", 
          backgroundColor: "#f5f6fa",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
