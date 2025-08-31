import { useEffect, useState } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import { createSvgLocationIcon } from "../../utils/markerIcons";

function UserLocation() {
  const [position, setPosition] = useState(null);
  const [userIcon, setUserIcon] = useState(null);
  const [errorMsg, setErrorMsg] = useState(""); // Error message
  const map = useMap();

  // Function to initialize the user location icon
  useEffect(() => {
    const icon = createSvgLocationIcon("#4caf50", 36);
    setUserIcon(icon);
  }, []);

  // Function to clear error message after a few seconds
  useEffect(() => {
    if (errorMsg) {
      const timer = setTimeout(() => {
        setErrorMsg("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [errorMsg]);

  // Function to get the user's current location
  useEffect(() => {
    if (!navigator.geolocation) {
      setErrorMsg("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setPosition(coords);
      },
      (error) => {
        console.error("Geolocation error:", error);
        let errorMessage = "دسترسی به موقعیت مکانی انجام نشد.";

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "دسترسی به موقعیت مکانی رد شده است. لطفاً در تنظیمات مرورگر اجازه دهید.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "اطلاعات موقعیت مکانی در دسترس نیست";
            break;
          case error.TIMEOUT:
            errorMessage = "درخواست موقعیت مکانی زمان‌بر شد";
            break;
          default:
            errorMessage = `خطای ناشناخته: ${error.message}`;
        }

        setErrorMsg(errorMessage);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  }, [map]);

  return (
    <>
      {position && userIcon && (
        <Marker
          position={position}
          icon={userIcon}
          eventHandlers={{
            click: () => {
              console.log("User location marker clicked");
            },
          }}
        >
          <Popup>
            <div style={{ textAlign: "center", direction: "rtl" }}>
              <strong>موقعیت شما</strong>
              <br />
              <small>Lat: {position[0].toFixed(6)}</small>
              <br />
              <small>Lng: {position[1].toFixed(6)}</small>
            </div>
          </Popup>
        </Marker>
      )}
      {errorMsg && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "10px",
            right: "10px",
            background: "rgba(255,0,0,0.8)",
            color: "white",
            padding: "8px 12px",
            borderRadius: "8px",
            zIndex: 1000,
            fontSize: "14px",
            fontWeight: "500",
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)",
            maxWidth: "calc(100vw - 20px)",
            wordBreak: "break-word",
          }}
        >
          {errorMsg}
        </div>
      )}
    </>
  );
}

export default UserLocation;
