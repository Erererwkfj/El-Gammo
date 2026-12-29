const wheatseeds = document.getElementById("wheatseeds")
wheatseeds.textContent = "3"
const pwheat = document.getElementById("pwheat")
const p2wheat = document.getElementById("p2wheat")
const p3wheat = document.getElementById("p3wheat")
const hwheat = document.getElementById("hwheat")
hwheat.textContent = "0"
const xpp = document.getElementById("xpp")

const cions = document.getElementById("cions")
let wheat_seeds = 3
let xp = 0
let wheat = 0
let coins = 0
const plot1Img = document.getElementById("pwheat")
let harvP = 1
let isGrowingP1 = false
let plot1ST = "empty"
let isGrowingP2 = false
let isGrowingP3 = false
let plot2ST = "empty"
let boughtP2 = false
let plot3ST = "empty"
let boughtP3 = false

function saveGame() {
  localStorage.setItem("wheat_seeds", wheat_seeds);
  localStorage.setItem("xp", xp);
  localStorage.setItem("wheat", wheat);
  localStorage.setItem("coins", coins);
  localStorage.setItem("harvP", harvP);
  localStorage.setItem("boughtP2", boughtP2);
    localStorage.setItem("boughtP3", boughtP3);
}
function loadGame() {
  const savedWheatSeeds = localStorage.getItem("wheat_seeds");
  if (savedWheatSeeds !== null) {
    wheat_seeds = Number(savedWheatSeeds);
  }
  const savedXP = localStorage.getItem("xp");
  if (savedXP !== null) {
    xp = Number(savedXP);
  }
  const savedWheat = localStorage.getItem("wheat");
  if (savedWheat !== null) {
    wheat = Number(savedWheat);
  }
  const savedCoins = localStorage.getItem("coins");
  if (savedCoins !== null) {
    coins = Number(savedCoins);
  }
  const savedHarvP = localStorage.getItem("harvP");
  if (savedHarvP !== null) {
    harvP = Number(savedHarvP);
  }
  const savedP2 = localStorage.getItem("boughtP2");
  if (savedP2 !== null) {
    boughtP2 = (savedP2 === "true");
  }
  const savedP3 = localStorage.getItem("boughtP3");
  if (savedP3 !== null) {
    boughtP3 = (savedP3 === "true");
  }
  displayAmount();
}


