import { useMapEvents, Marker, Circle, Popup } from "react-leaflet";
import { useState } from "react";
import { Box, Typography, Chip, useTheme, useMediaQuery } from "@mui/material";
import { defaultIcon } from "../../utils/markerIcons";
import { radius } from "../constants/Const";
import { digitsEnToFa } from "../../utils/helper";

// Component for selecting a location on the map and displaying coordinates with radius
export default function LocationPicker({ onSelect }) {
  // Validate required function prop
  if (typeof onSelect !== "function") {
    throw new Error("LocationPicker component requires onSelect prop");
  }

  const [position, setPosition] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Capture map click events to set the position
  useMapEvents({
    click(e) {
      const pos = [e.latlng.lat, e.latlng.lng];
      setPosition(pos);
      onSelect(pos);
    },
  });

  return position ? (
    <>
      <Marker position={position} icon={defaultIcon}>
        <Popup>
          <Box
            sx={{
              minWidth: { xs: 180, sm: 200, md: 220 },
              textAlign: "center",
              p: { xs: 1, sm: 1.5 },
            }}
          >
            <Typography
              variant="h6"
              fontWeight={600}
              gutterBottom
              color="primary"
              sx={{
                fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" },
                mb: { xs: 1, sm: 1.5 },
              }}
            >
              نقطه انتخاب شده
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: { xs: 0.5, sm: 1 },
                mt: { xs: 1, sm: 2 },
                mb: { xs: 1, sm: 1.5 },
              }}
            >
              <Chip
                label={`عرض جغرافیایی: ${digitsEnToFa(position[0].toFixed(6))}`}
                size="small"
                variant="outlined"
                color="primary"
                sx={{
                  fontSize: { xs: "0.7rem", sm: "0.75rem" },
                  height: { xs: 24, sm: 28 },
                }}
              />
              <Chip
                label={`طول جغرافیایی: ${digitsEnToFa(position[1].toFixed(6))}`}
                size="small"
                variant="outlined"
                color="primary"
                sx={{
                  fontSize: { xs: "0.7rem", sm: "0.75rem" },
                  height: { xs: 24, sm: 28 },
                }}
              />
            </Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                mt: { xs: 1, sm: 2 },
                display: "block",
                fontSize: { xs: "0.7rem", sm: "0.75rem" },
              }}
            >
              شعاع جستجو: {digitsEnToFa(radius / 1000)} کیلومتر
            </Typography>
          </Box>
        </Popup>
      </Marker>
      <Circle
        center={position}
        radius={radius}
        pathOptions={{
          color: "#1976d2",
          fillColor: "#1976d2",
          fillOpacity: 0.2,
          weight: isMobile ? 2 : 3,
        }}
      />
    </>
  ) : null;
}
