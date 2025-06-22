import React from "react";
import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography } from "@mui/material";

const data = [
  { month: "Jan", value: 13000 },
  { month: "Feb", value: 16000 },
  { month: "Mar", value: 17000 },
  { month: "Apr", value: 21000 },
  { month: "May", value: 23000 },
  { month: "Jun", value: 22000 },
  { month: "Jul", value: 24000 },
  { month: "Aug", value: 26000 },
  { month: "Sep", value: 25000 },
  { month: "Oct", value: 27000 },
  { month: "Nov", value: 29000 },
  { month: "Dec", value: 31000 },
];

const LineChart = ({ title }) => (
  <Card>
    <CardContent>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <ResponsiveContainer width="100%" height={250}>
        <ReLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#1976d2" strokeWidth={2} />
        </ReLineChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default LineChart;