/* Study_Hub Phase 1: extracted original inline script 14. */

(function(){
  const notes=document.getElementById("notes");

  function addCopyButtons(){
    notes.querySelectorAll(".topic").forEach(topic=>{
      if(topic.querySelector(".sh-copy-btn"))return;

      const btn=document.createElement("button");
      btn.className="sh-copy-btn";
      btn.textContent="📋 Copy Notes";

      btn.onclick=async()=>{
        const clone=topic.cloneNode(true);
        clone.querySelectorAll("button").forEach(b=>b.remove());

        const text=clone.innerText.trim();

        try{
          await navigator.clipboard.writeText(text);
          btn.textContent="✅ Copied!";
        }catch(error){
          const area=document.createElement("textarea");
          area.value=text;
          document.body.appendChild(area);
          area.select();
          const copied=document.execCommand("copy");
          area.remove();
          btn.textContent=copied?"✅ Copied!":"❌ Copy Failed";
        }

        setTimeout(()=>{
          btn.textContent="📋 Copy Notes";
        },2000);
      };

      topic.appendChild(btn);
    });
  }

  const observer=new MutationObserver(addCopyButtons);

  observer.observe(notes,{
    childList:true,
    subtree:true
  });

  addCopyButtons();
})();
