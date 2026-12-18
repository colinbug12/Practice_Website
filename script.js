const button = document.getElementById("myButton");
const heading = document.getElementById("greeting");

button.addEventListener("click", () => {
  heading.textContent = "You clicked the button!";
});
