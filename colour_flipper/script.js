const btn = document.getElementById("flipBtn");
const colourValue = document.getElementById("colourValue");

function randomColour() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return "#" + hex.padStart(6, "0");
}

btn.addEventListener("click", () => {
  const newColour = randomColour();
  document.body.style.backgroundColor = newColour;
  colourValue.textContent = newColour;
});
