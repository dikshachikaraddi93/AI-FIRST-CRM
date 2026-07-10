import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import ForumIcon from "@mui/icons-material/Forum";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import EventIcon from "@mui/icons-material/Event";

import Navbar from "../components/Layout/Navbar";
import DashboardCards from "../components/Dashboard/DashboardCards";
import AnalyticsCharts from "../components/Dashboard/AnalyticsCharts";

import InteractionForm from "../components/Form/InteractionForm";
import ChatPanel from "../components/Chat/ChatPanel";
import InteractionHistory from "../components/History/InteractionHistory";

export default function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const [interactions, setInteractions] = useState([]);

  const [stats, setStats] = useState({
    doctors: 0,
    interactions: 0,
    positive: 0,
    meetings: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, [refresh]);

  async function loadDashboard() {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/interactions/"
      );

      const data = res.data;

      setInteractions(data);

      const doctors = new Set(
        data.map((i) => i.hcp_name)
      ).size;

      const positive = data.filter(
        (i) =>
          i.sentiment?.toLowerCase() ===
          "positive"
      ).length;

      const meetings = data.filter(
        (i) =>
          i.interaction_type?.toLowerCase() ===
          "meeting"
      ).length;

      setStats({
        doctors,
        interactions: data.length,
        positive,
        meetings,
      });
    } catch (err) {
      console.error(err);
    }
  }

  const cards = [
    {
      title: "Doctors",
      value: stats.doctors,
      icon: (
        <PeopleAltIcon
          fontSize="large"
          color="primary"
        />
      ),
    },
    {
      title: "Interactions",
      value: stats.interactions,
      icon: (
        <ForumIcon
          fontSize="large"
          color="success"
        />
      ),
    },
    {
      title: "Positive",
      value: stats.positive,
      icon: (
        <ThumbUpIcon
          fontSize="large"
          color="warning"
        />
      ),
    },
    {
      title: "Meetings",
      value: stats.meetings,
      icon: (
        <EventIcon
          fontSize="large"
          color="secondary"
        />
      ),
    },
  ];

  return (
    <Box
      sx={{
        background:
          "linear-gradient(135deg,#EEF4FF,#F8FBFF)",
        minHeight: "100vh",
        p: 3,
      }}
    >
      <Navbar />

      <DashboardCards cards={cards} />

      <AnalyticsCharts
        interactions={interactions}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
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
          }}
        >
          <InteractionForm
            onSave={() =>
              setRefresh(!refresh)
            }
          />
        </Paper>

        <Paper
          elevation={4}
          sx={{
            p: 3,
            borderRadius: 3,
          }}
        >
          <ChatPanel />
        </Paper>
      </Box>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          mt: 3,
          borderRadius: 3,
        }}
      >
        <InteractionHistory
          refresh={refresh}
        />
      </Paper>

      <Box
        sx={{
          mt: 4,
          py: 2,
          textAlign: "center",
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
        >
          © 2026 AI First CRM | Built using
          React • FastAPI • LangGraph •
          Groq
        </Typography>
      </Box>
    </Box>
  );
}