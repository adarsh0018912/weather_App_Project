async function getWeather() {
    const city = document.getElementById("cityInput").value;

    // First get coordinates of city
    const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        return;
    }

    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;

    // Get weather
    const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m`
    );

    const weatherData = await weatherRes.json();

    document.getElementById("cityName").innerText = city;
    document.getElementById("temp").innerText =
        weatherData.current.temperature_2m + "°C";

    document.getElementById("humidity").innerText =
        weatherData.current.relative_humidity_2m + "%";

    document.getElementById("wind").innerText =
        weatherData.current.wind_speed_10m + " km/h";
}
