import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

import DownloadIcon from "@mui/icons-material/Download";

export default function SearchToolbar({
  search,
  setSearch,
  filter,
  setFilter,
  exportCSV,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        mb: 3,
        flexWrap: "wrap",
      }}
    >
      {/* Left Side */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          flex: 1,
        }}
      >
        <TextField
          label="Search Doctor"
          variant="outlined"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{
            minWidth: 280,
          }}
        />

        <FormControl
          sx={{
            minWidth: 220,
          }}
        >
          <InputLabel>
            Interaction Type
          </InputLabel>

          <Select
            value={filter}
            label="Interaction Type"
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <MenuItem value="All">
              All
            </MenuItem>

            <MenuItem value="Meeting">
              Meeting
            </MenuItem>

            <MenuItem value="Call">
              Call
            </MenuItem>

            <MenuItem value="Email">
              Email
            </MenuItem>

            <MenuItem value="Visit">
              Visit
            </MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Right Side */}
      <Button
        variant="contained"
        color="success"
        startIcon={<DownloadIcon />}
        onClick={exportCSV}
        sx={{
          height: 56,
          px: 4,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          boxShadow: 3,
        }}
      >
        Export CSV
      </Button>
    </Box>
  );
}