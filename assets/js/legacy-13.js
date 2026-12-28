/* Study_Hub Phase 1: extracted original inline script 13. */

(function(){
  const KEY="study_hub_font_size";
  const notes=document.getElementById("notes");
  let size=Number(localStorage.getItem(KEY))||16;

  function applySize(){
    notes.querySelectorAll(".topic").forEach(topic=>{
      topic.querySelectorAll("p,li").forEach(el=>{
        el.style.fontSize=size+"px";
      });
    });
    localStorage.setItem(KEY,size);
  }

  document.getElementById("sh-font-plus").onclick=()=>{
    size=Math.min(24,size+1);
    applySize();
  };

  document.getElementById("sh-font-minus").onclick=()=>{
    size=Math.max(12,size-1);
    applySize();
  };

  document.getElementById("sh-font-reset").onclick=()=>{
    size=16;
    applySize();
  };

  new MutationObserver(applySize).observe(notes,{
    childList:true,
    subtree:true
  });

  applySize();
})();
