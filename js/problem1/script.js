btn = document.getElementById("toggleButton");
body = document.querySelector("body");
let currentTheme = "light"; 
btn.addEventListener("click", function() {
 if (currentTheme === "light") {
    body.classList.remove("light");
    body.classList.add("dark");
    currentTheme = "dark";
 } else {
    body.classList.remove("dark");
    body.classList.add("light");
    currentTheme = "light";
 }
});