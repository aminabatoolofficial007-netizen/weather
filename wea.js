
const apiKey = "def375a0b5291a72a06361bf12dc4315";

function getWeather() {
    let city = document.getElementById("city").value.trim();
    let result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "⚠️ Please enter a city name";
        return;
    }

    result.innerHTML = "⏳ Loading...";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
        console.log(data); // debugging

        if (data.cod !== 200) {
            result.innerHTML = `❌ ${data.message}`;
            return;
        }

        let temp = data.main.temp;
        let weather = data.weather[0].main;
        let icon = data.weather[0].icon;
        let humidity = data.main.humidity;
        let wind = data.wind.speed;

        result.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
            <p><strong>${weather}</strong></p>
            <p>🌡 Temp: ${temp}°C</p>
            <p>💧 Humidity: ${humidity}%</p>
            <p>🌬 Wind: ${wind} m/s</p>
        `;
    })
    .catch(error => {
        console.error(error);
        result.innerHTML = "❌ Network error or API issue";
    });
}