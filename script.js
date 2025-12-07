const API_KEY = "d16baa7e036977f7cfff26c27ab08f2f"; // <-- replace with your OpenWeather API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const weatherCard = document.getElementById("weatherResult");
const cityNameEl = document.getElementById("cityName");
const descriptionEl = document.getElementById("description");
const temperatureEl = document.getElementById("temperature");
const detailsEl = document.getElementById("details");
const errorEl = document.getElementById("error");

async function getWeather(city) {
  try {
    errorEl.textContent = "";
    weatherCard.classList.add("hidden");

    if (!city) {
      errorEl.textContent = "Please enter a city name.";
      return;
    }

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    console.log(response);

    if (!response.ok) {
      if (response.status === 404) {
        errorEl.textContent = "City not found. Please check spelling.";
      } else {
        errorEl.textContent = "Something went wrong. Try again.";
      }
      return;
    }

    const data = await response.json();
    showWeather(data);
  } catch (err) {
    console.error(err);
    errorEl.textContent = "Network error. Please check your connection.";
  }
}

function showWeather(data) {
  const cityName = `${data.name}, ${data.sys.country}`;
  const description = data.weather[0].description; // e.g. "clear sky"
  const temp = Math.round(data.main.temp); // in °C (because units=metric)
  const feelsLike = Math.round(data.main.feels_like);
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed; // in m/s

  cityNameEl.textContent = cityName;
  descriptionEl.textContent = description.charAt(0).toUpperCase() + description.slice(1);
  temperatureEl.textContent = `Temperature: ${temp}°C (Feels like ${feelsLike}°C)`;
  detailsEl.textContent = `Humidity: ${humidity}% | Wind: ${windSpeed} m/s`;

  weatherCard.classList.remove("hidden");
}

// Click on button
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  getWeather(city);
});

// Press Enter key inside input
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    getWeather(city);
  }
});
