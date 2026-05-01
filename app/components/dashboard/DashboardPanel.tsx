import { Box, Paper, Typography } from "@mui/material";

type DashboardPanelProps = {
  title: string;
  children: React.ReactNode;
  minHeight?: number;
};

export default function DashboardPanel({
  title,
  children,
  minHeight = 340,
}: DashboardPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        minHeight,
        p: { xs: 2.5, md: 3 },
        border: "1px solid rgba(103, 114, 135, 0.12)",
        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
      }}
    >
      <Typography >{title}</Typography>
      <Box sx={{ flex: 1, minHeight: 0 }}>{children}</Box>
    </Paper>
  );
}
