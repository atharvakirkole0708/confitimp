import React from "react";
import { CssBaseline, Box, Grid, Typography } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CompanyRequestsChart from "./charts/StackedBarChart"; // ✅ Updated import
import { Router, Routes ,Route} from "react-router-dom";
import CreateProject from "./pages/CreateProject";
import Seperate from "./pages/Seperate";

function App() {
  return (

      <Routes>
        {/* ✅ Wrap the component in JSX */}
        <Route path="/page" element={<CreateProject/>} />
        <Route path="/seperate" element={<Seperate/>} />
      </Routes>

  );
}

export default App;
