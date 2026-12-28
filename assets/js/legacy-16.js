/* Study_Hub Phase 1: extracted original inline script 16. */

(function () {
  const clock = document.getElementById("sh-hud-time");

  function updateHUD() {
    if (!clock) return;
    clock.textContent = new Date().toLocaleTimeString();
  }

  updateHUD();
  setInterval(updateHUD, 1000);
})();
