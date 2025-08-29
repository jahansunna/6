
const lifeNumber = document.getElementById("life-number");
const lifes = document.querySelectorAll(".life");
let lifeCount = 0;
lifes.forEach(life => {
  life.addEventListener("click", () => {
    lifeCount++;
    lifeNumber.textContent = lifeCount;
  });
});


const countNumber = document.getElementById("count-number");
const copyBtns = document.querySelectorAll(".copy-btn");
let copyNum = 0;
copyBtns.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const copyTags = card.querySelectorAll(".copy-info h1");
    const copyText = copyTags[1].innerText; // hotline number
    navigator.clipboard.writeText(copyText).then(() => {
      alert("Number Copied: " + copyText);
      copyNum++;
      countNumber.textContent = copyNum;
    });
  });
});


let countCoin = document.getElementById("count-coin");
let coins = parseInt(countCoin.textContent);
const callBtns = document.querySelectorAll(".call-btn");
const callHistory = document.getElementById("call-history");

callBtns.forEach(callBtn => {
  callBtn.addEventListener("click", () => {
    if (coins >= 20) {
      const callCard = callBtn.closest(".card");
      const serviceName = callCard.querySelector(".service-name").textContent;
      const serviceNumber = callCard.querySelector(".service-number").textContent;

      alert(`Calling ${serviceName} : ${serviceNumber}`);
      coins -= 20;
      countCoin.textContent = coins;

      const newCard = document.createElement("div");
      newCard.className = "flex justify-between items-center bg-gray-100 p-2 rounded";
      const time = new Date().toLocaleTimeString();
      newCard.innerHTML = `
        <div>
          <h1 class="font-semibold">${serviceName}</h1>
          <p>${serviceNumber}</p>
        </div>
        <span class="text-sm">${time}</span>
      `;
      callHistory.appendChild(newCard);
    } else {
      alert("You do not have enough coin!");
    }
  });
});

document.getElementById("button-clear").addEventListener("click", () => {
  callHistory.innerHTML = "";
});
 