import { Box, NoSsr, Skeleton, Stack, Typography } from "@mui/material";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { topicDistribution } from "@/app/data/dashboard";
import DashboardPanel from "../DashboardPanel";
import "./index.css"

const totalShare = topicDistribution.reduce((sum, item) => sum + item.value, 0);

export default function TopicsDonutCard() {
  return (
    <DashboardPanel title="Top Trending Topics">
      <Box sx={{ position: "relative", height: 270 }}>
        <NoSsr fallback={<Skeleton variant="rounded" height="100%" />}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Legend
                verticalAlign="top"
                align="center"
                iconType="rect"
                wrapperStyle={{ fontSize: "12px", paddingBottom: "12px" }}
              />
              <Pie
                data={topicDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={94}
              >
                {topicDistribution.map((topic) => (
                  <Cell key={topic.name} fill={topic.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
            </PieChart>
          </ResponsiveContainer>
        </NoSsr>

        <Stack
          spacing={0.15}
          sx={{
            position: "absolute",
            left: "50%",
            top: "56%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            alignItems: "center",
          }}
        >
        </Stack>
      </Box>
    </DashboardPanel>
  );
}
