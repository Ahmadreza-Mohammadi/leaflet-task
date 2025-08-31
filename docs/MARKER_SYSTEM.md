# Map Marker System Documentation

## Overview

The map marker system has been completely redesigned to provide visually distinct, Material UI-style markers for each location type. Each marker is easily recognizable, responsive, and maintains consistency with the overall UI theme.

## Features

### 🎯 **Visual Distinction**

- **Unique Icons**: Each location type has a distinct emoji icon
- **Color Coding**: Material UI color palette for different categories
- **Consistent Design**: Circular markers with drop shadows and borders

### 📱 **Responsive Design**

- **Mobile Optimized**: Markers scale appropriately on different screen sizes
- **Touch Friendly**: Proper sizing for mobile interaction
- **Performance**: Optimized rendering for smooth performance

### 🌍 **RTL Support**

- **Persian Labels**: All tooltips and popups support RTL text
- **Proper Alignment**: Text alignment matches Persian reading direction
- **Font Support**: Uses Vazirmatn font family for Persian text

## Location Types & Markers

| Type            | Icon | Color                  | Persian Name | Description                      |
| --------------- | ---- | ---------------------- | ------------ | -------------------------------- |
| `hotel`         | 🏨   | #1976d2 (Blue)         | هتل          | Hotels and accommodations        |
| `shopping`      | 🛍️   | #2e7d32 (Green)        | مرکز خرید    | Shopping centers and malls       |
| `food`          | 🍽️   | #ed6c02 (Orange)       | رستوران      | Restaurants and cafes            |
| `park`          | 🌳   | #388e3c (Dark Green)   | پارک         | Parks and green spaces           |
| `healthcare`    | 🏥   | #d32f2f (Red)          | بیمارستان    | Hospitals and medical facilities |
| `entertainment` | 🎬   | #7b1fa2 (Purple)       | سرگرمی       | Entertainment venues             |
| `education`     | 🎓   | #1565c0 (Dark Blue)    | آموزشی       | Educational institutions         |
| `transport`     | ✈️   | #f57c00 (Dark Orange)  | حمل و نقل    | Transportation facilities        |
| `fitness`       | 🏋️   | #c2185b (Pink)         | ورزشی        | Fitness and sports facilities    |
| `diplomatic`    | 🏛️   | #424242 (Dark Gray)    | دیپلماتیک    | Diplomatic facilities            |
| `culture`       | 📚   | #6a1b9a (Dark Purple)  | فرهنگی       | Cultural institutions            |
| `sports`        | ⚽   | #ff6f00 (Light Orange) | ورزشی        | Sports facilities                |
| `government`    | 🏛️   | #37474f (Gray)         | دولتی        | Government buildings             |
| `service`       | 🔧   | #5d4037 (Brown)        | خدماتی       | Service facilities               |
| `default`       | 📍   | #757575 (Light Gray)   | سایر         | Other locations                  |

## Implementation

### Basic Usage

```javascript
import { getMarkerIconByType } from "../../utils/markerIcons";

// Create a marker for a specific location type
const markerIcon = getMarkerIconByType("hotel");

// Use in Leaflet Marker component
<Marker position={[lat, lng]} icon={markerIcon}>
  <Popup>...</Popup>
</Marker>;
```

### Advanced Usage

```javascript
import { getMarkerInfo, createCustomMarker } from "../../utils/markerIcons";

// Get marker information
const markerInfo = getMarkerInfo("shopping");
// Returns: { icon: "🛍️", color: "#2e7d32", persianName: "مرکز خرید" }

// Create custom sized marker
const customMarker = createCustomMarker("food", 50); // 50px size
```

### User Location Marker

```javascript
import { createSvgLocationIcon } from "../../utils/markerIcons";

// Create user location marker with custom color
const userIcon = createSvgLocationIcon("#4caf50", 36);
```

## CSS Classes

### `.material-ui-marker`

- Base class for all Material UI markers
- Includes hover effects and animations
- Responsive scaling for different screen sizes

### `.material-ui-marker:hover`

- Scale effect on hover (1.1x)
- Brightness increase for better visibility
- Smooth transition animations

### `.material-ui-marker.selected`

- Pulse animation for selected markers
- Enhanced shadow effects
- Continuous animation loop

### `.mui-location-icon`

- User location marker styling
- Pulse animation for visibility
- Drop shadow effects

## Responsive Behavior

### Desktop (768px+)

- Full size markers (40px)
- Complete hover effects
- All animations enabled

### Tablet (480px - 768px)

- Slightly smaller markers (36px)
- Reduced hover effects
- Optimized for touch interaction

### Mobile (< 480px)

- Compact markers (32px)
- Minimal hover effects
- Touch-optimized sizing

## Accessibility

### Visual Accessibility

- High contrast colors for visibility
- Sufficient size for touch targets
- Clear visual hierarchy

### Screen Reader Support

- Proper ARIA labels
- Descriptive text in popups
- Semantic HTML structure

## Performance Optimizations

### Rendering

- Efficient SVG generation
- Optimized CSS animations
- Minimal DOM manipulation

### Memory Management

- Proper cleanup of marker instances
- Efficient icon caching
- Reduced re-renders

## Customization

### Adding New Location Types

1. **Update LocationTypes.js**:

```javascript
// Add new type to colors object
const colors = {
  // ... existing colors
  newType: "#your-color",
};

// Add Persian translation
const persianTypes = {
  // ... existing types
  newType: "نام فارسی",
};
```

2. **Update markerIcons.js**:

```javascript
// Add icon mapping
const icons = {
  // ... existing icons
  newType: "🎯",
};
```

### Custom Marker Styles

```css
/* Custom marker styling */
.custom-marker {
  background: linear-gradient(135deg, #your-color1, #your-color2);
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 3px solid white;
}
```

## Best Practices

### Do's

- ✅ Use consistent color schemes
- ✅ Maintain proper contrast ratios
- ✅ Test on multiple screen sizes
- ✅ Ensure RTL text support
- ✅ Optimize for performance

### Don'ts

- ❌ Don't use too many different colors
- ❌ Don't make markers too small
- ❌ Don't ignore accessibility
- ❌ Don't forget mobile optimization
- ❌ Don't use inconsistent styling

## Troubleshooting

### Common Issues

1. **Markers not appearing**

   - Check if `getMarkerIconByType` is imported
   - Verify location type exists in the mapping
   - Ensure Leaflet is properly initialized

2. **RTL text not displaying correctly**

   - Verify CSS direction properties
   - Check font family settings
   - Ensure proper text alignment

3. **Performance issues**
   - Reduce marker count if necessary
   - Optimize CSS animations
   - Use marker clustering for large datasets

### Debug Tips

```javascript
// Debug marker creation
console.log(getMarkerInfo("hotel"));

// Check marker icon
console.log(getMarkerIconByType("hotel"));

// Verify location data
console.log(place.type, place.locationTitle);
```

## Future Enhancements

### Planned Features

- [ ] Marker clustering for large datasets
- [ ] Custom marker animations
- [ ] Advanced filtering by marker type
- [ ] Marker search functionality
- [ ] Accessibility improvements

### Performance Improvements

- [ ] Lazy loading for markers
- [ ] Virtual scrolling for large lists
- [ ] Optimized rendering pipeline
- [ ] Memory usage optimization
