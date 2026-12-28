/* Study_Hub Phase 1: extracted original inline script 10. */

(function(){

  const STORAGE_KEY = "study_hub_saved_bookmarks_v1";

  const notesBox = document.getElementById("notes");
  const panel = document.getElementById("sh-bookmark-panel");
  const list = document.getElementById("sh-bookmark-list");

  if(!notesBox || !panel || !list) return;

  function getBookmarks(){
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch(error) {
      return [];
    }
  }

  function saveBookmarks(items){
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch(error) {
      alert("Bookmarks save nahi ho paaye. Browser storage check karein.");
      return false;
    }
  }

  function showBookmarks(){

    const items = getBookmarks();
    list.innerHTML = "";

    if(items.length === 0){
      list.textContent = "Abhi koi Note save nahi hai.";
      return;
    }

    items.forEach((item,index)=>{

      const row = document.createElement("div");
      row.className = "sh-bookmark-item";

      const info = document.createElement("div");

      const title = document.createElement("strong");
      title.textContent = item.title;

      const details = document.createElement("div");
      details.style.color = "#A8BDCC";
      details.style.fontSize = "12px";
      details.textContent = item.cls + " • " + item.subject;

      info.appendChild(title);
      info.appendChild(details);

      const actions = document.createElement("div");

      const open = document.createElement("button");
      open.textContent = "Open";
      open.addEventListener("click",()=>{
        currentClass = item.cls;
        currentSubject = item.subject;
        render();
        panel.style.display = "none";

        setTimeout(()=>{
          notesBox.scrollIntoView({
            behavior:"smooth",
            block:"start"
          });
        },100);
      });

      const remove = document.createElement("button");
      remove.textContent = "✕";
      remove.style.marginLeft = "5px";
      remove.addEventListener("click",()=>{
        const updated = getBookmarks();
        updated.splice(index,1);
        if(saveBookmarks(updated)){
          showBookmarks();
          decorateNotes();
        }
      });

      actions.appendChild(open);
      actions.appendChild(remove);

      row.appendChild(info);
      row.appendChild(actions);
      list.appendChild(row);

    });
  }

  function decorateNotes(){

    notesBox.querySelectorAll(".topic").forEach(topic=>{

      if(topic.querySelector(".sh-save-note")) return;

      const heading = topic.querySelector("strong, h2, h3");

      if(!heading) return;

      const title = heading.textContent.trim();

      if(!title) return;

      const button = document.createElement("button");
      button.className = "sh-save-note";
      button.type = "button";

      const key = currentClass + "|" + currentSubject + "|" + title;

      const saved = getBookmarks().some(item=>item.key === key);

      button.textContent = saved ? "⭐ Saved" : "☆ Save Bookmark";

      button.addEventListener("click",()=>{

        let items = getBookmarks();

        const existing = items.findIndex(item=>item.key === key);

        if(existing >= 0){
          items.splice(existing,1);
          button.textContent = "☆ Save Bookmark";
        } else {
          items.push({
            key:key,
            title:title,
            cls:currentClass,
            subject:currentSubject
          });
          button.textContent = "⭐ Saved";
        }

        if(saveBookmarks(items)){
          showBookmarks();
        }

      });

      topic.appendChild(button);

    });
  }

  document.getElementById("sh-bookmark-float")
    .addEventListener("click",()=>{
      showBookmarks();
      panel.style.display =
        panel.style.display === "block" ? "none" : "block";
    });

  document.getElementById("sh-bookmark-close")
    .addEventListener("click",()=>{
      panel.style.display = "none";
    });

  const observer = new MutationObserver(()=>{
    decorateNotes();
  });

  observer.observe(notesBox,{
    childList:true,
    subtree:true
  });

  decorateNotes();
  showBookmarks();

})();
