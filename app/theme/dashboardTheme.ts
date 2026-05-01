import { createTheme } from "@mui/material/styles";

const dashboardTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4E5DD8",
    },
    secondary: {
      main: "#FF0B74",
    },
    success: {
      main: "#58B368",
    },
    warning: {
      main: "#FFB020",
    },
    background: {
      default: "#F3F6FB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#171C28",
      secondary: "#677287",
    },
    divider: "rgba(103, 114, 135, 0.14)",
  },
  shape: {
    borderRadius: 24,
  },
  typography: {
    fontFamily: "var(--font-app-sans)",
    h3: {
      fontSize: "clamp(2rem, 2vw + 1.2rem, 2.7rem)",
      lineHeight: 1.05,
      fontWeight: 800,
      letterSpacing: "-0.06em",
    },
    h6: {
      fontSize: "1.12rem",
      lineHeight: 1.2,
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    subtitle1: {
      fontSize: "0.98rem",
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.9rem",
      lineHeight: 1.6,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ":root": {
          colorScheme: "light",
        },
        body: {
          margin: 0,
          minHeight: "100vh",
          background:
            "radial-gradient(circle at top right, rgba(78, 93, 216, 0.08), transparent 28%), linear-gradient(180deg, #F3F6FB 0%, #F8F9FD 100%)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "rgba(103, 114, 135, 0.14)",
        },
        head: {
          color: "#677287",
          fontSize: "0.76rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          backgroundColor: "#EDF1F7",
        },
        bar: {
          borderRadius: 999,
        },
      },
    },
  },
});

export default dashboardTheme;
