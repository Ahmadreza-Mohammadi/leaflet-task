import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ListIcon from "@mui/icons-material/List";
import { digitsEnToFa } from "../../utils/helper";

// Header component displaying map title, filtered places count, and mobile drawer toggle
function Header({
  filteredPlacesCount = 0,
  isMobile = false,
  selectedCenter = null,
  onToggleMobileDrawer = () => {},
}) {
  return (
    <Box
      sx={{
        padding: { xs: "8px 12px", sm: "12px 16px", md: "16px 24px" },
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        minHeight: { xs: 56, sm: 64 },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <LocationOnIcon sx={{ fontSize: { xs: 18, sm: 20, md: 24 } }} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" },
          }}
        >
          نمایش نقشه
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography
          variant="caption"
          sx={{
            opacity: 0.8,
            display: { xs: "none", sm: "block" },
          }}
        >
          {digitsEnToFa(filteredPlacesCount)} مکان یافت شد
        </Typography>
        {isMobile && selectedCenter && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              variant="caption"
              sx={{
                opacity: 0.9,
                fontSize: "0.75rem",
              }}
            >
              نمایش لیست
            </Typography>
            <Tooltip title="نمایش لیست">
              <IconButton
                size="small"
                onClick={onToggleMobileDrawer}
                sx={{
                  color: "white",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                }}
              >
                <ListIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default Header;
