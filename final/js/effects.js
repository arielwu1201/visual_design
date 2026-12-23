// 閱讀進度條
const readingProgress = document.createElement("div");
readingProgress.id = "reading-progress";
readingProgress.setAttribute("aria-hidden", "true");
document.body.appendChild(readingProgress);

function updateReadingProgress() {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollHeight > 0
    ? (scrollTop / scrollHeight) * 100
    : 0;

  readingProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateReadingProgress);
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();

// 滑鼠光暈
const cursorGlow = document.createElement("div");

cursorGlow.id = "cursor-glow";
cursorGlow.setAttribute("aria-hidden", "true");
cursorGlow.style.opacity = "0";
document.body.appendChild(cursorGlow);

document.addEventListener("pointermove", (e) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

document.documentElement.addEventListener("pointerleave", () => {
  cursorGlow.style.opacity = "0";
});