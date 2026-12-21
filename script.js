const title = document.querySelector("h1");
const button = document.querySelector("#changeTitle");

button.addEventListener("click", function() {
    if (title.textContent === "Добро пожаловать") {
        title.textContent = "Мой первый сайт на JavaScript!";
        title.style.color = "#8bb8ff";
         title.style.fontSize = "40px";
    } else {
        title.textContent = "Добро пожаловать";
        title.style.color = "";
title.style.fontSize = "";
    }
});
const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-theme");
 if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
        })

    if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
}

