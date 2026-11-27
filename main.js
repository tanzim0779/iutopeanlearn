// ===== EDIT YOUR CONTENT HERE =====
const TOPICS = ["Engineering","Science","Mathematics","Computer Science","Business","Humanities"];
const TEACHERS = [
  {id:1,name:"Instructor Name 1",role:"Professor, Department of ...",bio:"Write a short bio here."},
  {id:2,name:"Instructor Name 2",role:"Associate Professor, Department of ...",bio:"Write a short bio here."},
  {id:3,name:"Instructor Name 3",role:"Assistant Professor, Department of ...",bio:"Write a short bio here."},
  {id:4,name:"Instructor Name 4",role:"Lecturer, Department of ...",bio:"Write a short bio here."}
];
const COURSES = [
  {title:"Course Title 1",topic:"Engineering",teacher:1,level:"Undergraduate"},
  {title:"Course Title 2",topic:"Science",teacher:2,level:"Undergraduate"},
  {title:"Course Title 3",topic:"Mathematics",teacher:3,level:"Graduate"},
  {title:"Course Title 4",topic:"Computer Science",teacher:4,level:"Undergraduate"},
  {title:"Course Title 5",topic:"Business",teacher:1,level:"Graduate"},
  {title:"Course Title 6",topic:"Humanities",teacher:2,level:"Undergraduate"}
];
const FAQ = [
  ["Is this site free?","Yes. All materials are free to read and download."],
  ["Do I need an account?","No. You can browse everything without signing up."],
  ["How do I find a course?","Use the search bar or pick a topic above the course list."],
  ["When will course materials be added?","Materials are being added. Subscribe to get an email when new courses arrive."]
];
// ==================================
const $=s=>document.querySelector(s);
const tName=id=>(TEACHERS.find(t=>t.id===id)||{}).name||"";
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
let topic="All";

function renderCourses(){
  const q=$("#q").value.trim().toLowerCase();
  const list=COURSES.filter(c=>(topic==="All"||c.topic===topic)&&
    (c.title+" "+c.topic+" "+tName(c.teacher)).toLowerCase().includes(q));
  $("#courseGrid").innerHTML=list.map(c=>`<article class="card"><div class="thumb">${c.topic}</div>
    <div class="in"><span class="tag">${c.level}</span><h3>${c.title}</h3>
    <span class="muted">${tName(c.teacher)}</span>
    <button class="btn" data-soon>View course</button></div></article>`).join("");
  $("#empty").hidden=list.length>0;
  $("#count").textContent=list.length+" shown";
}
function renderChips(){
  $("#chips").innerHTML=["All",...TOPICS].map(t=>`<button class="chip" aria-pressed="${t===topic}" data-t="${t}">${t}</button>`).join("");
}
function renderTopics(){
  $("#topicGrid").innerHTML=TOPICS.map(t=>`<button class="topic" data-t="${t}">${t}<small>${COURSES.filter(c=>c.topic===t).length} courses</small></button>`).join("");
}
function renderTeachers(){
  $("#teacherGrid").innerHTML=TEACHERS.map(t=>`<button class="card" data-id="${t.id}"><div class="avatar">${initials(t.name)}</div><h3>${t.name}</h3><span class="muted">${t.role}</span></button>`).join("");
}
function renderFaq(){
  $("#faqList").innerHTML=FAQ.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
}
function setTopic(t){topic=t;renderChips();renderCourses();$("#courses").scrollIntoView()}

$("#chips").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)setTopic(b.dataset.t)});
$("#topicGrid").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)setTopic(b.dataset.t)});
$("#courseGrid").addEventListener("click",e=>{if(e.target.closest("[data-soon]"))alert("Course content will be added soon.")});
$("#q").addEventListener("input",renderCourses);
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();renderCourses();$("#courses").scrollIntoView()});

// instructor modal
const modal=$("#modal");
$("#teacherGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");if(!b)return;
  const t=TEACHERS.find(x=>x.id==b.dataset.id);
  $("#mAv").textContent=initials(t.name);$("#mName").textContent=t.name;
  $("#mRole").textContent=t.role;$("#mBio").textContent=t.bio;
  $("#mCourses").textContent=COURSES.filter(c=>c.teacher===t.id).map(c=>c.title).join(", ")||"None yet";
  modal.hidden=false;$("#mClose").focus();
});
const closeM=()=>modal.hidden=true;
$("#mClose").onclick=closeM;
modal.addEventListener("click",e=>{if(e.target===modal)closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});

// mobile menu
const nav=$("#nav"),mb=$("#menuBtn");
mb.onclick=()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nav.addEventListener("click",e=>{if(e.target.tagName==="A"){nav.classList.remove("open");mb.setAttribute("aria-expanded",false)}});

// dark mode
const root=document.documentElement;
try{if(localStorage.getItem("theme")==="dark")root.dataset.theme="dark"}catch(e){}
$("#themeBtn").onclick=()=>{
  const d=root.dataset.theme==="dark";
  if(d)delete root.dataset.theme;else root.dataset.theme="dark";
  try{localStorage.setItem("theme",d?"light":"dark")}catch(e){}
};

// newsletter
$("#newsForm").addEventListener("submit",e=>{
  e.preventDefault();
  const m=$("#newsMsg"),v=$("#email").value.trim();
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){m.className="msg ok";m.textContent="Subscribed. We will email you when new courses arrive.";$("#email").value=""}
  else{m.className="msg err";m.textContent="Enter a valid email address, like you@example.com."}
});

// back to top + active nav
const top=$("#toTop");top.onclick=()=>scrollTo({top:0});
const links=[...document.querySelectorAll(".nav a[href^='#']")];
const secs=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
addEventListener("scroll",()=>{
  top.hidden=scrollY<500;
  let cur="";secs.forEach(s=>{if(s.getBoundingClientRect().top<120)cur="#"+s.id});
  links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")===cur));
},{passive:true});

// init
$("#sCourses").textContent=COURSES.length;$("#sTeachers").textContent=TEACHERS.length;$("#sTopics").textContent=TOPICS.length;
renderChips();renderTopics();renderTeachers();renderFaq();renderCourses();
  
