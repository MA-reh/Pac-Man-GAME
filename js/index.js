let player = document.querySelector(".game-frame .player"),
  playerYellowSrcImg = player.firstElementChild.getAttribute("src"),
  FullPlayerYellow =
    player.firstElementChild.nextElementSibling.getAttribute("src"),
  food = document.querySelector(".game-frame .food"),
  gameFrame = document.querySelector(".game-frame"),
  popUpGame = document.querySelector("#Game"),
  controlsGame = document.querySelectorAll(
    "#Game .controls-game .control .control-move"
  ),
  allWalls = document.querySelectorAll(".wall"),
  closeGame = popUpGame.querySelector(".title-game .close-game"),
  spanCounter = document.querySelector("#Game .title-game span.counter"),
  counter = 0,
  test = 0,
  ButtonPlayGame = document.querySelector("#Home #gamePlay"),
  ButtonSettings = document.querySelector("#Home #settings"),
  soundGameBtn = document.querySelector("#Game #soundGame"),
  soundGame = document.querySelector("#MainSound"),
  highestScoreHtml = document.querySelector("#Game span.highest-score"),
  checkBox = document.querySelector("#checkboxInput"),
  popupSettings = document.querySelector("#Settings"),
  boxSettings = popupSettings.querySelector(".box"),
  allSettingsBtn = boxSettings.querySelectorAll(".lineSettings button"),
  closeSettings = boxSettings.querySelector(".close-settings"),
  ButtonSound = document.querySelector("#Game #MutedSoundsImages");

// get value from localStorage
highestScoreHtml.textContent = +localStorage.getItem("Highest");

// if PacMan Stop on the Yellow Ball this ball hidden and show another one in place battle
function getRandomPosition() {
  let x = Math.floor(Math.random() * (325 / 25)) * 25;
  let y = Math.floor(Math.random() * (150 / 25)) * 25;
  return { x, y };
}

// calculate Score in game and highest score if you got it
function calculateScore() {
  // calculate score in round
  counter += 10;

  spanCounter.textContent = counter;

  if (+highestScoreHtml.textContent <= spanCounter.textContent) {
    highestScoreHtml.textContent = counter;

    let value = +highestScoreHtml.textContent;

    localStorage.setItem("Highest", value);
  }
}

// if PacMan eat the Yellow Ball this ball hidden and show another place in battle
function eatFood() {
  let newFoodPos = getRandomPosition();
  food.style.left = newFoodPos.x + "px";
  food.style.top = newFoodPos.y + "px";
}

// check localStorage his have a value or no //
(function () {
  if (localStorage.getItem("ValueSound")) {
    soundGame.muted = true;
    ButtonSound.firstElementChild.classList.add("active");
    ButtonSound.lastElementChild.classList.add("active");
    allSettingsBtn[1].classList.add("selected");
    allSettingsBtn[1].previousElementSibling.classList.remove("selected");
  } else {
    soundGame.muted = false;
  }

  setInterval(() => {
    player.firstElementChild.setAttribute("src", FullPlayerYellow);

    setTimeout(() => {
      player.firstElementChild.setAttribute("src", playerYellowSrcImg);
    }, 50);
  }, 150);
})();

// in game you can stop sound game
ButtonSound.addEventListener("click", () => {
  if (soundGame.muted) {
    soundGame.muted = false;
    allSettingsBtn[0].classList.add("selected");
    allSettingsBtn[0].nextElementSibling.classList.remove("selected");
    localStorage.setItem("ValueSound", soundGame.muted);

    ButtonSound.firstElementChild.classList.toggle("active");
    ButtonSound.lastElementChild.classList.toggle("active");
  } else if (!soundGame.muted) {
    soundGame.muted = true;
    allSettingsBtn[1].classList.add("selected");
    allSettingsBtn[1].previousElementSibling.classList.remove("selected");
    ButtonSound.lastElementChild.classList.toggle("active");
    ButtonSound.firstElementChild.classList.toggle("active");
  }
});

// show popup settings
ButtonSettings.addEventListener("click", () => {
  popupSettings.classList.add("active");
});

// if i click on parent not change any thing for children
boxSettings.addEventListener("click", (e) => {
  e.stopPropagation();
});

// if you click on popup settings close the popup
popupSettings.addEventListener("click", () => {
  popupSettings.classList.remove("active");
});

// if user click on X in box Settings close popup settings
closeSettings.addEventListener("click", () => {
  popupSettings.classList.remove("active");
});

// if user in game and click on X close game
closeGame.addEventListener("click", () => {
  if (popUpGame.classList == "active") {
    popUpGame.classList.remove("active");
  }
});

// Arrows in keyBoard Use it for move the player
window.addEventListener("keydown", (e) => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left),
    playerRight = parseInt(getComputedStyle(player).right),
    playerBottom = parseInt(getComputedStyle(player).bottom);

  let foodTop = parseInt(getComputedStyle(food).top),
    foodLeft = parseInt(getComputedStyle(food).left);

  if (popUpGame.classList == "active") {
    if (e.key == "ArrowUp") {
      if (playerTop <= 0) {
        player.style.top = "initial";
        controlsGame[0].classList.add("active");
      } else {
        player.style.top = `${playerTop - 25}px`;
        player.className = "player";
        player.classList.add("top");
        controlsGame[0].classList.add("active");
      }
    } else if (e.key == "ArrowRight") {
      if (playerRight <= 0) {
        player.style.right = "initial";
        controlsGame[3].classList.add("active");
      } else {
        player.style.left = `${playerLeft + 25}px`;
        player.className = "player";
        player.classList.add("right");
        controlsGame[3].classList.add("active");
      }
    } else if (e.key == "ArrowDown") {
      if (playerBottom <= 0) {
        player.style.bottom = "initial";
        controlsGame[2].classList.add("active");
      } else {
        player.style.top = `${playerTop + 25}px`;
        player.className = "player";
        player.classList.add("bottom");
        controlsGame[2].classList.add("active");
      }
    } else if (e.key == "ArrowLeft") {
      if (playerLeft <= 0) {
        player.style.left = "initial";
        controlsGame[1].classList.add("active");
      } else {
        player.style.left = `${playerLeft - 25}px`;
        player.className = "player";
        player.classList.add("left");
        controlsGame[1].classList.add("active");
      }
    }

    if (playerTop === foodTop && playerLeft === foodLeft) {
      calculateScore();
      eatFood();
    }
  }
});

window.addEventListener("keyup", (e) => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left),
    playerRight = parseInt(getComputedStyle(player).right),
    playerBottom = parseInt(getComputedStyle(player).bottom);

  if (popUpGame.classList == "active") {
    if (e.key == "ArrowUp") {
      if (playerTop <= 0) {
        controlsGame[0].classList.remove("active");
      } else {
        controlsGame[0].classList.remove("active");
      }
    } else if (e.key == "ArrowRight") {
      if (playerRight <= 0) {
        controlsGame[3].classList.remove("active");
      } else {
        controlsGame[3].classList.remove("active");
      }
    } else if (e.key == "ArrowDown") {
      if (playerBottom <= 0) {
        controlsGame[2].classList.remove("active");
      } else {
        controlsGame[2].classList.remove("active");
      }
    } else if (e.key == "ArrowLeft") {
      if (playerLeft <= 0) {
        controlsGame[1].classList.remove("active");
      } else {
        controlsGame[1].classList.remove("active");
      }
    }
  }
});

// this buttons for Mobile if he want play My game
controlsGame[0].addEventListener("click", () => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left);

  let foodTop = parseInt(getComputedStyle(food).top),
    foodLeft = parseInt(getComputedStyle(food).left);

  if (popUpGame.classList == "active") {
    if (playerTop <= 0) {
      player.style.top = "initial";
    } else {
      player.style.top = `${playerTop - 25}px`;
      player.className = "player";
      player.classList.add("top");
    }
  }

  if (playerTop === foodTop && playerLeft === foodLeft) {
    calculateScore();
    eatFood();
  }
});

controlsGame[1].addEventListener("click", () => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left);

  let foodTop = parseInt(getComputedStyle(food).top),
    foodLeft = parseInt(getComputedStyle(food).left);

  if (popUpGame.classList == "active") {
    if (playerLeft <= 0) {
      player.style.left = "initial";
    } else {
      player.style.left = `${playerLeft - 25}px`;
      player.className = "player";
      player.classList.add("left");
    }
  }

  if (playerTop === foodTop && playerLeft === foodLeft) {
    calculateScore();
    eatFood();
  }
});

controlsGame[2].addEventListener("click", () => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left),
    playerBottom = parseInt(getComputedStyle(player).bottom);

  let foodTop = parseInt(getComputedStyle(food).top),
    foodLeft = parseInt(getComputedStyle(food).left);

  if (popUpGame.classList == "active") {
    if (playerBottom <= 0) {
      player.style.bottom = "initial";
    } else {
      player.style.top = `${playerTop + 25}px`;
      player.className = "player";
      player.classList.add("bottom");
    }
  }

  if (playerTop === foodTop && playerLeft === foodLeft) {
    calculateScore();
    eatFood();
  }
});

controlsGame[3].addEventListener("click", () => {
  let playerTop = parseInt(getComputedStyle(player).top),
    playerLeft = parseInt(getComputedStyle(player).left),
    playerRight = parseInt(getComputedStyle(player).right);

  let foodTop = parseInt(getComputedStyle(food).top),
    foodLeft = parseInt(getComputedStyle(food).left);

  if (popUpGame.classList == "active") {
    if (playerRight <= 0) {
      player.style.right = "initial";
    } else {
      player.style.left = `${playerLeft + 25}px`;
      player.className = "player";
      player.classList.add("right");
    }
  }

  if (playerTop === foodTop && playerLeft === foodLeft) {
    calculateScore();
    eatFood();
  }
});

// Button Play in Home Page
ButtonPlayGame.addEventListener("click", () => {
  popUpGame.classList.add("active");
});

// Buttons in Settings

// Sound Game On
allSettingsBtn[0].addEventListener("click", () => {
  allSettingsBtn[0].classList.add("selected");
  allSettingsBtn[0].nextElementSibling.classList.remove("selected");
  ButtonSound.firstElementChild.classList.remove("active");
  ButtonSound.lastElementChild.classList.remove("active");

  soundGame.muted = false;
});

// Sound Game Off
allSettingsBtn[1].addEventListener("click", () => {
  allSettingsBtn[1].classList.add("selected");
  allSettingsBtn[1].previousElementSibling.classList.remove("selected");
  ButtonSound.firstElementChild.classList.add("active");
  ButtonSound.lastElementChild.classList.add("active");

  soundGame.muted = true;
});

// Show FPS On
allSettingsBtn[2].addEventListener("click", () => {
  alert("Soon");
});

// Show FPS Off
allSettingsBtn[3].addEventListener("click", () => {
  allSettingsBtn[3].classList.add("selected");
  allSettingsBtn[3].previousElementSibling.classList.remove("selected");
});

// Purple Player
allSettingsBtn[4].addEventListener("click", () => {
  alert("Soon");
});

// Yellow Player
allSettingsBtn[5].addEventListener("click", () => {
  allSettingsBtn[5].classList.add("selected");
  allSettingsBtn[5].previousElementSibling.classList.remove("selected");
});
