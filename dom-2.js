let button = document.getElementById("btn");
let paragraph = document.getElementById("text");

button.addEventListener("click", () => {
  let newText = document.createElement("span");
  newText.innerText = " Added new text!";
  newText.classList.add("highlight");

  // Append instead of overwrite
  paragraph.appendChild(newText);
});
