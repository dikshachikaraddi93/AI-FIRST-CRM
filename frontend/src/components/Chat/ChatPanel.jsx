import { useEffect, useRef, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import SendIcon from "@mui/icons-material/Send";
import HistoryIcon from "@mui/icons-material/History";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";

import api from "../../api/axios";

export default function ChatPanel() {
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text:
        "👋 Welcome to AI First CRM.\n\nI can help you manage HCP interactions, search doctors, generate summaries and provide CRM statistics.",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  async function sendMessage(text) {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
      },
    ]);

    setLoading(true);

    try {
      const res = await api.post("/chat/", {
        message: text,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.data.response,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Unable to communicate with AI.",
        },
      ]);
    }

    setLoading(false);
  }

  const handleSend = async () => {
    await sendMessage(message);
    setMessage("");
  };

  return (
    <Box>

      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        ⚡ Quick Actions
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        mb={3}
      >
        <Chip
          icon={<HistoryIcon />}
          label="Show History"
          clickable
          color="primary"
          onClick={() =>
            sendMessage("Show interaction history")
          }
        />

        <Chip
          icon={<AnalyticsIcon />}
          label="CRM Statistics"
          clickable
          color="secondary"
          onClick={() =>
            sendMessage("Give CRM statistics")
          }
        />

        <Chip
          icon={<LocalHospitalIcon />}
          label="Search Doctor"
          clickable
          color="success"
          onClick={() =>
            sendMessage("Search Dr. Smith")
          }
        />

        <Chip
          icon={<TipsAndUpdatesIcon />}
          label="Suggest Follow-up"
          clickable
          color="warning"
          onClick={() =>
            sendMessage("Suggest follow up")
          }
        />
      </Stack>

      <Paper
        elevation={2}
        sx={{
          height: 450,
          overflowY: "auto",
          p: 2,
          mb: 2,
          borderRadius: 3,
          bgcolor: "#fafafa",
        }}
      >
        {messages.map((msg, index) => (
          <Stack
            key={index}
            direction="row"
            spacing={2}
            justifyContent={
              msg.sender === "user"
                ? "flex-end"
                : "flex-start"
            }
            mb={2}
          >
            {msg.sender === "ai" && (
              <Avatar sx={{ bgcolor: "#1976d2" }}>
                <SmartToyIcon />
              </Avatar>
            )}

            <Paper
              sx={{
                p: 2,
                maxWidth: "75%",
                bgcolor:
                  msg.sender === "user"
                    ? "#1976d2"
                    : "white",
                color:
                  msg.sender === "user"
                    ? "white"
                    : "black",
                whiteSpace: "pre-line",
              }}
            >
              {msg.text}
            </Paper>

            {msg.sender === "user" && (
              <Avatar sx={{ bgcolor: "#43a047" }}>
                <PersonIcon />
              </Avatar>
            )}
          </Stack>
        ))}

        {loading && (
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >
            <CircularProgress size={22} />

            <Typography>
              AI is thinking...
            </Typography>
          </Stack>
        )}

        <div ref={bottomRef}></div>
      </Paper>

      <TextField
        fullWidth
        multiline
        rows={3}
        value={message}
        placeholder="Ask your AI assistant..."
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <Button
        fullWidth
        sx={{ mt: 2 }}
        variant="contained"
        endIcon={<SendIcon />}
        onClick={handleSend}
        disabled={loading}
      >
        Send
      </Button>

    </Box>
  );
}