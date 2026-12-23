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