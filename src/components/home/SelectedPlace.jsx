import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { getTypeInPersian, getTypeColor } from "../../utils/LocationTypes";
import { useTheme } from "@mui/material";

function SelectedPlace({ selectedPlace, setSelectedPlace }) {
  // Validate required function prop
  if (typeof setSelectedPlace !== "function") {
    throw new Error("SelectedPlace component requires setSelectedPlace prop");
  }

  const theme = useTheme();

  return (
    <Card
      elevation={12}
      sx={{
        position: "absolute",
        top: { xs: 10, sm: 10, md: 20 },
        right: { xs: 10, sm: 10, md: 20 },
        width: {
          xs: "calc(100% - 20px)",
          sm: 320,
          md: 350,
        },
        zIndex: 1000,
        borderRadius: 3,
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        maxHeight: { xs: "60vh", sm: "70vh" },
        overflowY: "auto",
      }}
    >
      <CardContent sx={{ padding: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: theme.palette.primary.main,
              fontSize: { xs: "1rem", md: "1.25rem" },
            }}
          >
            جزئیات مکان
          </Typography>
          <Tooltip title="Close">
            <IconButton
              size="small"
              onClick={() => setSelectedPlace(null)}
              sx={{
                color: "text.secondary",
                "&:hover": { color: "error.main" },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: "1.1rem", md: "1.5rem" },
              color: "text.primary",
            }}
          >
            {selectedPlace.locationTitle}
          </Typography>
          <Chip
            label={getTypeInPersian(selectedPlace.type)}
            size="medium"
            sx={{
              backgroundColor: getTypeColor(selectedPlace.type),
              color: "white",
              fontWeight: 600,
              mb: 2,
            }}
          />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              lineHeight: 1.6,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            {selectedPlace.description}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              color: theme.palette.primary.main,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            📍 {selectedPlace.address}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default SelectedPlace;
