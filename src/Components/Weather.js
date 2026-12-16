import React, {useState} from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Weather() {
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [temperature, setTemperature] = useState("");
    const [weathers, setWeathers] = useState([]);

    function addWeather() {
        if (country === "" || city === "" || temperature === "") {
            return;
        }

        console.log(country, city, temperature)//

        const newWeather =
            {
                country: country,
                city: city,
                temperature: temperature
            };

        setWeathers([...weathers, newWeather]);
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">

                    <div className="card shadow-sm border-0">
                        <div className="card-body p-4">

                            <h3 className="text-center mb-4">
                                Weather App
                            </h3>

                            <div className="mb-3">
                                <label className="form-label">Country</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter country"
                                    onInput={(event) => setCountry(event.currentTarget.value.trim())}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">City</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter city"
                                    onInput={(event) => setCity(event.currentTarget.value.trim())}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Temperature (°C)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Enter temperature"
                                    onInput={(event) => setTemperature(event.currentTarget.value)}
                                />
                            </div>

                            <button
                                className="btn btn-primary w-100"
                                onClick={addWeather}
                            >
                                Add Weather
                            </button>

                        </div>
                    </div>

                    <div className="mt-4">
                        {weathers.map((weather) => (
                            <div className="card shadow-sm mb-3 border-0">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {weather.city}, {weather.country}
                                    </h5>
                                    <p className="card-text mb-0">
                                        Temperature: {weather.temperature} °C
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Weather;
