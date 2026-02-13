document.addEventListener("DOMContentLoaded", function () {

    var body = document.body;

    var btnDay = document.getElementById("btn-day");
    var btnNight = document.getElementById("btn-night");
    var btnSunny = document.getElementById("btn-sunny");
    var btnRainy = document.getElementById("btn-rainy");
    var rainContainer = document.querySelector(".rain-container");

    function switchTheme(theme) {
        if (theme === "day") {
            body.classList.remove("night");
            body.classList.add("day");
        } else if (theme === "night") {
            body.classList.remove("day");
            body.classList.add("night");
        }
    }

    function switchWeather(weather) {
        if (weather === "sunny") {
            body.classList.remove("rainy");
            body.classList.add("sunny");
        } else if (weather === "rainy") {
            body.classList.remove("sunny");
            body.classList.add("rainy");
            createRain();
        }
    }

    btnDay.addEventListener("click", function () {
        switchTheme("day");
    });

    btnNight.addEventListener("click", function () {
        switchTheme("night");
    });

    btnSunny.addEventListener("click", function () {
        switchWeather("sunny");
    });

    btnRainy.addEventListener("click", function () {
        switchWeather("rainy");
    });

    function createRain() {
        rainContainer.innerHTML = "";

        for (var i = 0; i < 30; i++) {
            var drop = document.createElement("div");
            drop.className = "rain";

            drop.style.left = Math.random() * 100 + "vw";
            drop.style.animationDuration = (Math.random() * 0.5 + 0.5) + "s";
            drop.style.animationDelay = (Math.random() * 2) + "s";

            rainContainer.appendChild(drop);
        }
    }
});
