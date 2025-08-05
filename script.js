async function getWeather() {
  const cityInput = document.getElementById("city");
  const infoDiv = document.getElementById("weather-info");
  const city = cityInput.value.trim();

  if (!city) {
    infoDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

//   const apiKey = "YOUR_API_KEY_HERE"; // ← Replace with your OpenWeatherMap API key
  const apiKey = "983e087922ec7fca5ad58bc84d124a04"; // ← Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city},IE&units=metric&appid=${apiKey}`;

  infoDiv.innerHTML = "<p>Loading forecast...</p>";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found or API error");
    }

    const data = await response.json();
    const cityName = data.city.name;
    const country = data.city.country;
    const forecasts = data.list.slice(0, 5); // Next 5 time slots

    let output = `
      <h2>🌤️ ${cityName}, ${country}</h2>
      <p><em>5-day forecast</em></p>
    `;

    forecasts.forEach(forecast => {
      const date = new Date(forecast.dt * 1000).toLocaleDateString("en-IE", {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      });
      const time = new Date(forecast.dt * 1000).toLocaleTimeString("en-IE", {
        hour: '2-digit',
        minute: '2-digit'
      });
      const temp = Math.round(forecast.main.temp);
      const desc = forecast.weather[0].description;
      const iconCode = forecast.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

      output += `
        <p>
          <strong>${date} ${time}</strong><br>
          <img src="${iconUrl}" alt="${desc}" width="30"> 
          ${temp}°C, ${desc}
        </p>
      `;
    });

    infoDiv.innerHTML = output;
  } catch (error) {
    infoDiv.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
  }
}

// Optional: Allow pressing Enter key
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") getWeather();
});