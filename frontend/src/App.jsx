import { useState } from 'react';
import './App.css'

function App() {
    const [coords, setCoords] = useState({});
    
    const getLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                setCoords({
                    lat: pos.coords.latitude,
                    long: pos.coords.longitude
                }) 
            }, () => {
                    alert("You have disabled location access.")
                });
        } else {
            alert("Geolocation API is not available.")
        }
   }

    return (
        <div id="header">
            <div id="title">
                <h1>pebblechat</h1>
            </div>
            <div id="get-location-btn">
                <button onClick={getLocation}>Get location</button>
            </div>
            <div id="location">
                <div>Your location</div>
                <div>Latitude: {coords.lat}</div>
                <div>Longitude: {coords.long}</div> 
            </div>
        </div>
    );
}

export default App
