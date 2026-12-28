/* Study_Hub Phase 1: extracted original inline script 4. */

function shHomeChooseClass(className) {
  document.querySelectorAll("#sh-home .sh-class-button")
    .forEach(button => {
      const active = button.dataset.class === className;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });

  document.querySelectorAll("#classes .class-btn")
    .forEach(button => {
      if (button.dataset.class === className) {
        button.click();
      }
    });

  document.getElementById("classes")
    ?.scrollIntoView({behavior:"smooth", block:"start"});
}

function shToggleHomeMenu() {
  document.getElementById("sh-home-nav")
    ?.classList.toggle("mobile-open");
}

function shToggleHomeTheme() {
  document.getElementById("sh-home")
    ?.classList.toggle("sh-light");
}
