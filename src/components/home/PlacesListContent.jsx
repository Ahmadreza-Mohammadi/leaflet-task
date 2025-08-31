import { useTheme } from "@mui/material";
import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoIcon from "@mui/icons-material/Info";
import { getTypeColor, getTypeInPersian } from "../../utils/LocationTypes";

// Component displaying a list of places within the selected area
function PlacesListContent({
  filteredPlaces = [],
  selectedPlace = null,
  setSelectedPlace,
  setSelectedCenter,
  isMobile = false,
  setMobileDrawerOpen,
}) {
  // Validate required function props
  if (typeof setSelectedPlace !== "function") {
    throw new Error(
      "PlacesListContent component requires setSelectedPlace prop"
    );
  }
  if (typeof setSelectedCenter !== "function") {
    throw new Error(
      "PlacesListContent component requires setSelectedCenter prop"
    );
  }
  if (typeof setMobileDrawerOpen !== "function") {
    throw new Error(
      "PlacesListContent component requires setMobileDrawerOpen prop"
    );
  }

  const theme = useTheme();

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
          pb: 2,
          borderBottom: "1px solid rgba(0,0,0,0.1)",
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
          مکان های درون محدوده
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Tooltip title="Close list">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedCenter(null);
                if (isMobile) {
                  setMobileDrawerOpen(false);
                }
              }}
              sx={{
                color: "text.secondary",
                "&:hover": { color: "error.main" },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {filteredPlaces.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            py: 4,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "200px",
          }}
        >
          <InfoIcon sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              textAlign: "center",
              fontSize: "1rem",
              fontWeight: 500,
            }}
          >
            مکانی یافت نشد
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            flex: 1,
            overflowY: "auto",
            pr: 1,
          }}
        >
          {filteredPlaces.map((place, idx) => (
            <Card
              key={idx}
              elevation={
                selectedPlace?.locationTitle === place.locationTitle ? 8 : 2
              }
              sx={{
                cursor: "pointer",
                borderRadius: 2,
                transition: "all 0.3s ease",
                border:
                  selectedPlace?.locationTitle === place.locationTitle
                    ? `2px solid ${theme.palette.primary.main}`
                    : "1px solid rgba(0,0,0,0.1)",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  borderColor: theme.palette.primary.main,
                },
                minHeight: isMobile ? 80 : 100,
              }}
              onClick={() => {
                setSelectedPlace(place);
                if (isMobile) {
                  setMobileDrawerOpen(false);
                }
              }}
            >
              <CardContent
                sx={{
                  padding: { xs: 1.5, md: 2.5 },
                  "&:last-child": { pb: { xs: 1.5, md: 2.5 } },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        mb: 1,
                        fontSize: { xs: "0.9rem", md: "1rem" },
                        color:
                          selectedPlace?.locationTitle === place.locationTitle
                            ? theme.palette.primary.main
                            : "text.primary",
                      }}
                    >
                      {place.locationTitle}
                    </Typography>
                    <Chip
                      label={getTypeInPersian(place.type)}
                      size="small"
                      sx={{
                        backgroundColor: getTypeColor(place.type),
                        color: "white",
                        fontWeight: 500,
                        fontSize: "0.75rem",
                      }}
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default PlacesListContent;
