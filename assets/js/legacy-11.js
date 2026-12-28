/* Study_Hub Phase 1: extracted original inline script 11. */

(function(){
  const KEY="study_hub_recent_notes_v1";
  const panel=document.getElementById("sh-recent-panel");
  const list=document.getElementById("sh-recent-list");

  function getHistory(){
    try{
      return JSON.parse(localStorage.getItem(KEY)||"[]");
    }catch(e){
      return [];
    }
  }

  function saveHistory(){
    const heading=document.getElementById("heading");
    if(!heading)return;

    const entry={
      className:currentClass,
      subject:currentSubject,
      title:heading.textContent,
      time:Date.now()
    };

    let history=getHistory();
    history=history.filter(x=>
      !(x.className===entry.className &&
        x.subject===entry.subject)
    );

    history.unshift(entry);
    localStorage.setItem(KEY,JSON.stringify(history.slice(0,15)));
    showHistory();
  }

  function showHistory(){
    const history=getHistory();

    if(!history.length){
      list.innerHTML="<p>Abhi koi notes viewed nahi kiye gaye.</p>";
      return;
    }

    list.innerHTML=history.map((item,index)=>`
      <div class="sh-recent-item">
        <strong>${item.title}</strong>
        <p>${new Date(item.time).toLocaleString()}</p>
        <button data-open="${index}">Open Notes</button>
      </div>
    `).join("");

    list.querySelectorAll("[data-open]").forEach(btn=>{
      btn.onclick=()=>{
        const item=getHistory()[Number(btn.dataset.open)];
        if(!item)return;

        currentClass=item.className;
        currentSubject=item.subject;
        render();
        panel.style.display="none";
        document.getElementById("notes").scrollIntoView({
          behavior:"smooth"
        });
      };
    });
  }

  document.getElementById("sh-recent-btn").onclick=()=>{
    showHistory();
    panel.style.display="block";
  };

  document.getElementById("sh-recent-close").onclick=()=>{
    panel.style.display="none";
  };

  document.getElementById("sh-recent-clear").onclick=()=>{
    if(confirm("Clear all recently viewed history?")){
      localStorage.removeItem(KEY);
      showHistory();
    }
  };

  const notes=document.getElementById("notes");
  const observer=new MutationObserver(()=>{
    saveHistory();
  });

  observer.observe(notes,{
    childList:true,
    subtree:true
  });

  saveHistory();
})();
