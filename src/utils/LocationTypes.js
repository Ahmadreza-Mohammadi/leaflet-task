// Define place types with both color and Persian label
const placeTypes = {
  hotel: { color: "#1976d2", label: "هتل" },
  shopping: { color: "#2e7d32", label: "مرکز خرید" },
  food: { color: "#ed6c02", label: "رستوران" },
  park: { color: "#388e3c", label: "پارک" },
  healthcare: { color: "#d32f2f", label: "بیمارستان" },
  entertainment: { color: "#7b1fa2", label: "سرگرمی" },
  education: { color: "#1565c0", label: "آموزشی" },
  transport: { color: "#f57c00", label: "حمل و نقل" },
  fitness: { color: "#c2185b", label: "ورزشی" },
  diplomatic: { color: "#0288d1", label: "دیپلماتیک" },
  culture: { color: "#6d4c41", label: "فرهنگی" },
  sports: { color: "#8e24aa", label: "ورزشی" },
  government: { color: "#455a64", label: "دولتی" },
  service: { color: "#00796b", label: "خدماتی" },
  default: { color: "#757575", label: "سایر" },
};

// Get color based on place type
export const getTypeColor = (type) =>
  (placeTypes[type] || placeTypes.default).color;

// Get Persian label based on place type
export const getTypeInPersian = (type) =>
  (placeTypes[type] || placeTypes.default).label;
