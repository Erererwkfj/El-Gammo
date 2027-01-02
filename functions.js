let PR = -1;
let PW = -1;



const plot1 = {
  img: plot1Img,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};

const plot2 = {
  img: p2wheat,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};

const plot3 = {
  img: p3wheat,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};
const plot4 = {
  img: p4wheat,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};
const plot5 = {
  img: p5wheat,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};
const plot6 = {
  img: p6wheat,
  isGrowing: false,
  eP: -1,
  plotST: "empty",
  crop: null,
  P: -1
};

function harvest(plant) {
  if (plant.name === "wheat") {
    wheat = wheat + Math.floor(Math.random() * (2 * harvP) + 1);
    wheat_seeds = wheat_seeds + Math.floor(Math.random() * (2 * harvP) + 1);
  }
  if (plant.name === "rice") {
    rice = rice + Math.floor(Math.random() * (4 * harvP) + 1);
    rice_seeds = rice_seeds + Math.floor(Math.random() * (2 * harvP) + 1);
  }
  if (plant.name === "sugarcane") {
    const scRare = Math.random();
    let scRareMultiplier = 1 * harvP;
    if (scRare > 0.80) {
      scRareMultiplier = Math.floor(Math.random() * (5) + 1) + 1;
    }
    sugarcane = sugarcane + Math.floor(Math.random() * (4 * harvP * scRareMultiplier) + 1 + scRareMultiplier);
    sugarcane_seeds = sugarcane_seeds + Math.floor(Math.random() * (2 * harvP) + 1);
  }
}

function sell(plant) {
  if (plant.name === "wheat") {
    if (wheat > 0) {
      wheat = wheat - 1;
      coins = coins + 3;
    }
  }
  if (plant.name === "rice") {
    if (rice > 0) {
      rice = rice - 1;
      coins = coins + 2;
    }
  }
  if (plant.name === "sugarcane") {
    if (sugarcane > 0) {
      sugarcane = sugarcane - 1;
      coins = coins + 7;
    }
  }
}

function displayAmount() {
  if (rice_seeds < 0) {
    rice_seeds = 0;
  }
  wheatseeds.textContent = wheat_seeds;
  hwheat.textContent = wheat;
  cions.textContent = coins;
  xpp.textContent = xp;
  hrice.textContent = rice;
  riceseeds.textContent = rice_seeds;
  hsugarcane.textContent = sugarcane;
  sugarcaneseeds.textContent = sugarcane_seeds;

  if (xp >= 50) {
    p2wheat.style.display = "block";
  }
  if (xp >= 100) {
    p3wheat.style.display = "block";
  }
  if (xp >= 500) {
    sellrice.style.display = "block";
    rs.style.display = "block";
    riceseeds.style.display = "block";
    ricename.style.display = "block";
    hrice.style.display = "block";
    pricesp.style.display = "block";
    buyriceseeds.style.display = "block";
    unlockedRice = true;
    p4wheat.style.display = "block";
  }
  if (xp >= 600) {
    p5wheat.style.display = "block";
  }
  if (xp >= 650) {
    p6wheat.style.display = "block";
  }
  if (xp >= 1000) {
    sellsugarcane.style.display = "block";
    scs.style.display = "block";
    sugarcaneseeds.style.display = "block";
    sugarcanename.style.display = "block";
    hsugarcane.style.display = "block";
    psugarcanesp.style.display = "block";
    buysugarcaneseeds.style.display = "block";
    unlockedSugarcane = true;
  }
}



function startPlanting(plot, plant) {
  if (plot.isGrowing) return;

  if (plant.name === "wheat" && wheat_seeds > 0) {
    wheat_seeds = wheat_seeds - 1;
    plot.P = Date.now();
    plot.crop = plant.name;
    plot.isGrowing = true;
    plot.plotST = "progress";
    plot.img.src = plant.stages[0].src;
    displayAmount();

    for (let i = 1; i < plant.stages.length; i++) {
      const stage = plant.stages[i];
      setTimeout(function () {
        plot.img.src = stage.src;
      }, stage.time);
    }
    setTimeout(function () {
      plot.img.src = plant.doneSrc;
      plot.plotST = "done";
    }, plant.duration);
  }

  if (plant.name === "rice" && rice_seeds > 0) {
    rice_seeds = rice_seeds - 1;
    plot.P = Date.now();
    plot.crop = plant.name;
    plot.isGrowing = true;
    plot.plotST = "progress";
    plot.img.src = plant.stages[0].src;
    displayAmount();

    for (let i = 1; i < plant.stages.length; i++) {
      const stage = plant.stages[i];
      setTimeout(function () {
        plot.img.src = stage.src;
      }, stage.time);
    }
    setTimeout(function () {
      plot.img.src = plant.doneSrc;
      plot.plotST = "done";
    }, plant.duration);
  }
   if (plant.name === "sugarcane" && sugarcane_seeds > 0) {
    sugarcane_seeds = sugarcane_seeds - 1;
    plot.P = Date.now();
    plot.crop = plant.name;
    plot.isGrowing = true;
    plot.plotST = "progress";
    plot.img.src = plant.stages[0].src;
    displayAmount();

    for (let i = 1; i < plant.stages.length; i++) {
      const stage = plant.stages[i];
      setTimeout(function () {
        plot.img.src = stage.src;
      }, stage.time);
    }
    setTimeout(function () {
      plot.img.src = plant.doneSrc;
      plot.plotST = "done";
    }, plant.duration);
  }
}

function finHarvest(plot, plant) {
  if (plant.name === "rice") {
    harvest(ricePlant);
    plot.img.src = "plot.png";
    plot.isGrowing = false;
    displayAmount();
    plot.plotST = "empty";
    plot.crop = null;
    plot.P = -1;
    xp = xp + plant.xpReward;
  }
  if (plant.name === "wheat") {
    harvest(wheatPlant);
    plot.img.src = "plot.png";
    plot.isGrowing = false;
    displayAmount();
    plot.plotST = "empty";
    plot.crop = null;
    plot.P = -1;
    xp = xp + plant.xpReward;
  }
  if (plant.name === "sugarcane") {
    harvest(scPlant);
    plot.img.src = "plot.png";
    plot.isGrowing = false;
    displayAmount();
    plot.plotST = "empty";
    plot.crop = null;
    plot.P = -1;
    xp = xp + plant.xpReward;
  }
}

function saveGame() {
  localStorage.setItem("wheat_seeds", wheat_seeds);
  localStorage.setItem("xp", xp);
  localStorage.setItem("wheat", wheat);
  localStorage.setItem("coins", coins);
  localStorage.setItem("harvP", harvP);

  localStorage.setItem("boughtP2", boughtP2);
  localStorage.setItem("boughtP3", boughtP3);
  localStorage.setItem("boughtP4", boughtP4);
  localStorage.setItem("boughtP5", boughtP5);
  localStorage.setItem("boughtP6", boughtP6);

  localStorage.setItem("plot1.P", plot1.P);
  localStorage.setItem("plot2.P", plot2.P);
  localStorage.setItem("plot3.P", plot3.P);
  localStorage.setItem("plot4.P", plot4.P);
  localStorage.setItem("plot5.P", plot5.P);
  localStorage.setItem("plot6.P", plot6.P);

  localStorage.setItem("plot1.crop", plot1.crop);
  localStorage.setItem("plot2.crop", plot2.crop);
  localStorage.setItem("plot3.crop", plot3.crop);
  localStorage.setItem("plot4.crop", plot4.crop);
  localStorage.setItem("plot5.crop", plot5.crop);
  localStorage.setItem("plot6.crop", plot6.crop);

  localStorage.setItem("plot1.isGrowing", plot1.isGrowing);
  localStorage.setItem("plot2.isGrowing", plot2.isGrowing);
  localStorage.setItem("plot3.isGrowing", plot3.isGrowing);
  localStorage.setItem("plot4.isGrowing", plot4.isGrowing);
  localStorage.setItem("plot5.isGrowing", plot5.isGrowing);
  localStorage.setItem("plot6.isGrowing", plot6.isGrowing);

  localStorage.setItem("rice", rice);
  localStorage.setItem("rice_seeds", rice_seeds);
  localStorage.setItem("unlockedRice", unlockedRice);

  localStorage.setItem("sugarcane", sugarcane);
  localStorage.setItem("sugarcane_seeds", sugarcane_seeds);
  localStorage.setItem("unlockedSugarcane", unlockedSugarcane);
}

function oPlant(plot, plant) {
  plot.eP = Date.now() - plot.P;
  const TL = plant.duration - plot.eP;

  if (plot.P >= 0) {
    if (TL <= 0) {
      plot.plotST = "done";
      plot.img.src = plant.doneSrc;
      return;
    }

    plot.plotST = "progress";
    for (let i = 0; i < plant.stages.length; i++) {
      if (plot.eP >= plant.stages[i].time) {
        plot.img.src = plant.stages[i].src;
      }
    }
    for (let j = 0; j < plant.stages.length; j++) {
      const stage = plant.stages[j];
      if (stage.time > plot.eP) {
        setTimeout(function () {
          plot.img.src = stage.src;
        }, stage.time - plot.eP);
      }
    }
    setTimeout(function () {
      plot.img.src = plant.doneSrc;
      plot.plotST = "done";
    }, TL);
  }
}

function restorePlot(plot) {
  if (plot.crop === "wheat") {
    oPlant(plot, wheatPlant);
  } else if (plot.crop === "rice") {
    oPlant(plot, ricePlant);
  } else if (plot.crop === "sugarcane") {
    oPlant(plot, scPlant);
  }
}

function loadNum(key, fallback) {
  const val = localStorage.getItem(key);
  return val !== null ? Number(val) : fallback;
}

function loadBool(key, fallback) {
  const val = localStorage.getItem(key);
  return val !== null ? val === "true" : fallback;
}

function loadStr(key, fallback) {
  const val = localStorage.getItem(key);
  if (val === null || val === "null") return fallback;
  return val;
}

function loadGame() {
  wheat_seeds = loadNum("wheat_seeds", wheat_seeds);
  xp = loadNum("xp", xp);
  wheat = loadNum("wheat", wheat);
  coins = loadNum("coins", coins);
  harvP = loadNum("harvP", harvP);

  rice = loadNum("rice", rice);
  rice_seeds = loadNum("rice_seeds", rice_seeds);

  sugarcane = loadNum("sugarcane", sugarcane);
  sugarcane_seeds = loadNum("sugarcane_seeds", sugarcane_seeds);

  plot1.P = loadNum("plot1.P", plot1.P);
  plot2.P = loadNum("plot2.P", plot2.P);
  plot3.P = loadNum("plot3.P", plot3.P);
  plot4.P = loadNum("plot4.P", plot4.P);
  plot5.P = loadNum("plot5.P", plot5.P);
  plot6.P = loadNum("plot6.P", plot6.P);

  plot1.crop = loadStr("plot1.crop", null);
  plot2.crop = loadStr("plot2.crop", null);
  plot3.crop = loadStr("plot3.crop", null);
  plot4.crop = loadStr("plot4.crop", null);
  plot5.crop = loadStr("plot5.crop", null);
  plot6.crop = loadStr("plot6.crop", null);

  plot1.isGrowing = loadBool("plot1.isGrowing", false);
  plot2.isGrowing = loadBool("plot2.isGrowing", false);
  plot3.isGrowing = loadBool("plot3.isGrowing", false);
  plot4.isGrowing = loadBool("plot4.isGrowing", false);
  plot5.isGrowing = loadBool("plot5.isGrowing", false);
  plot6.isGrowing = loadBool("plot6.isGrowing", false);

  boughtP2 = loadBool("boughtP2", boughtP2);
  boughtP3 = loadBool("boughtP3", boughtP3);
  boughtP4 = loadBool("boughtP4", boughtP4);
  boughtP5 = loadBool("boughtP5", boughtP5);
  boughtP6 = loadBool("boughtP6", boughtP6);
  unlockedRice = loadBool("unlockedRice", unlockedRice);
  unlockedSugarcane = loadBool("unlockedSugarcane", unlockedSugarcane);

  restorePlot(plot1);
  restorePlot(plot2);
  restorePlot(plot3);
  restorePlot(plot4);
  restorePlot(plot5);
  restorePlot(plot6);

  displayAmount();
}
// end of functions.js
