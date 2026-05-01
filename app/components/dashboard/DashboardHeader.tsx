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
          color: "#44a1f2",
          borderColor: "#44a1f2",
          // backgroundColor: "#44a1f2",
          boxShadow: "#44a1f2",
        }}
      />
    </Stack>
  );
}
