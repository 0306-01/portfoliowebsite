console.log("JS file loaded");

window.addEventListener("DOMContentLoaded", () => {
  const rose = document.getElementById("rose");

  console.log("rose element:", rose);

  if (!rose) {
    console.log("ERROR: rose not found. Check id='rose'");
    return;
  }

  let angle = 0;

  setInterval(() => {
    angle += 1;
    rose.style.transform = "rotate(" + angle + "deg)";
  }, 16);
});
