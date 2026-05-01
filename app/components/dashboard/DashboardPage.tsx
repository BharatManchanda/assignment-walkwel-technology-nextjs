"use client";

import { Box, Typography } from "@mui/material";
import {
  dashboardFootnote,
  dashboardSummary,
} from "@/app/data/dashboard";
import StatsOverview from "./cards/StatsOverview";
import RevenueGrowthCard from "./charts/RevenueGrowthCard";
import TeachersEarningsCard from "./charts/TeachersEarningsCard";
import TopicsDonutCard from "./charts/TopicsDonutCard";
import DashboardHeader from "./DashboardHeader";
import StudentEngagementCard from "./tables/StudentEngagementCard";

export default function DashboardPage() {
  return (
    <Box
      component="main"
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        "&::before": {
          content: '""',
          position: "absolute",
          right: -120,
          top: -120,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(78, 93, 216, 0.15) 0%, rgba(78, 93, 216, 0) 72%)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          left: -140,
          bottom: -180,
          width: 360,
          height: 360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 11, 116, 0.12) 0%, rgba(255, 11, 116, 0) 72%)",
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 1, maxWidth: 1240, mx: "auto" }}>
        <Box sx={{ display: "grid", gap: 3 }}>
          <DashboardHeader
            title={dashboardSummary.title}
            subtitle={dashboardSummary.subtitle}
            badgeLabel={dashboardSummary.badgeLabel}
          />

          <StatsOverview />

          <Box
            sx={{
              display: "grid",
              gap: 3,
              gridTemplateColumns: {
                xs: "1fr",
                lg: "minmax(0, 1.05fr) minmax(0, 1.95fr)",
              },
            }}
          >
            <RevenueGrowthCard />
            <TopicsDonutCard />
          </Box>

          <Box
            sx={{
              display: "grid",
              gap: 3,
              gridTemplateColumns: {
                xs: "1fr",
                lg: "minmax(0, 1fr) minmax(0, 1.15fr)",
              },
            }}
          >
            <TeachersEarningsCard />
            <StudentEngagementCard />
          </Box>

          <Typography
            component="p"
            color="text.secondary"
            sx={{
              pt: 0.5,
              textAlign: "center",
              fontSize: "0.78rem",
            }}
          >
            {dashboardFootnote}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
