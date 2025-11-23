const apikey = "187007bf43081dca1ce52c73b0071d62";
const appurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchcity = document.querySelector(".search input");
const searchbutton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".wheather_icon");


async function checkweather(city) {
    const response = await fetch(appurl + city + `&appid=${apikey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block"
            // document.querySelector(".wheather").style.display = "none"
    } else {
        var data = await response.json();

        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "./clouds.png";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "./clear.png";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "./rain.png";
        } else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "./drizzle.png";
        } else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "./mist.png";
        }
        document.querySelector(".wheather").style.display = "block";
        document.querySelector(".error").style.display = "none"

    }
}
searchbutton.addEventListener("click", () => {
    checkweather(searchcity.value)
})