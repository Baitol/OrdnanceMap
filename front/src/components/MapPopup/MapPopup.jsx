import Map, { Marker, Popup } from "react-map-gl/maplibre";
import styles from "./MapPopup.module.css";
const MapPopup = ({ selectedLocation, onClose  }) => (
    < Popup className={styles.popup}
        longitude={selectedLocation.longitude}
        latitude={selectedLocation.latitude}
        comment={selectedLocation.comment}
        onClose={onClose}
        closeOnClick={false} // Прибрали закриття попапа при кліку поза ним
    >
        <div style={{ whiteSpace: "pre-line", paddingTop:20 }}>{selectedLocation.comment}</div>
    </Popup >
);

export default MapPopup;