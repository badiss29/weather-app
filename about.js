async function getWeather(location) {
  try {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=7TCAGE4B2EC585HCYVQJ4WX7F&contentType=json`);
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    
    const data = await response.json();
    return data; 
  } catch (error) {
    console.error(error);
  }
}

function processWeatherData(data) {
  return {
    location: data.resolvedAddress,
    conditions: data.currentConditions.conditions,
    tempC: data.currentConditions.temp
  };
}

document.getElementById("weather-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const location = document.getElementById("location").value;
  const rawData = await getWeather(location);
  const weather = processWeatherData(rawData);

  displayWeather(weather);
});

function displayWeather(weather) {
  const weatherDiv = document.getElementById("weather");
  
  weatherDiv.innerHTML = `
    <h2>${weather.location}</h2>
    <p>Condition: ${weather.conditions}</p>
    <p>Temperature: ${weather.tempC} °C</p>
  `;
}
