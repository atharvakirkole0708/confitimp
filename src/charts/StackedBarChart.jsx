import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography, CircularProgress } from "@mui/material";
import styles from "./StackedBarChart.module.css";
import axios from "../service/chartservice";

const StackedBarChart = ({ title }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/chart/daily-company-requests")
      .then((res) => {
        // 🧠 Convert backend data to chart format with label adjustment
        const formatted = res.data.map(item => ({
          date: item.date === "2024-01-01" ? "2024 Summary" : item.date,
          hella: item.hellaCount,
          fce: item.fceCount
        }));
        setData(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching chart data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <Card className={styles.chartCard}>
      <CardContent>
        <Typography className={styles.chartTitle}>{title}</Typography>
        <div className={styles.chartContainer}>
          {loading ? (
            <CircularProgress />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="hella" stackId="a" fill="#e57373" />
                <Bar dataKey="fce" stackId="a" fill="#4fc3f7" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StackedBarChart;
