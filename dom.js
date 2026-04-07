const button = document.getElementById("changeBtn");
const paragraph = document.getElementById("message");

button.addEventListener("click", function () {
    paragraph.textContent = "Button was clicked!";
    paragraph.style.color = "blue";
});