import Map, { Marker, Popup } from "react-map-gl/maplibre";

const MapMarker = ({ coordinates, onClick  }) => (
    <Marker longitude={coordinates.longitude} latitude={coordinates.latitude}>
        <button
            onClick={() => onClick(coordinates.longitude, coordinates.latitude , coordinates.comment)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
        >
            <img src="./marker-icon.png" alt="Мітка" width="10" />
        </button>
    </Marker>
);

export default MapMarker;