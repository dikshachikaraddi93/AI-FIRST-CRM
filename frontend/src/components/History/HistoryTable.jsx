import {
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  TablePagination,
  Stack,
  Typography,
  Box,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

import { useState } from "react";

export default function HistoryTable({
  interactions,
  editingId,
  setEditingId,
  editData,
  setEditData,
  saveEdit,
  startEdit,
  deleteInteraction,
}) {
  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] =
    useState(5);

  const getChip = (value) => {
    if (!value)
      return (
        <Chip
          label="N/A"
          size="small"
        />
      );

    const sentiment = value.toLowerCase();

    if (sentiment === "positive")
      return (
        <Chip
          label="Positive"
          color="success"
          size="small"
          sx={{ fontWeight: "bold" }}
        />
      );

    if (sentiment === "negative")
      return (
        <Chip
          label="Negative"
          color="error"
          size="small"
          sx={{ fontWeight: "bold" }}
        />
      );

    return (
      <Chip
        label="Neutral"
        color="warning"
        size="small"
        sx={{ fontWeight: "bold" }}
      />
    );
  };

  return (
    <Paper
      elevation={5}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          p: 2,
          background:
            "linear-gradient(90deg,#1565C0,#42A5F5)",
        }}
      >
        <Typography
          variant="h6"
          color="white"
          fontWeight="bold"
        >
          Interaction History
        </Typography>
      </Box>

      <TableContainer>
        <Table
          stickyHeader
          sx={{
            "& tbody tr:hover": {
              backgroundColor: "#f5f9ff",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Doctor
              </TableCell>

              <TableCell
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Type
              </TableCell>

              <TableCell
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Summary
              </TableCell>

              <TableCell
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Sentiment
              </TableCell>

              <TableCell
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Follow Up
              </TableCell>

              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  bgcolor: "#1976d2",
                  color: "white",
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {interactions
              .slice(
                page * rowsPerPage,
                page * rowsPerPage +
                  rowsPerPage
              )
              .map((item) => (
                <TableRow
                  key={item.id}
                  hover
                >
                  <TableCell>
                    {editingId === item.id ? (
                      <TextField
                        size="small"
                        fullWidth
                        value={editData.hcp_name}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            hcp_name:
                              e.target.value,
                          })
                        }
                      />
                    ) : (
                      item.hcp_name
                    )}
                  </TableCell>

                  <TableCell>
                    {editingId === item.id ? (
                      <TextField
                        size="small"
                        fullWidth
                        value={
                          editData.interaction_type
                        }
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            interaction_type:
                              e.target.value,
                          })
                        }
                      />
                    ) : (
                      item.interaction_type
                    )}
                  </TableCell>

                  <TableCell sx={{ minWidth: 260 }}>
                    {editingId === item.id ? (
                      <TextField
                        multiline
                        rows={3}
                        fullWidth
                        value={editData.summary}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            summary:
                              e.target.value,
                          })
                        }
                      />
                    ) : (
                      item.summary
                    )}
                  </TableCell>
                                    <TableCell>
                    {editingId === item.id ? (
                      <TextField
                        size="small"
                        fullWidth
                        value={editData.sentiment}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            sentiment: e.target.value,
                          })
                        }
                      />
                    ) : (
                      getChip(item.sentiment)
                    )}
                  </TableCell>

                  <TableCell sx={{ minWidth: 250 }}>
                    {editingId === item.id ? (
                      <TextField
                        multiline
                        rows={3}
                        fullWidth
                        value={editData.follow_up}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            follow_up: e.target.value,
                          })
                        }
                      />
                    ) : (
                      item.follow_up
                    )}
                  </TableCell>

                  <TableCell align="center">
                    {editingId === item.id ? (
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                      >
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={<SaveIcon />}
                          onClick={saveEdit}
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                          }}
                        >
                          Save
                        </Button>

                        <Button
                          variant="outlined"
                          color="inherit"
                          startIcon={<CancelIcon />}
                          onClick={() =>
                            setEditingId(null)
                          }
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                          }}
                        >
                          Cancel
                        </Button>
                      </Stack>
                    ) : (
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                      >
                        <Button
                          variant="contained"
                          color="primary"
                          startIcon={<EditIcon />}
                          onClick={() =>
                            startEdit(item)
                          }
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                          }}
                        >
                          Edit
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          startIcon={<DeleteIcon />}
                          onClick={() =>
                            deleteInteraction(item.id)
                          }
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                          }}
                        >
                          Delete
                        </Button>
                      </Stack>
                    )}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={interactions.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 20]}
        onPageChange={(event, newPage) =>
          setPage(newPage)
        }
        onRowsPerPageChange={(event) => {
          setRowsPerPage(
            parseInt(event.target.value, 10)
          );
          setPage(0);
        }}
      />
    </Paper>
  );
}