import L from "leaflet";

// Marker icons using local files
export const createMarkerIcon = (options = {}) => {
  const defaultOptions = {
    iconUrl: "/images/marker-icon.png",
    shadowUrl: "/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  };

  // Use local files
  const finalOptions = {
    ...defaultOptions,
    ...options,
  };

  return new L.Icon(finalOptions);
};

// Function to create a Material UI marker with custom icon and color
const createMaterialUIIcon = (icon, color, size = 40) => {
  const html = `
    <div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: ${size * 0.5}px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      border: 3px solid white;
      position: relative;
      cursor: pointer;
      transition: all 0.3s ease;
    ">
      ${icon}
      <div style="
        position: absolute;
        bottom: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: 8px solid ${color};
      "></div>
    </div>
  `;

  return L.divIcon({
    html: html,
    className: "material-ui-marker",
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 8],
    popupAnchor: [0, -(size + 8)],
  });
};

// Material UI icons for different place types
const getLocationIcon = (type) => {
  const icons = {
    hotel: "🏨",
    shopping: "🛍️",
    food: "🍽️",
    park: "🌳",
    healthcare: "🏥",
    entertainment: "🎬",
    education: "🎓",
    transport: "✈️",
    fitness: "🏋️",
    diplomatic: "🏛️",
    culture: "📚",
    sports: "⚽",
    government: "🏛️",
    service: "🔧",
    default: "📍",
  };
  return icons[type] || icons.default;
};

// Material UI colors for different place types
const getLocationColor = (type) => {
  const colors = {
    hotel: "#1976d2", // Blue
    shopping: "#2e7d32", // Green
    food: "#ed6c02", // Orange
    park: "#388e3c", // Dark green
    healthcare: "#d32f2f", // Red
    entertainment: "#7b1fa2", // Purple
    education: "#1565c0", // Dark blue
    transport: "#f57c00", // Dark orange
    fitness: "#c2185b", // Pink
    diplomatic: "#424242", // Dark gray
    culture: "#6a1b9a", // Dark purple
    sports: "#ff6f00", // Light orange
    government: "#37474f", // Gray
    service: "#5d4037", // Brown
    default: "#757575", // Light gray
  };
  return colors[type] || colors.default;
};

export const getMarkerIconByType = (type) => {
  const icon = getLocationIcon(type);
  const color = getLocationColor(type);
  return createMaterialUIIcon(icon, color, 40);
};

// Default icon
export const defaultIcon = createMarkerIcon();

// SVG icon for user's current location
export const createSvgLocationIcon = (color = "#4caf50", size = 36) => {
  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="${color}" stroke="white" stroke-width="2"/>
      <circle cx="12" cy="12" r="6" fill="white"/>
      <circle cx="12" cy="12" r="2" fill="${color}"/>
      <circle cx="12" cy="12" r="9" fill="none" stroke="${color}" stroke-width="1" opacity="0.3"/>
      <circle cx="12" cy="12" r="12" fill="none" stroke="${color}" stroke-width="1" opacity="0.1"/>
    </svg>
  `;

  const dataUrl = "data:image/svg+xml;base64," + btoa(svg);

  return new L.Icon({
    iconUrl: dataUrl,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
    className: "mui-location-icon svg-icon",
  });
};

// Function to create marker with custom size
export const createCustomMarker = (type, size = 40) => {
  const icon = getLocationIcon(type);
  const color = getLocationColor(type);
  return createMaterialUIIcon(icon, color, size);
};

// Function to get marker info
export const getMarkerInfo = (type) => {
  return {
    icon: getLocationIcon(type),
    color: getLocationColor(type),
    persianName: getTypeInPersian(type),
  };
};

// Import the Persian type names
import { getTypeInPersian } from "./LocationTypes.js";

export default createMarkerIcon;
