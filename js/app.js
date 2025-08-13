// 1) Define the required variables used to track the state of the game.

// 2) Store cached element references.

// 3) Upon loading, the game state should be initialized, and a function should
//    be called to render this game state.

// 4) The state of the game should be rendered to the user.

// 5) Handle the game over logic.

// 6) Handle each instance of a player clicking a button with the use of a
//    `handleClick()` function.

// 7) Create reset functionality.

/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/
let gameOver = false;

let tamoState = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0,
};

/*------------------------ Cached Element References ------------------------*/
const boredomStatEl = document.getElementById("boredom-stat");
const hungerStatEl = document.getElementById("hunger-stat");
const sleepinessStatEl = document.getElementById("sleepiness-stat");

const playBtnEl = document.getElementById("play");
const feedBtnEl = document.getElementById("feed");
const sleepBtnEl = document.getElementById("sleep");

const gameMessageEl = document.getElementById("message");
const resetBtnEl = document.getElementById("restart");

/*-------------------------------- Functions --------------------------------*/

const init = () => {
  const timer = setInterval(runGame, 3000);
  console.log("Start game");
};

const updatedStates = () => {
  tamoState.boredom += Math.floor(Math.random() * 4);
  tamoState.hunger += Math.floor(Math.random() * 4);
  tamoState.sleepiness += Math.floor(Math.random() * 4);
};

const render = () => {
  if (gameOver === true) {
    resetBtnEl.classList.remove("hidden");
    gameMessageEl.classList.remove("hidden");
    clearInterval(timer);
    return;
  } else {
    (boredomStatEl.textContent = tamoState.boredom),
      (hungerStatEl.textContent = tamoState.hunger),
      (sleepinessStatEl.textContent = tamoState.sleepiness);
  }
};

const checkGameOver = () => {
  if (
    tamoState.boredom >= 10 ||
    tamoState.hunger >= 10 ||
    tamoState.sleepiness >= 10
  ) {
    return (gameOver = true);
  }
};

const playBtnClick = () => {
  tamoState.boredom = 0;
  render();
};

const feedBtnClick = () => {
  tamoState.hunger = 0;
  render();
};

const sleepBtnClick = () => {
  tamoState.sleepiness = 0;
  render();
};

const runGame = () => {
  updatedStates();
  checkGameOver();
  render();
};

init();

/*----------------------------- Event Listeners -----------------------------*/

playBtnEl.addEventListener("click", () => {
  return playBtnClick();
});

feedBtnEl.addEventListener("click", () => {
  return feedBtnClick();
});

sleepBtnEl.addEventListener("click", () => {
  return sleepBtnClick();
});

resetBtnEl.addEventListener("click", () => {
  tamoState.boredom = 0;
  tamoState.hunger = 0;
  tamoState.sleepiness = 0;
  gameOver = false;
  resetBtnEl.classList.add("hidden");
  gameMessageEl.classList.add("hidden");
  init();
  return;
});
