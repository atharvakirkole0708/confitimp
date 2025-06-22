import React from "react";
import { AppBar, Toolbar, Typography, Avatar, Box } from "@mui/material";

const Topbar = () => (
  <AppBar position="static" elevation={0} color="transparent">
    <Toolbar sx={{ justifyContent: "space-between" }}>
      <Typography variant="h6" noWrap>
        DASHBOARD
      </Typography>
      <Avatar sx={{ bgcolor: "#ff7043" }}>U</Avatar>
    </Toolbar>
  </AppBar>
);

export default Topbar;