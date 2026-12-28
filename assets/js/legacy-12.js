/* Study_Hub Phase 1: extracted original inline script 12. */

(function(){
  const bar=document.getElementById("sh-reading-progress");

  function updateProgress(){
    const doc=document.documentElement;
    const scrollTop=window.scrollY || doc.scrollTop;
    const maxScroll=doc.scrollHeight-window.innerHeight;

    let percent=maxScroll>0
      ? (scrollTop/maxScroll)*100
      : 0;

    percent=Math.min(100,Math.max(0,percent));
    bar.style.width=percent+"%";
  }

  window.addEventListener("scroll",updateProgress,{passive:true});
  window.addEventListener("resize",updateProgress);
  window.addEventListener("load",updateProgress);

  updateProgress();
})();
