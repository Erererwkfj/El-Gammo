let PR = -1
let PW = -1
const plot1 = {
  img: plot1Img,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
  ePW: -1,
  ePR: -1,
  PR: -1,
  progW: false,
  progR: false
};
const plot2 = {
  img: p2wheat,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
  ePW: -1,
  PR: -1,
  ePR: -1,
  progW: false,
  progR: false
};
const plot3 = {
  img: p3wheat,
  isGrowing: false,
  PW: -1,
  plotST: "empty",
  ePW: -1,
  PR: -1,
  ePR: -1,
  progW: false,
  progR: false

};
function finishHarvestW(plot) {
  harvestWheat();
  plot.img.src = "plot.png";
  plot.isGrowing = false;
  displayAmount();
          plot.plotST = "empty"
  plot.PW = -1;
  plot.progW = false
}
function finishHarvestR(plot) {
  harvestRice();
  plot.img.src = "plot.png";
  plot.isGrowing = false;
  displayAmount();
          plot.plotST = "empty"
  plot.PR = -1;
    plot.progR = false
}
function startPlantingW(plot) {
  if (plot.isGrowing) return;
  if (wheat_seeds > 0) {
    plot.PR = -1
    plot.progW = true;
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
function startPlantingR(plot) {
  if (plot.isGrowing) return;
  if (rice_seeds > 0) {
    plot.PW = -1
    plot.progR = true;
    plot.isGrowing = true;
    plot.PR = Date.now();
            plot.plotST = "progress"
    rice_seeds = rice_seeds - (Math.floor(Math.random() * 3) + 1);
    displayAmount();
    plot.img.src = "rice1.png";

    setTimeout(function () {
      plot.img.src = "rice2.png";
    }, 8500);

    setTimeout(function () {
      plot.img.src = "rice3.png";
    }, 17000);
    setTimeout(function () {
      plot.img.src = "rice4.png";
    }, 25500);

    setTimeout(function () {
      plot.img.src = "rice5.png";
    }, 34000);
  

    setTimeout(function () {
      plot.img.src = "ricefin.png";
              plot.plotST = "done"
    }, 42500);
  }
}
function harvestWheat() {
          wheat = wheat + Math.floor(Math.random() * (3 * harvP)) + 1;
          wheat_seeds = wheat_seeds + Math.floor(Math.random() * (5 * harvP)) + 1;
          xp = xp + 5
          hwheat.textContent = wheat
          xpp.textContent = xp
}
function harvestRice() {
          rice = rice + Math.floor(Math.random() * (8 * harvP)) + 1;
          wheat_seeds = rice_seeds + Math.floor(Math.random() * (26 * harvP)) + 1;
          xp = xp + 7
          hrice.textContent = rice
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
function plantRice() {
       startPlantingR(plot1)
}
function plantRice2() {
       startPlantingR(plot2)
}
function plantRice3() {
       startPlantingR(plot3)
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


function harvestRice1() {
  finishHarvestR(plot1);
}
function harvestRice2() {
  finishHarvestR(plot2);
}
function harvestRice3() {
  finishHarvestR(plot3);
}
      function displayAmount() {
        if (rice_seeds < 0) {
          rice_seeds = 0
        }
          wheatseeds.textContent = wheat_seeds
          hwheat.textContent = wheat
          cions.textContent = coins
          xpp.textContent = xp
          hrice.textContent = rice
        riceseeds.textContent = rice_seeds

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
            unlockedRice = true

          }
        

      }
      function sell_Wheat () {
        if (wheat > 0) {
          wheat = wheat - 1
        coins = coins + 3
        displayAmount();
                  
        }
        
      }
function sell_Rice () {
        if (rice > 0) {
          rice = rice - 1
        coins = coins + 2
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

  localStorage.setItem("plot1.PR", plot1.PR);
  localStorage.setItem("plot2.PR", plot2.PR);
  localStorage.setItem("plot3.PR", plot3.PR);


  localStorage.setItem("plot1.progW", plot1.progW);
  localStorage.setItem("plot2.progW", plot2.progW);
  localStorage.setItem("plot3.progW", plot3.progW);
  localStorage.setItem("plot1.progR", plot1.progR);
  localStorage.setItem("plot2.progR", plot2.progR);
  localStorage.setItem("plot3.progR", plot3.progR);
  
 
          
  localStorage.setItem("plot1.isGrowing", plot1.isGrowing);
  localStorage.setItem("plot2.isGrowing", plot2.isGrowing);
  localStorage.setItem("plot3.isGrowing", plot3.isGrowing);

  localStorage.setItem("rice", rice);
  localStorage.setItem("rice_seeds", rice_seeds);
  localStorage.setItem("unlockedRice", unlockedRice);

  

}

function oPW(plot) {
          plot.ePW = Date.now() - plot.PW
          if (plot.PW > 0) {
                    plot.isGrowing = true
          }
          if (plot.PW < 0) {
            plot.isGrowing = false;
            plot.plotST = "empty";
            plot.progW = false;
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
function oPR(plot) {
          plot.ePR = Date.now() - plot.PR
          if (plot.PR > 0) {
                    plot.isGrowing = true
          }
          if (plot.PR < 0) {
            plot.isGrowing = false;
            plot.plotST = "empty";
            plot.progR = false;
            return;
}
          if (plot.ePR < 42500 && plot.ePR > 34000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "rice5.png";
                    setTimeout(function () {
                    plot.img.src = "ricefin.png"
                    plot.plotST = "done"
                    }, 42500 - plot.ePR);
                    
          }
          if (plot.ePR < 34000 && plot.ePR > 25500 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "rice4.png";
                    setTimeout(function () {
                    plot.img.src = "rice5.png";
                    }, 34000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "ricefin.png"
                    plot.plotST = "done"
                    }, 42500 - plot.ePR);
                    
          }
          
          if (plot.ePR < 25500 && plot.ePR > 17000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "rice3.png";
                    setTimeout(function () {
                    plot.img.src = "rice4.png";
                    }, 25500 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice5.png";
                    }, 34000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "ricefin.png"
                    plot.plotST = "done"
                    }, 42500 - plot.ePR);
                    
          }
  if (plot.ePR < 17000 && plot.ePR > 8000 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "rice2.png";
                    setTimeout(function () {
                    plot.img.src = "rice3.png";
                    }, 17000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice4.png";
                    }, 25500 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice5.png";
                    }, 34000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "ricefin.png"
                    plot.plotST = "done"
                    }, 42500 - plot.ePR);
                    
          }
    if (plot.ePR < 8000 && plot.ePR > 0 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "progress"
                    plot.img.src = "rice1.png";
                    setTimeout(function () {
                    plot.img.src = "rice2.png";
                    }, 8000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice3.png";
                    }, 17000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice4.png";
                    }, 25500 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "rice5.png";
                    }, 34000 - plot.ePR);
                    setTimeout(function () {
                    plot.img.src = "ricefin.png"
                    plot.plotST = "done"
                    }, 42500 - plot.ePR);
                    
          }
          if (plot.ePR >= 42500 && plot.isGrowing === true) {
                    plot.isGrowing = true
                    plot.plotST = "done"
                    plot.img.src = "ricefin.png";
                    
                    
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
function oPRone() {
          oPR(plot1);
}
function oPRtwo() {
          oPR(plot2);
}
function oPRthree() {
          oPR(plot3);
}

function loadNum(key, fallback) {
  const val = localStorage.getItem(key);
  return val !== null ? Number(val) : fallback;
}

function loadBool(key, fallback) {
  const val = localStorage.getItem(key);
  return val !== null ? val === "true" : fallback;
}
function loadGame() {
  wheat_seeds = loadNum("wheat_seeds", wheat_seeds);
  xp = loadNum("xp", xp);
  wheat = loadNum("wheat", wheat);
  coins = loadNum("coins", coins);
  harvP = loadNum("harvP", harvP);

  rice = loadNum("rice", rice);
  rice_seeds = loadNum("rice_seeds", rice_seeds);

  plot1.PW = loadNum("plot1.PW", plot1.PW);
  plot2.PW = loadNum("plot2.PW", plot2.PW);
  plot3.PW = loadNum("plot3.PW", plot3.PW);

  plot1.PR = loadNum("plot1.PR", plot1.PR);
  plot2.PR = loadNum("plot2.PR", plot2.PR);
  plot3.PR = loadNum("plot3.PR", plot3.PR);

   plot1.progW = loadBool("plot1.progW", plot1.progW);
  plot2.progW = loadBool("plot2.progW", plot2.progW);
  plot3.progW = loadBool("plot3.progW", plot3.progW);
     plot1.progR = loadBool("plot1.progR", plot1.progR);
  plot2.progR = loadBool("plot2.progR", plot2.progR);
  plot3.progR = loadBool("plot3.progR", plot3.progR);

  boughtP2 = loadBool("boughtP2", boughtP2);
  boughtP3 = loadBool("boughtP3", boughtP3);
  unlockedRice = loadBool("unlockedRice", unlockedRice);

  oPW(plot1);
  oPW(plot2);
  oPW(plot3);
  oPR(plot1);
  oPR(plot2);
  oPR(plot3);
  displayAmount();
}


