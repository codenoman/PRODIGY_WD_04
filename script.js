// script.js

// Function to get weather data
async function getWeather() {
  const city = document.getElementById("city").value;
  const weatherInfo = document.getElementById("weather-info");
  const notification = document.getElementById("notification");

  // Clear previous messages
  notification.textContent = "";
  weatherInfo.innerHTML = "";

  if (!city) {
    notification.textContent = "Please enter a city name!";
    return;
  }

  try {
    const apiKey = "83cb1eb42c124f0cb8991154251912"; 
    const response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
    );
    
    if (!response.ok) {
      throw new Error("City not found!");
    }

    const data = await response.json();

    // Display weather info
    weatherInfo.innerHTML = `
      <h2><strong>Temperature for ${city}</strong></h2>
      <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
      <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${data.current.wind_kph} k/ph</p>
    `;
    weatherInfo.style.animation = "fadeIn 1s ease-in";
  } catch (error) {
    notification.textContent = error.message;
  }
}

// Add Enter key support for the input field
document.getElementById("city").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});

// Add focus animation to the input field
document.getElementById("city").addEventListener("focus", () => {
  document.getElementById("city").style.boxShadow = "0 0 15px rgba(0, 123, 255, 0.7)";
});

// Remove focus animation
document.getElementById("city").addEventListener("blur", () => {
  document.getElementById("city").style.boxShadow = "none";
});

// Clear input on double-click
document.getElementById("city").addEventListener("dblclick", () => {
  document.getElementById("city").value = "";
});

// Add hover effect to weather card
document.getElementById("weather-info").addEventListener("mouseover", () => {
  document.getElementById("weather-info").style.transform = "scale(1.02)";
});
document.getElementById("weather-info").addEventListener("mouseout", () => {
  document.getElementById("weather-info").style.transform = "scale(1)";
});
