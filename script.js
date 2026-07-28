/* ==========================================================
   WEATHER DASHBOARD
   Developed by Payal Bhagat
========================================================== */

const API_KEY = "YOUR_API_KEY";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const coordinates = document.getElementById("coordinates");
const lastUpdated = document.getElementById("lastUpdated");

const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");

function updateClock(){

const now = new Date();

currentDate.textContent =
now.toLocaleDateString("en-IN",{
weekday:"long",
day:"numeric",
month:"long",
year:"numeric"
});

currentTime.textContent =
now.toLocaleTimeString("en-IN");

}

setInterval(updateClock,1000);

updateClock();
function showLoader() {
    loader.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    errorMessage.classList.add("hidden");
}

function hideLoader() {
    loader.classList.add("hidden");
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
    weatherCard.classList.add("hidden");
}

async function getWeather(city) {

    showLoader();

    try {

        const response = await fetch(
            `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

    console.log(error);
    showError(error.message);

     } finally {

    

        hideLoader();

    }

}
function displayWeather(data) {

    weatherCard.classList.remove("hidden");
    errorMessage.classList.add("hidden");

    cityName.textContent = data.name;
    countryName.textContent = data.sys.country;

    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    weatherDescription.textContent =
data.weather[0].description.replace(/\b\w/g,l=>l.toUpperCase());

    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;

    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    coordinates.textContent =
        `${data.coord.lat.toFixed(2)}, ${data.coord.lon.toFixed(2)}`;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weatherIcon.alt = data.weather[0].main;

    const sunriseTime = new Date(data.sys.sunrise * 1000);
    const sunsetTime = new Date(data.sys.sunset * 1000);

    sunrise.textContent =
        sunriseTime.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit"
        });

    sunset.textContent =
        sunsetTime.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit"
        });

    lastUpdated.textContent =
        `Last Updated : ${new Date().toLocaleTimeString("en-IN")}`;
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});
weatherCard.classList.add("hidden");
errorMessage.classList.add("hidden");
cityInput.focus();