const btn = document.getElementById("btn");
const colorCode = document.getElementById("colorCode");

btn.addEventListener("click", changeColor);

function changeColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let color = `rgb(${r}, ${g}, ${b})`;

    document.body.style.backgroundColor = color;
    colorCode.innerText = color;
}