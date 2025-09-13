
document.addEventListener("DOMContentLoaded", () => {
  const API_KEY = "5f56d525d1619d0a2cd2eac4ce55588e"; // Replace with your OpenWeather API Key
  const cityInput = document.getElementById("city-input");
  const addCityBtn = document.getElementById("add-city-btn");
  const cityList = document.getElementById("city-list");
  const weatherContainer = document.getElementById("weather-container");

  let cities = JSON.parse(localStorage.getItem("cities")) || [];

  renderCities();

  // Add city
  addCityBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city && !cities.some(c => c.toLowerCase() === city.toLowerCase())) {
      cities.push(city);
      saveCities();
      renderCities();
    }
    cityInput.value = "";
  });

  // Handle city clicks and delete
  cityList.addEventListener("click", async (e) => {
    if (e.target.classList.contains("city-name")) {
      const city = e.target.textContent;
      const weatherData = await fetchWeatherData(city);
      if (weatherData) displayWeather(weatherData);
    }

    if (e.target.classList.contains("delete-btn")) {
      const index = e.target.dataset.index;
      cities.splice(index, 1);
      saveCities();
      renderCities();
      weatherContainer.innerHTML = `<p>Select a city to view its weather information.</p>`;
    }
  });

  function renderCities() {
    cityList.innerHTML = "";
    cities.forEach((city, index) => {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = city;
      span.classList.add("city-name");

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "❌";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.dataset.index = index;

      li.appendChild(span);
      li.appendChild(deleteBtn);
      cityList.appendChild(li);
    });
  }

  async function fetchWeatherData(city) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("City not found!");
      return await response.json();
    } catch (err) {
      weatherContainer.innerHTML = `<p style="color:red">${err.message}</p>`;
    }
  }

  function displayWeather(data) {
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherContainer.innerHTML = `
      <div class="weather-card">
        <h3>${data.name}</h3>
        <img src="${icon}" alt="${data.weather[0].description}">
        <p>🌡️ Temp: ${data.main.temp}°C</p>
        <p>Feels like: ${data.main.feels_like}°C</p>
        <p>🌥️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      </div>
    `;
  }

  function saveCities() {
    localStorage.setItem("cities", JSON.stringify(cities));
  }
});
