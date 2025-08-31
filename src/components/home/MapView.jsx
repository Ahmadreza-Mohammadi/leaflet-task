import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  useTheme,
  useMediaQuery,
  Drawer,
} from "@mui/material";
import { useState } from "react";
import LocationPicker from "./LocationPicker";
import UserLocation from "./UserLocation";
import PlacesListContent from "./PlacesListContent";
import { getMarkerIconByType, getMarkerInfo } from "../../utils/markerIcons";
import { getTypeColor, getTypeInPersian } from "../../utils/LocationTypes";
import SelectedPlace from "./SelectedPlace";

// Main map view component handling map display, markers, and place details
export default function MapView({
  selectedCenter,
  setSelectedCenter,
  mobileDrawerOpen,
  setMobileDrawerOpen,
  filteredPlaces,
}) {
  // Validate required function props
  if (typeof setSelectedCenter !== "function") {
    throw new Error("MapView component requires setSelectedCenter prop");
  }
  if (typeof setMobileDrawerOpen !== "function") {
    throw new Error("MapView component requires setMobileDrawerOpen prop");
  }

  const [selectedPlace, setSelectedPlace] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Card
      elevation={8}
      sx={{
        width: { xs: "100%", sm: "95%", md: "90%" },
        height: { xs: "100vh", sm: "90vh" },
        margin: { xs: 0, sm: "20px auto" },
        position: "relative",
        borderRadius: { xs: 0, sm: 3 },
        overflow: "hidden",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      }}
    >
      <CardContent sx={{ height: "100%", padding: 0 }}>
        {/* Desktop places list card */}
        {selectedCenter && !isMobile && (
          <Card
            elevation={12}
            sx={{
              position: "absolute",
              top: { sm: 10, md: 20 },
              left: { sm: 50, md: 70 },
              width: { sm: 320, md: 350 },
              maxHeight: "70vh",
              overflowY: "auto",
              zIndex: 1000,
              borderRadius: 3,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <CardContent sx={{ padding: { sm: 2, md: 3 } }}>
              <PlacesListContent
                filteredPlaces={filteredPlaces}
                selectedPlace={selectedPlace}
                setSelectedPlace={setSelectedPlace}
                setSelectedCenter={setSelectedCenter}
                isMobile={isMobile}
                setMobileDrawerOpen={setMobileDrawerOpen}
              />
            </CardContent>
          </Card>
        )}

        {/* Mobile drawer */}
        {isMobile && (
          <Drawer
            anchor="right"
            open={mobileDrawerOpen}
            onClose={() => setMobileDrawerOpen(false)}
            sx={{
              "& .MuiDrawer-paper": {
                width: { xs: "100%", sm: 350 },
                maxWidth: "100vw",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
              },
            }}
          >
            <Box sx={{ p: 2, height: "100%" }}>
              <PlacesListContent
                filteredPlaces={filteredPlaces}
                selectedPlace={selectedPlace}
                setSelectedPlace={setSelectedPlace}
                setSelectedCenter={setSelectedCenter}
                isMobile={isMobile}
                setMobileDrawerOpen={setMobileDrawerOpen}
              />
            </Box>
          </Drawer>
        )}

        {/* Selected place details card */}
        {selectedPlace && (
          <SelectedPlace
            selectedPlace={selectedPlace}
            setSelectedPlace={setSelectedPlace}
          />
        )}

        <MapContainer
          center={[35.6892, 51.389]}
          zoom={13}
          style={{
            height: "calc(100% - 24px)",
            width: "100%",
            zIndex: 1,
          }}
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <UserLocation />

          {/* Location selection and circle */}
          <LocationPicker onSelect={setSelectedCenter} />

          {/* Display markers for filtered places */}
          {filteredPlaces.map((place, idx) => (
            <Marker
              key={idx}
              position={[place.lat, place.lng]}
              icon={getMarkerIconByType(place.type)}
            >
              <Popup>
                <Box
                  sx={{
                    minWidth: { xs: 200, sm: 250 },
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    textAlign: "center",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        backgroundColor: getTypeColor(place.type),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "12px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    >
                      {getMarkerInfo(place.type).icon}
                    </Box>
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      sx={{
                        fontSize: { xs: "0.9rem", sm: "1rem" },
                        color: getTypeColor(place.type),
                      }}
                    >
                      {place.locationTitle}
                    </Typography>
                  </Box>

                  <Chip
                    label={getTypeInPersian(place.type)}
                    size="small"
                    sx={{
                      backgroundColor: getTypeColor(place.type),
                      color: "white",
                      fontWeight: 600,
                      fontSize: "0.7rem",
                      alignSelf: "center",
                    }}
                  />

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      fontSize: "0.75rem",
                      lineHeight: 1.4,
                      mt: 1,
                    }}
                  >
                    📍 {place.address}
                  </Typography>
                </Box>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </CardContent>
    </Card>
  );
}
