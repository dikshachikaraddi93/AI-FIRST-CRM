import { useState } from "react";
import api from "../../api/axios";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import SaveIcon from "@mui/icons-material/Save";

export default function InteractionForm({ onSave }) {
  const [loading, setLoading] = useState(false);

  const [openSnack, setOpenSnack] = useState(false);

  const [form, setForm] = useState({
    hcp_name: "",
    interaction_type: "",
    summary: "",
    sentiment: "",
    follow_up: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setForm({
      hcp_name: "",
      interaction_type: "",
      summary: "",
      sentiment: "",
      follow_up: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.hcp_name ||
      !form.interaction_type ||
      !form.summary
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/interactions/", form);

      setOpenSnack(true);

      if (onSave) {
        onSave();
      }

      clearForm();
    } catch (err) {
      console.error(err);
      alert("Failed to save interaction.");
    }

    setLoading(false);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>

      <Typography
        variant="h5"
        fontWeight="bold"
        mb={3}
      >
        Log HCP Interaction
      </Typography>

      <TextField
        fullWidth
        required
        label="Doctor / HCP Name"
        name="hcp_name"
        value={form.hcp_name}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        select
        fullWidth
        required
        label="Interaction Type"
        name="interaction_type"
        value={form.interaction_type}
        onChange={handleChange}
        margin="normal"
      >
        <MenuItem value="Meeting">
          Meeting
        </MenuItem>

        <MenuItem value="Call">
          Call
        </MenuItem>

        <MenuItem value="Email">
          Email
        </MenuItem>

        <MenuItem value="Conference">
          Conference
        </MenuItem>

        <MenuItem value="Visit">
          Visit
        </MenuItem>
      </TextField>

      <TextField
        fullWidth
        required
        multiline
        rows={4}
        label="Interaction Summary"
        name="summary"
        value={form.summary}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        select
        fullWidth
        label="Sentiment"
        name="sentiment"
        value={form.sentiment}
        onChange={handleChange}
        margin="normal"
      >
        <MenuItem value="Positive">
          Positive
        </MenuItem>

        <MenuItem value="Neutral">
          Neutral
        </MenuItem>

        <MenuItem value="Negative">
          Negative
        </MenuItem>
      </TextField>

      <TextField
        fullWidth
        multiline
        rows={3}
        label="Follow-up Plan"
        name="follow_up"
        value={form.follow_up}
        onChange={handleChange}
        margin="normal"
      />

      <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        startIcon={
          loading ? (
            <CircularProgress
              size={20}
              color="inherit"
            />
          ) : (
            <SaveIcon />
          )
        }
        disabled={loading}
        sx={{
          mt: 3,
          py: 1.5,
          borderRadius: 2,
        }}
      >
        {loading
          ? "Saving..."
          : "Save Interaction"}
      </Button>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
      >
        <Alert
          severity="success"
          variant="filled"
        >
          Interaction saved successfully!
        </Alert>
      </Snackbar>

    </Box>
  );
}