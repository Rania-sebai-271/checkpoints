
document.addEventListener("DOMContentLoaded", function() {

    // Select the elements:
    const colorBox = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");

    // Generate a random color:
     function getRandomColor() {
        const colors = ["red", "blue", "green", "yellow", "pink", "purple"];

        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Change the box color when clicking the button:
    button.addEventListener("click", function() {
        colorBox.style.backgroundColor = getRandomColor();
    });
});