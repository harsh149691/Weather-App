const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");

const tempEl = document.querySelector(".current-weather h2");
const locEl = document.getElementById("location");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsEl = document.getElementById("feelslike");
const precipEl = document.getElementById("precip");

async function getCoords(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.results || data.results.length === 0) throw new Error("City not found");
  return data.results[0]; // latitude, longitude
}

async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation&timezone=auto`;
  const res = await fetch(url);
  const data = await res.json();
  return data.current;
}

async function searchCity(city) {
  try {
    const coords = await getCoords(city);
    const weather = await getWeather(coords.latitude, coords.longitude);

    tempEl.textContent = `${Math.round(weather.temperature_2m)}°C`;
    locEl.textContent = coords.name + (coords.country_code ? ", " + coords.country_code : "");
    humidityEl.textContent = weather.relative_humidity_2m + "%";
    windEl.textContent = weather.wind_speed_10m + " km/h";
    feelsEl.textContent = Math.round(weather.apparent_temperature) + "°C";
    precipEl.textContent = (weather.precipitation || 0) + " mm";
  } catch (err) {
    alert(err.message);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  searchCity(cityInput.value);
  cityInput.value = "";
});
