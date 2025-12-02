const firstinput = document.querySelector(".first-input");
const lastinput = document.querySelector(".last-input");
const select = document.querySelector("select");
const num = document.querySelector(".input-num");
const button = document.querySelector("button");
const scoreboard = document.querySelector(".scoreboard");

let arr = [];
let count = 0;

button.addEventListener("click", function () {
  const fullName = firstinput.value + " " + lastinput.value;
  const country = select.value;
  const score = Number(num.value);

  const obj = {
    id: ++count,
    name: fullName,
    country: country,
    score: score,
  };
  arr.push(obj);

  sorting();
  players();

  firstinput.value = "";
  lastinput.value = "";
  select.value = "placeholder";
  num.value = "";
});

function sorting() {
  arr.sort((a, b) => b.score - a.score);
}

function players() {
  scoreboard.innerHTML = "";

  arr.forEach((player) => {
    const name = document.createElement("span");
    name.textContent = player.name;

    const country = document.createElement("span");
    country.textContent = player.country;

    const score = document.createElement("span");
    score.textContent = player.score;

    const deleted = document.createElement("button");
    deleted.textContent = "Delete";

    const plus = document.createElement("button");
    plus.textContent = "+5";

    const minus = document.createElement("button");
    minus.textContent = "-5";

    const scorecard = document.createElement("p");
    scorecard.classList.add("displayscore");
    scorecard.append(name, country, score, deleted, plus, minus);

    deleted.addEventListener("click", function () {
      arr = arr.filter((p) => p.id !== player.id);
      players();
    });

    plus.addEventListener("click", function () {
      player.score += 5;
      sorting();
      players();
    });

    minus.addEventListener("click", function () {
      if (player.score < 5) {
        alert("Value is less than 5");
      } 
      else {
        player.score = Math.max(0, player.score - 5);
      }
      sorting();
      players();
    });

    scoreboard.append(scorecard);
  });
}
