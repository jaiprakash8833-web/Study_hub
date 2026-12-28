/* Study_Hub Phase 1: extracted original inline script 2. */

function shHomeSearch() {
 const input = document.getElementById("sh-home-search-input");
 const oldSearch = document.getElementById("sh-search-input");

 if (!input.value.trim()) {
  input.focus();
  return;
 }

 if (oldSearch) {
  oldSearch.value = input.value;
  oldSearch.dispatchEvent(new Event("input", {bubbles:true}));

  document.getElementById("sh-smart-search")
   ?.scrollIntoView({behavior:"smooth",block:"center"});
 } else {
  document.getElementById("classes")
   ?.scrollIntoView({behavior:"smooth"});
 }
}
  