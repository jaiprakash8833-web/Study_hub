/* Study_Hub Phase 1: extracted original inline script 5. */

(function(){

  const searchInput =
    document.getElementById("sh-search-input");

  const resultsBox =
    document.getElementById("sh-search-results");

  if(!searchInput || !resultsBox) return;

  function searchStudyHub(){

    const query =
      searchInput.value.trim().toLowerCase();

    resultsBox.innerHTML = "";

    if(query.length < 2){
      resultsBox.innerHTML =
        '<div class="sh-search-empty">Type at least 2 letters to search.</div>';
      return;
    }

    const results = [];

    Object.keys(data).forEach(className => {

      Object.keys(data[className]).forEach(subjectName => {

        data[className][subjectName].forEach(note => {

          const title = String(note[0]);
          const description = String(note[1]);

          if(
            title.toLowerCase().includes(query) ||
            description.toLowerCase().includes(query)
          ){

            results.push({
              className,
              subjectName,
              title,
              description
            });

          }

        });

      });

    });

    if(results.length === 0){
      resultsBox.innerHTML =
        '<div class="sh-search-empty">No matching notes found. Try another keyword.</div>';
      return;
    }

    resultsBox.innerHTML =
      '<p>Found ' + results.length + ' result(s)</p>';

    results.slice(0,30).forEach((item,index) => {

      const button = document.createElement("button");
      button.className = "sh-search-result";

      const title = document.createElement("strong");
      title.textContent = item.title;

      const info = document.createElement("small");
      info.textContent =
        item.className + " • " + item.subjectName;

      button.appendChild(title);
      button.appendChild(info);

      button.addEventListener("click", function(){

        currentClass = item.className;
        currentSubject = item.subjectName;

        render();

        const notes = document.getElementById("notes");

        if(notes){
          notes.scrollIntoView({
            behavior:"smooth",
            block:"start"
          });
        }

      });

      resultsBox.appendChild(button);

    });

    if(results.length > 30){
      const more = document.createElement("div");
      more.className = "sh-search-empty";
      more.textContent =
        "Showing first 30 results. Try a more specific keyword.";
      resultsBox.appendChild(more);
    }

  }

  searchInput.addEventListener("input", searchStudyHub);

})();
