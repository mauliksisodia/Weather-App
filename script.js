const API_KEY = "61a57700df396b2d39efab311f648541"; 

const cityInput = document.getElementById("city");
const getWeatherBtn = document.getElementById("get-weather");
const weatherDisplay = document.querySelector(".weather-display");

const cityNameEl = document.getElementById("city-name");
const tempEl = document.getElementById("temp");
const weatherIconEl = document.getElementById("weather-icon");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const feelsLikeEl = document.getElementById("feels-like");
const windEl = document.getElementById("wind");
const gustsEl = document.getElementById("gusts");
const windArrowEl = document.getElementById("wind-arrow");

getWeatherBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name.");
        return;
    }
    fetchWeather(city);
});


cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeatherBtn.click();
    }
});




async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        alert(error.message);
        weatherDisplay.classList.add("hidden");
    }
}




function displayWeather(data) {
    cityNameEl.textContent = data.name;
    tempEl.textContent = `${data.main.temp.toFixed(2)}° C`;

    const iconCode = data.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIconEl.alt = data.weather[0].description;
    descriptionEl.textContent = capitalize(data.weather[0].main);

    humidityEl.textContent = data.main.humidity;
    feelsLikeEl.textContent = data.main.feels_like.toFixed(2);
    windEl.textContent = data.wind.speed.toFixed(2);
    gustsEl.textContent = data.wind.gust ? data.wind.gust.toFixed(2) : "N/A";



    const windDeg = data.wind.deg || 0;
    windArrowEl.style.transform = `rotate(${windDeg}deg)`;

    weatherDisplay.classList.remove("hidden");
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}