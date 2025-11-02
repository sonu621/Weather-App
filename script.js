const apiKey = "0aceb7925cd608e5746a204e25a5f220";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (!response.ok) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
    return;
  }

  const data = await response.json();
  // console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + " KM/H";

  const weather = data.weather[0].main;

  if (weather === "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (weather === "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (weather === "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (weather === "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (weather === "Mist") {
    weatherIcon.src = "images/mist.png";
  } else if (weather === "Snow") {
    weatherIcon.src = "images/snow.png";
  }

  document.querySelector(".weather").style.display = "block";
  document.querySelector(".error").style.display = "none";
}

searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city) {
    checkWeather(city);
  } else {
    alert("Please enter a city name");
  }
});
