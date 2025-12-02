const API_KEY = "32e63209c68945aaa8df3c1fc62bfcd5"; 
const searchButton = document.getElementById("searchButton");
const cityInput = document.getElementById("cityInput");
const errorText = document.getElementById("error");
const resultDiv = document.getElementById("result");

searchButton.addEventListener("click", () => {
    let city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }
    getWeather(city);
});
    function getWeather(city) {

    const URL = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + API_KEY + "&units=metric";
    errorText.textContent = "";
    resultDiv.innerHTML = "Loading...";

    fetch(URL)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.cod == "404") {
                showError("City not found. Try again.");
                resultDiv.innerHTML = "";
            } else {
                displayWeather(data);
            }
        })
        .catch(function() {
            showError("Something went wrong. Check your internet.");
            resultDiv.innerHTML = "";
        });
}

function displayWeather(data) {
    resultDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Weather:</strong> ${data.weather[0].main}</p>
        <p><strong>Description:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>`;
}

function showError(message) {
    errorText.textContent = message;
}