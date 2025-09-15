import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  Paper,
} from "@mui/material";
import "./Seperatecss.css";
import {
  getAllCustomers,
  getAllDepartments,
  createProject,
} from "./service/service.js";
import { useEffect, useState } from "react";

export default function Seperate() {
  const [customers, setCustomers] = useState([]);
  const [businessDivisions, setBusinessDivisions] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");

  // State for form inputs
  const [customer, setCustomer] = useState("");
  const [projectName, setProjectName] = useState("");
  const [sapLeadNo, setSapLeadNo] = useState("");
  const [sapProjectNo, setSapProjectNo] = useState("");
  const [projectManager, setProjectManager] = useState("");
  const [configManager, setConfigManager] = useState("");
  const [qualitySystem, setQualitySystem] = useState("");

  useEffect(() => {
    getAllCustomers()
      .then((data) => setCustomers(data))
      .catch((err) => console.error("Error fetching customers:", err));

    getAllDepartments()
      .then((data) => setBusinessDivisions(data))
      .catch((err) => console.error("Error fetching divisions:", err));
  }, []);

  // Save handler
  const handleSave = async () => {
    const payload = {
      customer,
      projectName,
      sapLeadNo,
      sapProjectNo,
      businessDivision: selectedDivision,
      projectManager,
      configurationManager: configManager,
      qualityDevelopmentSystem: qualitySystem,
    };
    try {
      const response = await createProject(payload);
      console.log("Project created:", response);
      alert("Project created successfully!");
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Failed to create project");
    }
  };

  const handleCancel = () => {
    // Reset all fields
    setCustomer("");
    setProjectName("");
    setSapLeadNo("");
    setSapProjectNo("");
    setSelectedDivision("");
    setProjectManager("");
    setConfigManager("");
    setQualitySystem("");
  };

  return (
    <Box className="container">
      <Box>
        <Select fullWidth className="input" displayEmpty>
          <MenuItem value="">Select</MenuItem>
        </Select>
        <Typography className="label">Development Enviornment</Typography>

        <Select fullWidth className="input" displayEmpty>
          <MenuItem value="">Select</MenuItem>
        </Select>
        <Typography className="label">Project Type</Typography>
      </Box>
      <Grid container spacing={6} alignItems="stretch">
        {/* FORM 1 */}
        <Grid item xs={6}>
          <Paper className="form-box" elevation={3}>
            <Typography variant="h6" className="heading">
              Form 1
            </Typography>

            {/* Customer Combobox */}
            <Box className="form-row">
              <Select
                fullWidth
                className="input"
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                displayEmpty
              >
                <MenuItem value="">Select</MenuItem>
                {customers.map((customer) => (
                  <MenuItem key={customer.id} value={customer.id}>
                    {customer.name}
                  </MenuItem>
                ))}
              </Select>
              <Typography className="label">Customer</Typography>
            </Box>

            <Box className="form-row">
              <Select fullWidth className="input" displayEmpty>
                <MenuItem value="">Select</MenuItem>
              </Select>
              <Typography className="label">Project Name</Typography>
            </Box>
            <Box className="form-row">
              <Select fullWidth className="input" displayEmpty>
                <MenuItem value="">Select</MenuItem>
              </Select>
              <Typography className="label">SAP Project Lead No</Typography>
            </Box>
            <Box className="form-row">
              <Select fullWidth className="input" displayEmpty>
                <MenuItem value="">Select</MenuItem>
              </Select>
              <Typography className="label">SAP Project No</Typography>
            </Box>
            <Box className="form-row">
              <TextField fullWidth className="input" />
              <Typography className="label">Business Division</Typography>
            </Box>
            <Box className="form-row">
              <TextField fullWidth className="input" />
              <Typography className="label">Project Manager</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={6}>
          <Paper className="form-box" elevation={3}>
            <Typography variant="h6" className="heading">
              Form 2
            </Typography>

            {/* Customer */}
            <Box className="form-row">
              <Select
                fullWidth
                className="input"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                displayEmpty
              >
                <MenuItem value="">Select</MenuItem>
                {customers.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.name}
                  </MenuItem>
                ))}
              </Select>
              <Typography className="label">Customer</Typography>
            </Box>

            {/* Project Name */}
            <Box className="form-row">
              <TextField
                fullWidth
                className="input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              <Typography className="label">Project Name</Typography>
            </Box>

            {/* SAP Lead No */}
            <Box className="form-row">
              <TextField
                fullWidth
                className="input"
                value={sapLeadNo}
                onChange={(e) => setSapLeadNo(e.target.value)}
              />
              <Typography className="label">SAP Project Lead No</Typography>
            </Box>

            {/* SAP Project No */}
            <Box className="form-row">
              <Box display="flex" gap={1} flex={1}>
                <TextField
                  fullWidth
                  className="input"
                  value={sapProjectNo}
                  onChange={(e) => setSapProjectNo(e.target.value)}
                />
                <Button variant="contained">Generate</Button>
              </Box>
              <Typography className="label">SAP Project No</Typography>
            </Box>

            {/* Business Division */}
            <Box className="form-row">
              <Select
                fullWidth
                className="input"
                value={selectedDivision}
                onChange={(e) => setSelectedDivision(e.target.value)}
                displayEmpty
              >
                <MenuItem value="">Select</MenuItem>
                {businessDivisions.map((division) => (
                  <MenuItem key={division.id} value={division.id}>
                    {division.name}
                  </MenuItem>
                ))}
              </Select>
              <Typography className="label">Business Division</Typography>
            </Box>

            {/* Project Manager */}
            <Box className="form-row">
              <TextField
                fullWidth
                className="input"
                value={projectManager}
                onChange={(e) => setProjectManager(e.target.value)}
              />
              <Typography className="label">Project Manager</Typography>
            </Box>

            {/* Configuration Manager */}
            <Box className="form-row">
              <TextField
                fullWidth
                className="input"
                value={configManager}
                onChange={(e) => setConfigManager(e.target.value)}
              />
              <Typography className="label">Configuration Manager</Typography>
            </Box>

            {/* Quality Development System */}
            <Box className="form-row">
              <TextField
                fullWidth
                className="input"
                value={qualitySystem}
                onChange={(e) => setQualitySystem(e.target.value)}
              />
              <Typography className="label">
                Quality Development System
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box display="flex" justifyContent="flex-end" mt={2} gap={2}>
              <Button variant="contained" color="primary" onClick={handleSave}>
                Save
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
