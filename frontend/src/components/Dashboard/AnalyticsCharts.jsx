import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

const COLORS = [
  "#4CAF50",
  "#FF9800",
  "#F44336",
];

export default function AnalyticsCharts({
  interactions,
}) {
  const sentimentData = [
    {
      name: "Positive",
      value: interactions.filter(
        (i) =>
          i.sentiment?.toLowerCase() === "positive"
      ).length,
    },
    {
      name: "Neutral",
      value: interactions.filter(
        (i) =>
          i.sentiment?.toLowerCase() === "neutral"
      ).length,
    },
    {
      name: "Negative",
      value: interactions.filter(
        (i) =>
          i.sentiment?.toLowerCase() === "negative"
      ).length,
    },
  ];

  const typeMap = {};

  interactions.forEach((i) => {
    typeMap[i.interaction_type] =
      (typeMap[i.interaction_type] || 0) + 1;
  });

  const interactionData = Object.entries(typeMap).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr",
        },
        gap: 3,
        mt: 3,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
          height: 420,
        }}
      >
        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          Sentiment Analysis
        </Typography>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >
          <PieChart>
            <Pie
              data={sentimentData}
              dataKey="value"
              outerRadius={120}
              label
            >
              {sentimentData.map(
                (_, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Paper>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
          height: 420,
        }}
      >
        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          Interaction Types
        </Typography>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >
          <BarChart data={interactionData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="value"
              fill="#1976d2"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </Box>
  );
}