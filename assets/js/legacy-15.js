/* Study_Hub Phase 1: extracted original inline script 15. */

if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./study-hub-sw.js")
      .then(function () {
        console.log("Study_Hub Offline Mode Ready!");
      })
      .catch(function (error) {
        console.log("Service Worker Error:", error);
      });
  });
}
