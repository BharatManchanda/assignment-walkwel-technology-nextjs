import {
  Avatar,
  Box,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { studentEngagementData } from "@/app/data/dashboard";
import DashboardPanel from "../DashboardPanel";

function getInitial(name: string) {
  return name.charAt(0).toUpperCase();
}

export default function StudentEngagementCard() {
  return (
    <DashboardPanel title="Best Student Engagement">
      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" sx={{ minWidth: 420 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ textTransform: "capitalize" }}>Student</TableCell>
              <TableCell sx={{ textTransform: "capitalize" }} align="center">Courses</TableCell>
              <TableCell sx={{ textTransform: "capitalize" }} align="left">Avg Progress</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {studentEngagementData.map((student) => (
              <TableRow
                key={student.name}
                sx={{
                  "&:last-of-type td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell sx={{ py: 1.35, pr: 1 }}>
                  <Stack
                    direction="row"
                    spacing={1.25}
                    sx={{ alignItems: "center" }}
                  >
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        // bgcolor: alpha(student.accent, 0.16),
                        bgcolor: "#43a1f2",
                        // color: student.accent,
                        color: "#fff"
                      }}
                    >
                      {getInitial(student.name)}
                    </Avatar>
                    <Typography sx={{ fontSize: "0.93rem", fontWeight: 500 }}>
                      {student.name}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell align="center" sx={{ py: 1.35 }}>
                  <Typography sx={{ fontSize: "0.92rem" }}>{student.courses}</Typography>
                </TableCell>
                <TableCell sx={{ py: 1.35 }}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center" }}
                  >
                    <Typography sx={{ minWidth: 34, fontSize: "0.92rem" }}>
                      {student.progress}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={student.progress}
                      sx={{
                        width: { xs: 88, sm: 110 },
                        height: 7,
                        "& .MuiLinearProgress-bar": {
                          background:
                            "linear-gradient(90deg, #FFC54D 0%, #FF9F0A 100%)",
                        },
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </DashboardPanel>
  );
}
