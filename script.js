document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById("hambuger");
    const hamburger = document.getElementById("icon");

    hamburger.addEventListener('click', () => {
        nav.style.display = (nav.style.display === "block") ? "none" : "block";
    });
});
