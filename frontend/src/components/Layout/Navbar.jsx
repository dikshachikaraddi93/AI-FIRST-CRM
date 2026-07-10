import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";

export default function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <AppBar
      position="static"
      elevation={8}
      sx={{
        borderRadius: 4,
        mb: 4,
        background:
          "linear-gradient(90deg,#1565C0,#42A5F5)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: 80,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "white",
              color: "#1565C0",
              width: 56,
              height: 56,
            }}
          >
            <SmartToyIcon fontSize="large" />
          </Avatar>

          <Box>
            <Typography
              variant="h4"
              fontWeight="bold"
            >
              AI First CRM
            </Typography>

            <Typography
              variant="body2"
              sx={{
                opacity: 0.9,
              }}
            >
              Healthcare Professional Interaction Management
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Chip
            icon={<CalendarTodayIcon />}
            label={today}
            sx={{
              bgcolor: "white",
              color: "#1565C0",
              fontWeight: "bold",
            }}
          />

          <Avatar
            sx={{
              bgcolor: "#2E7D32",
              width: 50,
              height: 50,
            }}
          >
            <PersonIcon />
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}