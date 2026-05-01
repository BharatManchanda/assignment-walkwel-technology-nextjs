import { Box, NoSsr, Skeleton } from "@mui/material";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { revenueTrendData } from "@/app/data/dashboard";
import { formatCompactNumber, formatCurrency } from "@/app/lib/formatters";
import DashboardPanel from "../DashboardPanel";

export default function RevenueGrowthCard() {
  return (
    <DashboardPanel title="Revenue Growth Trend">
      <Box sx={{ height: 270 }}>
        <NoSsr fallback={<Skeleton variant="rounded" height="100%" />}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueTrendData}
              margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4E5DD8" stopOpacity={0.34} />
                  <stop offset="95%" stopColor="#4E5DD8" stopOpacity={0.04} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#E6ECF5" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6A758B" }}
              />
              <YAxis
                width={48}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6A758B" }}
                tickFormatter={(value) => formatCompactNumber(Number(value))}
              />
              <Tooltip
                cursor={{ stroke: "#C5CEE0", strokeDasharray: "4 4" }}
                contentStyle={{
                  border: "1px solid rgba(103, 114, 135, 0.14)",
                  borderRadius: "16px",
                  boxShadow: "0 18px 30px rgba(15, 23, 42, 0.12)",
                }}
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Monthly Revenue ($)",
                ]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Monthly Revenue ($)"
                stroke="#4E5DD8"
                strokeWidth={3}
                fill="url(#revenueFill)"
                activeDot={{ r: 5, strokeWidth: 0, fill: "#4E5DD8" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </NoSsr>
      </Box>
    </DashboardPanel>
  );
}
