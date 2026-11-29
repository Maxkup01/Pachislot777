
const bootScreen = document.getElementById("boot-screen");
const bootText = document.getElementById("boot-text");
const bootStart = document.getElementById("boot-start");

bootStart.addEventListener("click", () => {

    // ป้องกันการกดซ้ำ
    bootStart.disabled = true;
    

    // ซ่อนปุ่ม START
    bootStart.classList.add("fade-out");

    // รอให้ตัวอักษรหาย แล้วค่อย Fade Out พื้นหลังดำ
    setTimeout(() => {
        bootScreen.classList.add("boot-hidden");
    }, 1500);

    // รอให้ Fade Out เสร็จ
    setTimeout(() => {
        bootScreen.style.display = "none";
    }, 2500);

});
