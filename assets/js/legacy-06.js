/* Study_Hub Phase 1: extracted original inline script 6. */

const chapterLibrary = {
 "Class 6": {
  "Science":[{title:"Chapter 1: The Wonderful World of Science",url:"notes/class-6/science/chapter-1.html",kind:"Complete Chapter Notes"},{title:"Chapter 2: Diversity in the Living World",url:"notes/class-6/science/chapter-2.html",kind:"Complete Chapter Notes"},{title:"Chapter 3: Mindful Eating: A Path to a Healthy Body",url:"notes/class-6/science/chapter-3.html",kind:"Complete Chapter Notes"},{title:"Chapter 4: Exploring Magnets",url:"notes/class-6/science/chapter-4.html",kind:"Complete Chapter Notes"},{title:"Chapter 5: Measurement of Length and Motion",url:"notes/class-6/science/chapter-5.html",kind:"Complete Chapter Notes"},{title:"Chapter 6: Materials Around Us",url:"notes/class-6/science/chapter-6.html",kind:"Complete Chapter Notes"},{title:"Chapter 7: Temperature and its Measurement",url:"notes/class-6/science/chapter-7.html",kind:"Complete Chapter Notes"},{title:"Chapter 8: A Journey through States of Water",url:"notes/class-6/science/chapter-8.html",kind:"Complete Chapter Notes"},{title:"Chapter 9: Methods of Separation in Everyday Life",url:"notes/class-6/science/chapter-9.html",kind:"Complete Chapter Notes"},{title:"Chapter 10: Living Creatures: Exploring their Characteristics",url:"notes/class-6/science/chapter-10.html",kind:"Complete Chapter Notes"},{title:"Chapter 11: Nature’s Treasures",url:"notes/class-6/science/chapter-11.html",kind:"Complete Chapter Notes"},{title:"Chapter 12: Beyond Earth",url:"notes/class-6/science/chapter-12.html",kind:"Complete Chapter Notes"}],
  "Mathematics":[{title:"Chapter 1: Patterns in Mathematics",url:"notes/class-6/mathematics/chapter-1.html",kind:"Complete Chapter Notes"},{title:"Chapter 2: Lines and Angles",url:"notes/class-6/mathematics/chapter-2.html",kind:"Complete Chapter Notes"},{title:"Chapter 3: Number Play",url:"notes/class-6/mathematics/chapter-3.html",kind:"Complete Chapter Notes"},{title:"Chapter 4: Data Handling and Presentation",url:"notes/class-6/mathematics/chapter-4.html",kind:"Complete Chapter Notes"},{title:"Chapter 5: Prime Time",url:"notes/class-6/mathematics/chapter-5.html",kind:"Complete Chapter Notes"},{title:"Chapter 6: Perimeter and Area",url:"notes/class-6/mathematics/chapter-6.html",kind:"Complete Chapter Notes"},{title:"Chapter 7: Fractions",url:"notes/class-6/mathematics/chapter-7.html",kind:"Complete Chapter Notes"},{title:"Chapter 8: Playing with Constructions",url:"notes/class-6/mathematics/chapter-8.html",kind:"Complete Chapter Notes"},{title:"Chapter 9: Symmetry",url:"notes/class-6/mathematics/chapter-9.html",kind:"Complete Chapter Notes"},{title:"Chapter 10: The Other Side of Zero",url:"notes/class-6/mathematics/chapter-10.html",kind:"Complete Chapter Notes"}],"English":[{title:"Unit 1: Fables and Folk Tales",url:"notes/class-6/english/unit-1.html",kind:"Unit-wise English Notes"},{title:"Unit 2: Friendship",url:"notes/class-6/english/unit-2.html",kind:"Unit-wise English Notes"},{title:"Unit 3: Nurturing Nature",url:"notes/class-6/english/unit-3.html",kind:"Unit-wise English Notes"},{title:"Unit 4: Sports and Wellness",url:"notes/class-6/english/unit-4.html",kind:"Unit-wise English Notes"},{title:"Unit 5: Culture and Tradition",url:"notes/class-6/english/unit-5.html",kind:"Unit-wise English Notes"}],"Hindi":[],"SST":[{title:"Chapter 1: Locating Places on the Earth",url:"notes/class-6/sst/chapter-1.html",kind:"Detailed Chapter Notes"},{title:"Chapter 2: Oceans and Continents",url:"notes/class-6/sst/chapter-2.html",kind:"Detailed Chapter Notes"},{title:"Chapter 3: Landforms and Life",url:"notes/class-6/sst/chapter-3.html",kind:"Detailed Chapter Notes"},{title:"Chapter 4: Timeline and Sources of History",url:"notes/class-6/sst/chapter-4.html",kind:"Detailed Chapter Notes"},{title:"Chapter 5: India, That Is Bharat",url:"notes/class-6/sst/chapter-5.html",kind:"Detailed Chapter Notes"},{title:"Chapter 6: The Beginnings of Indian Civilisation",url:"notes/class-6/sst/chapter-6.html",kind:"Detailed Chapter Notes"},{title:"Chapter 7: India's Cultural Roots",url:"notes/class-6/sst/chapter-7.html",kind:"Detailed Chapter Notes"},{title:"Chapter 8: Unity in Diversity, or 'Many in the One'",url:"notes/class-6/sst/chapter-8.html",kind:"Detailed Chapter Notes"},{title:"Chapter 9: Family and Community",url:"notes/class-6/sst/chapter-9.html",kind:"Detailed Chapter Notes"},{title:"Chapter 10: Grassroots Democracy — Part 1: Governance",url:"notes/class-6/sst/chapter-10.html",kind:"Detailed Chapter Notes"},{title:"Chapter 11: Grassroots Democracy — Part 2: Local Government in Rural Areas",url:"notes/class-6/sst/chapter-11.html",kind:"Detailed Chapter Notes"},{title:"Chapter 12: Grassroots Democracy — Part 3: Local Government in Urban Areas",url:"notes/class-6/sst/chapter-12.html",kind:"Detailed Chapter Notes"},{title:"Chapter 13: The Value of Work",url:"notes/class-6/sst/chapter-13.html",kind:"Detailed Chapter Notes"},{title:"Chapter 14: Economic Activities Around Us",url:"notes/class-6/sst/chapter-14.html",kind:"Detailed Chapter Notes"}]
 },
 "Class 7":{"Science":[],"Mathematics":[],"English":[],"Hindi":[],"SST":[]},
 "Class 8":{"Science":[],"Mathematics":[],"English":[],"Hindi":[],"SST":[]},
 "Class 9":{
  "Science":[
   {title:"Chapter: The Fundamental Unit of Life",url:"Study_Hub_Cell_Notes_HTML.html",kind:"Complete Detailed Notes"},
   {title:"Cell – Quick Revision",url:"Study_Hub_Cell_Quick_Revision.html",kind:"Quick Revision"},
   {title:"Reproduction – How Life Continues",url:"Reproduction_Quick_Revision.html",kind:"Quick Revision"}
  ],
  "Mathematics":[],"English":[],"Hindi":[],
  "SST":[
   {title:"Chapter 1: Understanding Social Science",url:"Study_Hub_Class_9_SST_Chapter_1.pdf",kind:"PDF Notes"},
   {title:"Chapter 2: Shaping of the Earth's Surface",url:"chapter2.html",kind:"Detailed Notes"},
   {title:"Class 9 SST Revision",url:"CWIX932219868%20(1).pdf",kind:"PDF Revision"}
  ]
 },
 "Class 10":{"Science":[],"Mathematics":[],"English":[],"Hindi":[],"SST":[]}
};
let currentClass="Class 9",currentSubject="Science";
const classes=document.getElementById("classes"),subjects=document.getElementById("subjects");
function render(){
 classes.innerHTML=Object.keys(chapterLibrary).map(c=>`<button class="class-btn ${c===currentClass?'active':''}" data-class="${c}">${c}</button>`).join("");
 classes.querySelectorAll("button").forEach(b=>b.onclick=()=>{currentClass=b.dataset.class;render()});
 const names=Object.keys(chapterLibrary[currentClass]);
 if(!names.includes(currentSubject))currentSubject=names[0];
 subjects.innerHTML=names.map(s=>`<button class="subject-btn ${s===currentSubject?'active':''}" data-subject="${s}">${s}</button>`).join("");
 subjects.querySelectorAll("button").forEach(b=>b.onclick=()=>{currentSubject=b.dataset.subject;render()});
 document.getElementById("heading").textContent=currentSubject+" • "+currentClass;
 document.getElementById("intro").textContent="Select a chapter to open its complete notes. Each chapter opens on a separate study page.";
 const chapters=chapterLibrary[currentClass][currentSubject];
 const notes=document.getElementById("notes");
 if(!chapters.length){
  notes.innerHTML=`<div class="topic sh-chapter-empty"><strong>${currentSubject} • ${currentClass}</strong><p>Detailed chapter-wise notes are being prepared for this subject. This section will show chapter titles first, and each chapter will open its own complete notes page.</p><span>Chapter notes coming soon</span></div>`;
 }else{
  notes.innerHTML=`<div class="sh-chapter-list">${chapters.map((ch,i)=>`<a class="sh-chapter-link" href="${ch.url}" target="_blank" rel="noopener"><span class="sh-chapter-number">${i+1}</span><span class="sh-chapter-info"><strong>${ch.title}</strong><small>${ch.kind}</small></span><span class="sh-chapter-arrow">OPEN ↗</span></a>`).join("")}</div>`;
 }
}
render();
