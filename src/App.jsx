import React from "react";
import { CssBaseline, Box, Grid, Typography } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CompanyRequestsChart from "./charts/StackedBarChart"; // ✅ Updated import

function App() {
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Topbar />
        <Typography variant="h4" gutterBottom>
          DASHBOARD
        </Typography>

<Grid container spacing={3} justifyContent="center">
  <Grid item xs={12} md={10} lg={8} xl={6}>
    <CompanyRequestsChart title="Daily Requests Per Company" />
  </Grid>
</Grid>

      </Box>
    </Box>
  );
}

export default App;
