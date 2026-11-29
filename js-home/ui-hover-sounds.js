const hoverSound = new Audio("assets/sounds/ui-hover/ui-hover.mp3");
hoverSound.volume = 0.5;

// เลือกปุ่มทั้ง 3 ปุ่มในหน้า HOME
const homeButtons = document.querySelectorAll("#ui-home button");

homeButtons.forEach((button) => {

    button.addEventListener("mouseenter", () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(() => { });
    });

});