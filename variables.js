const wheatseeds = document.getElementById("wheatseeds")
wheatseeds.textContent = "3"
const pwheat = document.getElementById("pwheat")
const p2wheat = document.getElementById("p2wheat")
const p3wheat = document.getElementById("p3wheat")
const p4wheat = document.getElementById("p4wheat")
const p5wheat = document.getElementById("p5wheat")
const p6wheat = document.getElementById("p6wheat")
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
let boughtP4 = false
let boughtP5 = false
let boughtP6 = false

let progW = false
let progR = false

let plantingWheat = true
let plantingRice = false
let unlockedRice = false

let rice = 0
let rice_seeds = 0
const sellrice = document.getElementById("sellrice")
const rs = document.getElementById("rs")
const riceseeds = document.getElementById("riceseeds")
const ricename = document.getElementById("ricename")
const hrice = document.getElementById("hrice")
const pwheatsp = document.getElementById("pwheatsp")
const pricesp = document.getElementById("pricesp")
const buyriceseeds = document.getElementById("buyriceseeds")

let sugarcane = 0;
let sugarcane_seeds = 0;
let unlockedSugarcane = false;
let plantingSugarcane = false;

 const scs = document.getElementById("scs");
const sugarcaneseeds = document.getElementById("sugarcaneseeds");
const sugarcanename = document.getElementById("sugarcanename");
const hsugarcane = document.getElementById("hsugarcane");
 const psugarcanesp = document.getElementById("psugarcanesp");
 const buysugarcaneseeds = document.getElementById("buysugarcaneseeds");
 const sellsugarcane = document.getElementById("sellsugarcane");



const wheatPlant = {
  name: "wheat",
  duration: 15000,
  stages: [
    { time: 0, src: "wheatone.png" },
    { time: 5000, src: "wheat2.png" },
    { time: 10000, src: "wheat3.png" }
  ],
  doneSrc: "wheatfin.png",
  xpReward: 5
};
const scPlant = {
  name: "sugarcane",
  duration: 360000,
  stages: [
    { time: 0, src: "sc1.png" },
    { time: 180000, src: "sc2.png" }
  ],
  doneSrc: "scfin.png",
  xpReward: 14
};
const ricePlant = {
  name: "rice",
  duration: 42500,
  stages: [
    { time: 0, src: "rice1.png" },
    { time: 8500, src: "rice2.png" },
    { time: 17000, src: "rice3.png" },
    { time: 25500, src: "rice4.png" },
    { time: 34000, src: "rice5.png" }
  ],
  doneSrc: "ricefin.png",
  xpReward: 7
};
const sugarcanePlant = scPlant;
// end of variables.js
