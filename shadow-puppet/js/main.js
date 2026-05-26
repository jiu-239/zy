/**
 * 显示作品详情 Modal
 * @param {string} title
 * @param {string} imgSrc
 */
function showDetail(title, imgSrc) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalImage").src = imgSrc;
}

/* 可选扩展：滚动时高亮导航 */
window.addEventListener("scroll", () => {
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => link.classList.remove("active"));

    if (window.scrollY > 300) {
        document.querySelector(".nav-link[href='#gallery']").classList.add("active");
    }
});