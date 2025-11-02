# 🌦️ Weather App

A simple and elegant **Weather App** built with **HTML**, **CSS**, and **JavaScript** that fetches real-time weather data from the [OpenWeatherMap API](https://openweathermap.org/api).  
Enter any city name and instantly get current weather details such as **temperature**, **humidity**, **wind speed**, and a matching **weather icon**.

---

## 🚀 Features

- Real-time weather data using **OpenWeatherMap API**
- Dynamic weather icons that change based on conditions
- Clean and responsive UI with gradient backgrounds
- Error handling for invalid city names
- Lightweight and fast — no external frameworks

---

## 🧩 Project Structure

```
weather-app/
│
├── index.html # Main HTML structure
├── style.css # Styling and layout
├── script.js # Weather API integration logic
│
├── images/ # Weather icons folder
│ ├── search.png
│ ├── clouds.png
│ ├── clear.png
│ ├── drizzle.png
│ ├── mist.png
│ ├── rain.png
│ ├── snow.png
│ └── wind.png
│
└── README.md # Project documentation
```


---

## ⚙️ How It Works

1. The user enters a city name into the input field.
2. When the **Search** button is clicked:
   - The app sends a `fetch()` request to the **OpenWeatherMap API**.
   - Weather data (temperature, humidity, wind speed, etc.) is retrieved in **JSON format**.
   - The app updates the UI dynamically to show results.
3. If the city name is invalid, an **error message** is displayed.

---

## 🧠 Technologies Used

- **HTML5** – Page structure  
- **CSS3** – Layout, styling, and responsive design  
- **JavaScript (ES6)** – Logic and API integration  
- **OpenWeatherMap API** – Real-time weather data  

---

## 🪄 Setup Instructions

### 1️⃣ Get Your API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up (free) and get your **API key**.
3. Replace the placeholder API key in `script.js` with your own:

   ```js
   const apiKey = "0aceb7925cd608e5746a204e25a5f220";


---

### ✅ Notes for You

- Replace `"0aceb7925cd608e5746a204e25a5f220"` in the README and code before publishing.

---

