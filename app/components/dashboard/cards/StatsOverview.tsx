import { Box, Paper, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { dashboardStats } from "@/app/data/dashboard";

export default function StatsOverview() {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
      }}
    >
      {dashboardStats.map((item) => (
        <Paper
          key={item.label}
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            px: 3,
            py: 2.75,
            border: "1px solid rgba(103, 114, 135, 0.1)",
            borderLeft: `6px solid ${item.accent}`,
          }}
        >
          <Typography
            color="text.secondary"
            sx={{
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#6B7280"
            }}
          >
            {item.label}
          </Typography>
          <Typography
            sx={{
              mt: 1.25,
              fontSize: { xs: "1.8rem", md: "2.15rem" },
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: "-0.06em",
            }}
          >
            {item.value}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
