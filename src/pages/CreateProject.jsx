import React from "react";
import { Box, Grid, Typography, TextField, Button, Select, MenuItem, Paper } from "@mui/material";
import "./CreateProject.css";

export default function CreateProject() {
  return (
    <Box className="container">
      <Grid container spacing={2} alignItems="stretch">
        {/* ===== Form 1 ===== */}
        <Grid item xs={5}>
          <Paper className="form-box" elevation={3}>
            <Typography variant="h6" className="heading">Form 1</Typography>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <TextField fullWidth className="field" />
            <TextField fullWidth className="field" />
          </Paper>
        </Grid>

        {/* ===== Labels ===== */}
        <Grid item xs={2}>
          <Box className="labels-container">
            <Box className="labels">
              <Typography>Customer</Typography>
              <Typography>Project Name</Typography>
              <Typography>SAP Project Lead No</Typography>
              <Typography>SAP Project No</Typography>
              <Typography>Business Division</Typography>
              <Typography>Project Manager</Typography>
              <Typography>Configuration Manager</Typography>
              <Typography>Quality Development System</Typography>
            </Box>
          </Box>
        </Grid>

        {/* ===== Form 2 ===== */}
        <Grid item xs={5}>
          <Paper className="form-box" elevation={3}>
            <Typography variant="h6" className="heading">Form 2</Typography>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <TextField fullWidth className="field" />
            <TextField fullWidth className="field" />
            <Box display="flex" className="field">
              <TextField fullWidth />
              <Button variant="contained" className="generate-btn">Generate</Button>
            </Box>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
            <Select fullWidth displayEmpty className="field"><MenuItem value="">Select</MenuItem></Select>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
