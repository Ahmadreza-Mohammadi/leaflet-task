import React, { useState, useMemo } from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import MapView from "../components/home/MapView";
import Header from "../components/home/Header";
import L from "leaflet";
import { mockPlaces } from "../data/MockPlaces";
import { radius } from "../components/constants/Const";

function Home() {
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

// Filter places based on the selected center
  const filteredPlaces = useMemo(() => {
    if (!selectedCenter) return [];
    return mockPlaces.filter((place) => {
      const d = L.latLng(selectedCenter).distanceTo(
        L.latLng(place.lat, place.lng)
      );
      return d <= radius;
    });
  }, [selectedCenter]);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Header
        filteredPlacesCount={filteredPlaces.length}
        isMobile={isMobile}
        selectedCenter={selectedCenter}
        onToggleMobileDrawer={() => setMobileDrawerOpen(true)}
      />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <MapView
          selectedCenter={selectedCenter}
          setSelectedCenter={setSelectedCenter}
          mobileDrawerOpen={mobileDrawerOpen}
          setMobileDrawerOpen={setMobileDrawerOpen}
          filteredPlaces={filteredPlaces}
        />
      </div>
    </div>
  );
}

export default Home;
