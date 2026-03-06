let userInput = document.getElementById("userInput");
let saveNameBtn = document.getElementById("saveNameBtn");
let removeNameBtn = document.getElementById("removeNameBtn");
let clearDataBtn = document.getElementById("clearDataBtn");
let toggleModeBtn = document.getElementById("toggleModeBtn");
let nameDisplay = document.getElementById("nameDisplay");

let name = JSON.parse(localStorage.getItem("name")) || "";
let mode = JSON.parse(localStorage.getItem("mode")) || "light";

// functions
function updateDisplay(name) {
  nameDisplay.innerText = `Your Name : ${name}`;
}
function storeName(name) {
  localStorage.setItem("name", JSON.stringify(name));
}

function storeMode(mode) {
  localStorage.setItem("mode", JSON.stringify(mode));
}

// adding events

saveNameBtn.addEventListener("click", () => {
  name = userInput.value;
  storeName(name);
  updateDisplay(name);
});
removeNameBtn.addEventListener("click", () => {
  name = "";
  storeName(name);
  updateDisplay(name);
});

// clearing data
clearDataBtn.addEventListener("click", () => {
  name = "";
  localStorage.removeItem("name");
  updateDisplay(name);
});

// Dark Mode
toggleModeBtn.addEventListener("click", () => {
  if (mode === "dark") {
    mode = "light";
    document.body.classList.remove("dark");
    storeMode(mode);
  } else {
    mode = "dark";
    document.body.classList.add(mode);
    storeMode(mode);
  }
});

// initial setup
if (mode === "dark") {
  document.body.classList.add("dark");
}
updateDisplay(name);
