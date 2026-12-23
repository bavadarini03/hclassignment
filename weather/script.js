const apiKey = "e2c5db45775f4a7044396dd5d0c06694";

async function getWeather() {
    const cityInput = document.getElementById("cityInput");
    const cityName = cityInput.value.trim();
    const error = document.getElementById("error");
    const weatherCard = document.getElementById("weatherCard");

    error.textContent = "";
    weatherCard.style.display = "none";

    if (cityName === "") {
        error.textContent = "Please enter a city name";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city").textContent = data.name;
        document.getElementById("country").textContent = data.sys.country;
        document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById("condition").textContent = data.weather[0].description;
        document.getElementById("humidity").textContent = `${data.main.humidity}%`;
        document.getElementById("wind").textContent = `${data.wind.speed} m/s`;

        weatherCard.style.display = "block";
    } catch (err) {
        error.textContent = "City not found. Please enter a valid city.";
    }
}

document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});