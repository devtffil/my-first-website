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

function showGame(game, genre, year){
    console.log(game + " — " + genre + " — "  + year);
}

showGame("Minecraft", "Песочница", 2011);
showGame("Dota 2", "Стратегия", 2013);
showGame("Cyberpunk 2077", "Ролевая игра", 2020);

function calculatePrice(price, quantity) {
    return price * quantity;
}

const total = calculatePrice(500, 3);

console.log(total);
const games = ["Minecraft", "Dota 2", "CS2", "Cyberpunk 2077"];

console.log(games[2], games [3]);


console.log(games [1], games [2]);
games.push("Skyrim")
games.push("GTA")
games.pop ()
console.log(games.length );
games.forEach(function(game, index) {
    console.log((index + 1) + ". " + game);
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

createCard("Skyrim", "Ролевая игра", "images/skyrim.jpg");
const game = {
    name: "Skyrim",
    description: "Ролевая игра",
    image: "images/skyrim.jpg"
};

console.log(game.name);
console.log(game.description);
console.log(game.image);
