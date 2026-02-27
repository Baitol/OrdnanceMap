import { useState, useEffect } from "react";
import MapMarker from "../../components/MapMarker/MapMarker";
import MapPopup from "../../components/MapPopup/MapPopup";
import { useNavigate } from "react-router-dom";
import { Fragment } from "react";
import Map, { Popup, Source, Layer } from "react-map-gl/maplibre";
import 'maplibre-gl/dist/maplibre-gl.css';
import styles from "./TestMap.module.css";

const TestMap = () => {
    const [polygon] = useState({
        type: "Feature",
        geometry: {
            type: "Polygon",
            coordinates: [
                [  
                    [31.9974, 46.9750], // Координати області (приклад: Миколаїв)
                    [32.1, 46.98], 
                    [32.05, 46.90], 
                    [31.95, 46.92], 
                    [31.9974, 46.9750] // Закриваємо полігон
                ]
            ]
        }
    });
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [clickedCoords, setClickedCoords] = useState(null);
    const [clickedMarker, setClickedMarker] = useState(false);
    // Використовуємо useEffect для відстеження змін у selectedLocation
    // useEffect(() => {
    //     if (selectedLocation) {
    //         console.log('Selected Location has been updated:', selectedLocation);
    //     }
    // }, [selectedLocation]);
    const handleMapClick = (event) => {
        if (clickedMarker) {
            setClickedMarker(false);
            return;
        }
        const { lng, lat } = event.lngLat;
        let comment = `longitude: ${lng}, \nlatitude: ${lat}`;
        const location = { longitude: lng, latitude: lat, comment: comment };
        setClickedCoords(location);
        setSelectedLocation(location);
        console.log("Координати кліку:", location);
    };
    const handleMarkerClick = (longitude, latitude, comment) => {
        setClickedMarker(true);
        console.log('Marker clicked:', longitude, latitude, comment); // Лог для перевірки координат
        const location = { longitude, latitude, comment };
        setSelectedLocation(location); // Оновлюємо стейт з новими координатами
    };
    return (
        <Map
            initialViewState={{
                longitude: 31.9974, // Миколаїв
                latitude: 46.9750,
                zoom: 12
            }}
            onClick={handleMapClick} // Додаємо обробник кліку
            style={{ width: "100%", height: 570 }}
            mapStyle="https://api.maptiler.com/maps/winter/style.json?key=8e4BcBZQaZs9DU5x98Tl"
        >
            {/* Мітки */}
            <MapMarker coordinates={{ longitude: 31.9974, latitude: 46.9750, comment: "Marker in Mykolaiv" }} onClick={handleMarkerClick} />
            <MapMarker coordinates={{ longitude: -74.0060, latitude: 40.7128, comment: "Marker in New York" }} onClick={handleMarkerClick} />
            <Source id="polygon" type="geojson" data={polygon}>
                <Layer 
                    id="polygon-layer"
                    type="fill"
                    paint={{
                        "fill-color": "rgba(0, 255, 0, 0.5)", // Зелений колір з прозорістю
                        "fill-outline-color": "#008000" // Контур області
                    }}
                />
            </Source>
            {selectedLocation && (
                <MapPopup selectedLocation={selectedLocation} onClose={() => setSelectedLocation(null)} />
            )}
        </Map>
    );
};

export default TestMap;
