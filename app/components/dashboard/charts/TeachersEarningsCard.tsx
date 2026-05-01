import { Box, NoSsr, Skeleton } from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { teacherEarningsData } from "@/app/data/dashboard";
import { formatCompactNumber, formatCurrency } from "@/app/lib/formatters";
import DashboardPanel from "../DashboardPanel";

export default function TeachersEarningsCard() {
  return (
    <DashboardPanel title="Top Teachers by Earnings">
      <Box sx={{ height: 270 }}>
        <NoSsr fallback={<Skeleton variant="rounded" height="100%" />}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={teacherEarningsData}
              layout="vertical"
              margin={{ top: 4, right: 10, left: 6, bottom: 0 }}
            >
              <CartesianGrid stroke="#E8EDF6" horizontal={false} />
              <Legend
                verticalAlign="top"
                align="center"
                iconType="rect"
                wrapperStyle={{ fontSize: "12px", paddingBottom: "12px" }}
              />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6A758B" }}
                tickFormatter={(value) => formatCompactNumber(Number(value))}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={110}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6A758B" }}
              />
              <Tooltip
                contentStyle={{
                  border: "1px solid rgba(103, 114, 135, 0.14)",
                  borderRadius: "16px",
                  boxShadow: "0 18px 30px rgba(15, 23, 42, 0.12)",
                }}
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Teacher Total Earnings ($)",
                ]}
              />
              <Bar
                dataKey="earnings"
                name="Teacher Total Earnings ($)"
                barSize={34}
                radius={[0, 10, 10, 0]}
                fill="#4E5DD8"
              />
            </BarChart>
          </ResponsiveContainer>
        </NoSsr>
      </Box>
    </DashboardPanel>
  );
}
