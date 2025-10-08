const button = document.getElementById("crazyButton");
const messsage = document.getElementById("message");

button.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 80);
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
});

button.addEventListener("click", () => {
    message.textContent = "You did it!";
    button.style.display = "none";

    document.body.style.background = "linear-gradient(135deg, #00c6ff, #0072ff)";
});