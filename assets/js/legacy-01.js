/* Study_Hub Phase 1: extracted original inline script 1. */

let percent = 0;

let loadingTimer = setInterval(function(){
  percent = Math.min(percent + 1, 100);

  document.getElementById("load-percent").textContent =
    percent + "%";

  if(percent >= 100){
    clearInterval(loadingTimer);
  }
},25);

function enterStudyHub(){
  document.getElementById("studyhub-loader").style.display="none";
  }
