let PW1 = -1
let PW2 = -1
let PW3 = -1
let PW = -1
const plot1 = {
  img: plot1Img,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
          ePW: -1
};
const plot2 = {
  img: p2wheat,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
          ePW: -1

};
const plot3 = {
  img: p3wheat,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
          ePW: -1

};
function finishHarvestW(plot) {
  harvestWheat();
  plot.img.src = "plot.png";
  plot.isGrowing = false;
  displayAmount();
          plot.plotST = "empty"
  plot.PW = -1;
}
function startPlantingW(plot) {
  if (plot.isGrowing) return;
  if (wheat_seeds > 0) {
    plot.isGrowing = true;
    plot.PW = Date.now();
            plot.plotST = "progress"
    wheat_seeds = wheat_seeds - 1;
    displayAmount();
    plot.img.src = "wheatone.png";

    setTimeout(function () {
      plot.img.src = "wheat2.png";
    }, 5000);

    setTimeout(function () {
      plot.img.src = "wheat3.png";
    }, 10000);

    setTimeout(function () {
      plot.img.src = "wheatfin.png";
              plot.plotST = "done"
    }, 15000);
  }
}
function harvestWheat() {
          wheat = wheat + Math.floor(Math.random() * (3 * harvP)) + 1;
          wheat_seeds = wheat_seeds + Math.floor(Math.random() * (5 * harvP)) + 1;
          xp = xp + 5
          hwheat.textContent = wheat
          xpp.textContent = xp
}
function plantWheat() {
       startPlantingW(plot1)
}
function plantWheat2() {
       startPlantingW(plot2)
      }
function plantWheat3() {
       startPlantingW(plot3)
}
function harvestWheat1() {
  finishHarvestW(plot1);
}

function harvestWheat2() {
  finishHarvestW(plot2);
}

function harvestWheat3() {
  finishHarvestW(plot3);
}
      function displayAmount() {
          wheatseeds.textContent = wheat_seeds
          hwheat.textContent = wheat
          cions.textContent = coins
          xpp.textContent = xp

          if (xp >= 50) {
            p2wheat.style.display = "block";

          }
                          if (xp >= 100) {
            p3wheat.style.display = "block";

          }

      }
      function sell_Wheat () {
        if (wheat > 0) {
          wheat = wheat - 1
        coins = coins + 4
        displayAmount();
                  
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
          
  localStorage.setItem("plot1.PW", plot1.PW);
  localStorage.setItem("plot2.PW", plot2.PW);
  localStorage.setItem("plot3.PW", plot3.PW);
          
  localStorage.setItem("plot1.isGrowing", plot1.isGrowing);
  localStorage.setItem("plot2.isGrowing", plot2.isGrowing);
  localStorage.setItem("plot3.isGrowing", plot3.isGrowing);

}
function oPW(plot) {
          plot.ePW = Date.now() - plot.PW
          if (plot.PW > 0) {
                    plot.isGrowing = true
          }
          if (plot.PW < 0) {
            plot.isGrowing = false;
            plot.plotST = "empty";
            return;
}
          if (plot.ePW < 15000 && plot.ePW > 10000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "wheat3.png";
                    setTimeout(function () {
                    plot.img.src = "wheatfin.png"
                    plot.plotST = "done"
                    }, 15000 - plot.ePW);
                    
          }
          if (plot.ePW < 10000 && plot.ePW > 5000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "wheat2.png";
                    setTimeout(function () {
                    plot.img.src = "wheat3.png";
                    }, 10000 - plot.ePW);
                    setTimeout(function () {
                    plot.img.src = "wheatfin.png"
                    plot.plotST = "done"
                    }, 15000 - plot.ePW);
                    
          }
          
          if (plot.ePW < 5000 && plot.ePW > 0 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "wheatone.png";
                    setTimeout(function () {
                    plot.img.src = "wheat2.png";
                    }, 5000 - plot.ePW);
                    setTimeout(function () {
                    plot.img.src = "wheat3.png";
                    }, 10000 - plot.ePW);
                    setTimeout(function () {
                    plot.img.src = "wheatfin.png"
                    plot.plotST = "done"
                    }, 15000 - plot.ePW);
                    
          }
          if (plot.ePW >= 15000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "done"
                    plot.img.src = "wheatfin.png";
                    
                    
          }
}
function oPWone() {
          oPW(plot1);
}
function oPWtwo() {
          oPW(plot2);
}
function oPWthree() {
          oPW(plot3);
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
          const savedPW1 = localStorage.getItem("plot1.PW");
  if (savedPW1 !== null) {
plot1.PW = Number(savedPW1);
  }
          const savedPW2 = localStorage.getItem("plot2.PW");
  if (savedPW2 !== null) {
    plot2.PW = Number(savedPW2);
  }
          const savedPW3 = localStorage.getItem("plot3.PW");
  if (savedPW3 !== null) {
    plot3.PW = Number(savedPW3);
  }
  const savedP2 = localStorage.getItem("boughtP2");
  if (savedP2 !== null) {
    boughtP2 = (savedP2 === "true");
  }
  const savedP3 = localStorage.getItem("boughtP3");
  if (savedP3 !== null) {
    boughtP3 = (savedP3 === "true");
  }
          oPWone();
          oPWtwo();
          oPWthree();
  displayAmount();
}


