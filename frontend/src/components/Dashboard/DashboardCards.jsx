import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
} from "@mui/material";

export default function DashboardCards({ cards }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2,1fr)",
          lg: "repeat(4,1fr)",
        },
        gap: 3,
        mb: 4,
      }}
    >
      {cards.map((card) => (
        <Card
          key={card.title}
          elevation={8}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            transition: "0.3s",
            position: "relative",
            background:
              "linear-gradient(135deg,#ffffff,#f8fbff)",

            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            },

            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "6px",
              background:
                "linear-gradient(90deg,#1976d2,#42a5f5)",
            },
          }}
        >
          <CardContent
            sx={{
              p: 3,
            }}
          >
            <Box
              sx={{
                fontSize: 42,
                color: "#1976d2",
                mb: 2,
              }}
            >
              {card.icon}
            </Box>

            <Typography
              color="text.secondary"
              fontWeight={500}
            >
              {card.title}
            </Typography>

            <Typography
              variant="h3"
              fontWeight="bold"
              mt={1}
            >
              {card.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}