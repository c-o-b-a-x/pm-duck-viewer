import { DuckViewer } from "./duck_viewer.js";
const viewer = new DuckViewer(document.getElementById("ThreeDuck"));
const STAT_MULTIPLIER = 10;
let activeDuck;
const duckSelect = document.getElementById("duckselect");
fetch("https://api.ducks.ects-cmp.com/ducks")
  .then((resp) => resp.json())
  .then((data) => {
    for (let d of data) {
      const option = document.createElement("option");
      option.innerHTML = `
                        ${d.name} (${d.assembler})
                        `;
      option.value = d._id;
      option.duck = d;
      duckSelect.append(option);
    }
  });
duckSelect.addEventListener("change", function () {
  //console.log(this.value);
  activeDuck = duckSelect.options[duckSelect.selectedIndex];
  console.log(activeDuck.duck);
  loadDuck(activeDuck.duck);
});
async function loadDuck(duck) {
  document.getElementById("ThreeDuck").classList.add("waiting");
  const duckimg = document.getElementById("loading_img");
  duckimg.src = "./images/Microwave_Duck.gif";
  duckimg.classList.add("microwave");
  let stat_labels = ["strength", "focus", "health", "intelligence", "kindness"];
  let row_labels = ["name", "assembler", "adjectives", "bio"];
  for (let stat of stat_labels) {
    let elem = document.getElementById(`${stat}_bar`);
    displayStat(elem, duck.stats[stat]);
  }
  for (let row of row_labels) {
    let elem = document.getElementById(`${row}_row`);
    displayAttribute(elem, duck[row]);
  }
  await viewer.showDuck(duck);
  document.getElementById("ThreeDuck").classList.remove("waiting");
}
function displayStat(element, value) {
  element.querySelector(".progress-bar").style =
    `width:${value * STAT_MULTIPLIER}%`;
  element.querySelector(".stat-val-span").innerHTML = value;
}
function displayAttribute(element, value) {
  element.querySelector(".stat-val-span").innerHTML = value;
}
