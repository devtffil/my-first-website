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


function createCard(name, description, image) {
    const newCard = document.createElement("div");
    newCard.classList.add("card");

    const gameImage = document.createElement("img");
    gameImage.src = image;
    gameImage.alt = name;

    const gameTitle = document.createElement("h3");
    gameTitle.textContent = name;

    const gameDescription = document.createElement("p");
    gameDescription.textContent = description;

    newCard.appendChild(gameImage);
    newCard.appendChild(gameTitle);
    newCard.appendChild(gameDescription);

    const gamesContainer = document.querySelector(".games");
    gamesContainer.appendChild(newCard);
}


const gameList = [
    {
        name: "Skyrim",
        description: "Ролевая игра",
        image: "images/skyrim.jpg"
    },
    {
        name: "Minecraft",
        description: "Выживание и строительство",
        image: "images/mine.jpg"
    },
    {
        name: "Dota 2",
        description: "Стратегия и командная игра",
        image: "images/dota2.jpg"
    },
    {
        name: "Cyberpunk 2077",
        description: "Ролевая игра",
        image: "images/cyber.jpg"
    },
    {
        name: "CS2",
        description: "Соревновательный шутер",
        image: "images/cs2.jpg"
    },
    ];
    gameList.forEach(function(game) {
    createCard(game.name, game.description, game.image);
})
const gameSearch = document.querySelector("#gameSearch");

gameSearch.addEventListener("input", function() {
    const searchText = gameSearch.value.toLowerCase();

   const filteredGames = gameList.filter(function(game) {
    return game.name.toLowerCase().includes(searchText) ||
           game.description.toLowerCase().includes(searchText);
});

   const gamesContainer = document.querySelector(".games");
gamesContainer.innerHTML = "";
if (filteredGames.length === 0) {
    gamesContainer.textContent = "Игры не найдены";
}

filteredGames.forEach(function(game) {
    createCard(game.name, game.description, game.image);
    });

});
const registerForm = document.querySelector("#registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email");
    const password = document.querySelector("#password").value;
    const agree = document.querySelector("#agree").checked;

    const nameError = document.querySelector("#nameError");
    const emailError = document.querySelector("#emailError");
    const passwordError = document.querySelector("#passwordError");
    const agreeError = document.querySelector("#agreeError");

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    agreeError.textContent = "";

    let isValid = true;

    if (username.length < 3 || username.length > 15) {
        nameError.textContent = "Имя должно содержать от 3 до 15 символов";
        isValid = false;
    } else if (/^\d+$/.test(username)) {
        nameError.textContent = "Имя не должно состоять только из цифр";
        isValid = false;
    }

    if (!email.validity.valid) {
        emailError.textContent = "Введите корректную электронную почту";
        isValid = false;
    }

    if (password.length < 8 || password.length > 32) {
        passwordError.textContent = "Пароль должен содержать от 8 до 32 символов";
        isValid = false;
    }

    if (!agree) {
        agreeError.textContent = "Поставьте галочку";
        isValid = false;
    }

    const successMessage = document.querySelector("#successMessage");

successMessage.textContent = "";

if (isValid) {
    successMessage.textContent = "Форма успешно заполнена!";
}
    }
);
const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector("#togglePassword");

togglePassword.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Скрыть пароль";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Показать пароль";
    }
});
