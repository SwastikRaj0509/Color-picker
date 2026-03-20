let picker = document.getElementById("colorPicker");
let code = document.getElementById("colorCode");

// Update color code and background
picker.addEventListener("input", () => {
    let color = picker.value;
    code.innerText = color;
    document.body.style.background = color;
});

function copyColor() {
    let text = code.innerText;
    navigator.clipboard.writeText(text);
    alert("Copied: " + text);
}