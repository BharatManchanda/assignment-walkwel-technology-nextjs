import { Box, Chip, Stack, Typography } from "@mui/material";

type DashboardHeaderProps = {
  title: string;
  subtitle: string;
  badgeLabel: string;
};

export default function DashboardHeader({
  title,
  subtitle,
  badgeLabel,
}: DashboardHeaderProps) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2.5}
      sx={{
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
      }}
    >
      <Box>
        <Typography variant="h4" fontWeight="bold">{title}</Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 0.75 }}>
          {subtitle}
        </Typography>
      </Box>

      <Chip
        label={badgeLabel}
        variant="outlined"
        sx={{
          px: 0.5,
          borderColor: "rgba(78, 93, 216, 0.2)",
          backgroundColor: "rgba(255, 255, 255, 0.78)",
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.05)",
        }}
      />
    </Stack>
  );
}
