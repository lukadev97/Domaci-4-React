import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Weather from "./Components/Weather";

function App() {
    return (
        <div className="min-vh-100 bg-light py-4">
            <Weather/>
        </div>
    );
}

export default App;