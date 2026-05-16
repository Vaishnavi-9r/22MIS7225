import {
  Box,
  Typography,
  Toolbar,
} from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import { useState } from "react";

const Notifications = () => {
  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  return (
    <Box sx={{ display: "flex" }}>
      <Navbar
        toggleSidebar={() =>
          setSidebarOpen(!sidebarOpen)
        }
      />

      <Sidebar open={sidebarOpen} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          background:
            "linear-gradient(to right, #f5f7fa, #e4ecf5)",
          minHeight: "100vh",
        }}
      >
        <Toolbar />

        <Typography
          variant="h3"
          fontWeight="bold"
          mb={3}
        >
          Notifications Page
        </Typography>

        <Typography variant="h6">
          View all notifications here.
        </Typography>
      </Box>
    </Box>
  );
};

export default Notifications;