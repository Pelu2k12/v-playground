//This keeps total count of reward button and number of purples
let count = 0;
let totalCount = document.getElementById("count-total");
let purpleCount = 0;
let totalPurple = document.getElementById("purple-total");

let reward = document.getElementById("reward");
const rewardButton = document.getElementById("reward-button");

function rewardButtonFunc() {
  let purpleValue = Math.ceil(Math.random() * 25);
  count++;
  totalCount.innerHTML = count;

  if (purpleValue === 1) {
    //this keeps tracks how how many purples
    purpleCount++;
    totalPurple.innerHTML = purpleCount;
    //this will determine purple item received
    let purpleItemCalc = Math.ceil(Math.random() * 100);
    if (purpleItemCalc > 0 && purpleItemCalc <= 4) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get a Shadow!`;
    } else if (purpleItemCalc > 4 && purpleItemCalc <= 13) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get Masory Chaps!`;
    } else if (purpleItemCalc > 13 && purpleItemCalc <= 21) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get Masory Body!`;
    } else if (purpleItemCalc > 21 && purpleItemCalc <= 29) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get Masory Mask!`;
    } else if (purpleItemCalc > 29 && purpleItemCalc <= 42) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get Elidinis Ward!`;
    } else if (purpleItemCalc > 42 && purpleItemCalc <= 71) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get LightBearer!`;
    } else if (purpleItemCalc > 71 && purpleItemCalc <= 100) {
      reward.innerHTML = `You rolled a ${purpleItemCalc}, you get a Fang!`;
    }
  } else {
    reward.innerHTML = "Get Rekt!";
  }
}

rewardButton.addEventListener("click", rewardButtonFunc);

//This resets count and rewards

let resetButton = document.getElementById("reset-button");
resetButton.addEventListener("click", function () {
  count = 0;
  totalCount.innerHTML = "0";
  reward.innerHTML = "Reward!";
  purpleCount = 0;
  totalPurple.innerHTML = "0";
});
