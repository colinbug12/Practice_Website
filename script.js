const button = document.getElementById("myButton");
const heading = document.getElementById("greeting");

button.addEventListener("click", () => {
  heading.textContent = "You clicked the button!";
});
button.addEventListener("click", () => {
  // Toggles the "dark-mode" class on the <body> tag
  document.body.classList.toggle("dark-mode");

  // Updates the heading text based on the active class
  if (document.body.classList.contains("dark-mode")) {
    heading.textContent = "Dark Mode Active";
  } else {
    heading.textContent = "Hello!";
  }
});
