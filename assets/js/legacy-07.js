/* Study_Hub Phase 1: extracted original inline script 7. */

async function sendStudyQuestion(){
  const input=document.getElementById("study-ai-input");
  const messages=document.getElementById("study-ai-messages");
  const message=input.value.trim();

  if(!message) return;

  messages.innerHTML += "<p><b>You:</b> " + escapeStudyText(message) + "</p>";
  input.value="";

  const loading=document.createElement("p");
  loading.innerHTML = '🤖 Study AI is thinking... <span class="sh-ai-wave" aria-label="AI is thinking"><i></i><i></i><i></i><i></i><i></i></span>';
  messages.appendChild(loading);
  messages.scrollTop=messages.scrollHeight;

  try{
    const response=await fetch("https://study-hub-topaz-five.vercel.app/api/chat",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message})
    });

    const data=await response.json();
    loading.remove();

    const answer=document.createElement("p");
    answer.textContent="🤖 " + (data.answer || (data.error + ": " + (data.details || "Please try again")));
    messages.appendChild(answer);

  }catch(error){
    loading.textContent="Connection error. Please try again.";
  }

  messages.scrollTop=messages.scrollHeight;
}

function escapeStudyText(text){
  const div=document.createElement("div");
  div.textContent=text;
  return div.innerHTML;
}
