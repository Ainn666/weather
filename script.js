const apiKey = "8aa54bc5e45025d80ca0a4cd19e586b5"; // 👈 Don't forget your key!

// --- 🌙 Theme Toggle ---
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', targetTheme);
  document.getElementById('themeToggle').textContent = targetTheme === 'dark' ? '☀️' : '🌙';
}

// --- 📍 GPS Auto Location ---
function getGPSWeather() {
  if (!navigator.geolocation) return alert("Your browser doesn't support geolocation 🥺");
  
  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
    
    fetchWeatherData(weatherUrl, forecastUrl);
  }, () => {
    alert("Unable to retrieve your location 📍");
  });
}

// --- 🔍 Search Button Fetch ---
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Type a city first 😭");

  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  fetchWeatherData(weatherUrl, forecastUrl);
}

// --- ⚙️ Core Data Fetcher ---
async function fetchWeatherData(weatherUrl, forecastUrl) {
  try {
    // Current Weather
    const response = await fetch(weatherUrl);
    const data = await response.json();

    if (data.cod !== 200) return alert("City not found 💀");

    // Hourly Forecast
    const forecastResponse = await fetch(forecastUrl);
    const forecastData = await forecastResponse.json();

    updateUI(data);
    updateHourlyUI(forecastData);
    triggerEffects(data.weather[0].main.toLowerCase());

  } catch (error) {
    console.error(error);
    alert("Something broke 😔");
  }
}

// --- 🖥️ Update Main UI ---
function updateUI(data) {
  document.getElementById("city").textContent = data.name;
  document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;

  // Dynamic Main Card Icons
  const mainCondition = data.weather[0].main.toLowerCase();
  const iconMap = { rain: "🌧️", clouds: "☁️", clear: "☀️", snow: "❄️", thunder: "⛈️" };
  document.getElementById("weatherIcon").textContent = iconMap[mainCondition] || "✨";
}

// --- ⏱️ Live Hourly Forecast ---
function updateHourlyUI(data) {
  const container = document.getElementById("hourlyContainer");
  container.innerHTML = ""; // Clear old items

  // Take the first 5 entries (next 15 hours)
  const nextHours = data.list.slice(0, 5);

  nextHours.forEach(item => {
    const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const temp = `${Math.round(item.main.temp)}°`;
    const iconMap = { Rain: "🌧️", Clouds: "☁️", Clear: "☀️", Snow: "❄️" };
    const icon = iconMap[item.weather[0].main] || "✨";

    const hourEl = document.createElement("div");
    hourEl.className = "hourly-item";
    hourEl.innerHTML = `
      <small>${time}</small>
      <div style="font-size:1.5rem; margin: 5px 0;">${icon}</div>
      <strong>${temp}</strong>
    `;
    container.appendChild(hourEl);
  });
}

// --- 🌧️ Animated Weather Effects Generator ---
function triggerEffects(condition) {
  const fxContainer = document.getElementById("weatherEffects");
  fxContainer.innerHTML = ""; // Wipe previous active animation

  if (condition.includes("rain") || condition.includes("drizzle")) {
    for (let i = 0; i < 40; i++) {
      const drop = document.createElement("div");
      drop.className = "raindrop";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.top = `${Math.random() * -50}px`;
      drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      fxContainer.appendChild(drop);
    }
  } else if (condition.includes("clear")) {
    const sunray = document.createElement("div");
    sunray.className = "sunray";
    sunray.style.width = "300px";
    sunray.style.height = "300px";
    sunray.style.top = "-50px";
    sunray.style.right = "-50px";
    fxContainer.appendChild(sunray);
  }
}