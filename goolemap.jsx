import { useEffect, useState } from "react";

export default function GooleMap() {
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [error, setError] = useState("");

  useEffect(() => {
    if (navigator.geolocation) {
      
      const watcher = navigator.geolocation.watchPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => setError(err.message),
        { enableHighAccuracy: true }
      );

      return () => navigator.geolocation.clearWatch(watcher);
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  const shareLink =
    location.lat && location.lng
      ? `${window.location.origin}/location?lat=${location.lat}&lng=${location.lng}`
      : "";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Location Tracker</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {location.lat && location.lng ? (
        <>
          <p><b>Latitude:</b> {location.lat}</p>
          <p><b>Longitude:</b> {location.lng}</p>

          
          <iframe
            title="map"
            width="100%"
            height="400"
            style={{ border: "0", marginTop: "10px" }}
            loading="lazy"
            allowFullScreen
            src={`https://www.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
          ></iframe>

          
          <p style={{ marginTop: "15px" }}>
            Share this location:{" "}
            <a href={shareLink} target="_blank" rel="noopener noreferrer">
              {shareLink}
            </a>
          </p>
        </>
      ) : (
        <p>Fetching live location...</p>
      )}
    </div>
  );
}
