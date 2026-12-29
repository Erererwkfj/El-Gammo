function harvestWheat() {
          wheat = wheat + Math.floor(Math.random() * (3 * harvP)) + 1;
          wheat_seeds = wheat_seeds + Math.floor(Math.random() * (5 * harvP)) + 1;
          xp = xp + 5
          hwheat.textContent = wheat
          xpp.textContent = xp
}
function plantWheat() {
        if (isGrowingP1) return;
        
        if (wheat_seeds > 0) {
              isGrowingP1 = true;
              plot1ST = "progress"
              wheat_seeds = wheat_seeds - 1
              displayAmount();
              plot1Img.src = "wheatone.png";
              setTimeout(function () {
                  plot1Img.src = "wheat2.png";
                }, 5000);
              setTimeout(function () {
                  plot1Img.src = "wheat3.png";
                }, 10000);
              setTimeout(function () {
                plot1Img.src = "wheatfin.png"
                plot1ST = "done"
              
              }, 15000);
              
          }
      }
function plantWheat2() {
        if (isGrowingP2) return;
        
        if (wheat_seeds > 0) {
              isGrowingP2 = true;
              plot2ST = "progress"
              wheat_seeds = wheat_seeds - 1
              displayAmount();
              p2wheat.src = "wheatone.png";
              setTimeout(function () {
                  p2wheat.src = "wheat2.png";
                }, 5000);
              setTimeout(function () {
                  p2wheat.src = "wheat3.png";
                }, 10000);
              setTimeout(function () {
                p2wheat.src = "wheatfin.png"
                plot2ST = "done"
              
              }, 15000);
              
          }
      }
function plantWheat3() {
        if (isGrowingP3) return;
        
        if (wheat_seeds > 0) {
              isGrowingP3 = true;
              plot3ST = "progress"
              wheat_seeds = wheat_seeds - 1
              displayAmount();
              p3wheat.src = "wheatone.png";
              setTimeout(function () {
                  p3wheat.src = "wheat2.png";
                }, 5000);
              setTimeout(function () {
                  p3wheat.src = "wheat3.png";
                }, 10000);
              setTimeout(function () {
                p3wheat.src = "wheatfin.png"
                plot3ST = "done"
              
              }, 15000);
              
          }
      }
      function harvestWheat1() {
          harvestWheat();
          plot1Img.src = "plot.png"
          isGrowingP1 = false;
          displayAmount();
      
      }
      function harvestWheat2() {
          harvestWheat();
          p2wheat.src = "plot.png"
          isGrowingP2 = false;
          displayAmount();
      
      }
      function harvestWheat3() {
          harvestWheat();
          p3wheat.src = "plot.png"
          isGrowingP3 = false;
          displayAmount();
      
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
