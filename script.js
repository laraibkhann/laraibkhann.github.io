const words = ["building reliable software", "finding bugs before users do", "improving product quality", "exploring test automation"];
let wordIndex = 0, charIndex = 0, deleting = false;
const typed = document.getElementById("typed");
function typeLoop(){
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);
  if(!deleting && charIndex < word.length){charIndex++;setTimeout(typeLoop,65);}
  else if(!deleting){deleting=true;setTimeout(typeLoop,1300);}
  else if(charIndex>0){charIndex--;setTimeout(typeLoop,30);}
  else{deleting=false;wordIndex=(wordIndex+1)%words.length;setTimeout(typeLoop,350);}
}
typeLoop();
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("light"));
document.getElementById("fontToggle").addEventListener("click",()=>document.body.classList.toggle("large-text"));
const skillInfo = {
 "Manual testing":["QUALITY PRACTICE","Functional, exploratory, regression and cross-platform checks to evaluate application behavior against requirements.",["Test scenarios","Defect reporting","Retesting"]],
 "Playwright":["AUTOMATION","Browser automation with JavaScript, using locators, assertions, waits and reusable test flows.",["JavaScript","Locators","Assertions"]],
 "API testing":["API & DATA","API validation with Postman, checking requests, responses, status codes and expected data.",["Postman","REST APIs","Validation"]],
 "Regression testing":["QUALITY PRACTICE","Rechecking existing functionality after changes and verifying that fixes do not introduce new defects.",["Regression","Retesting","Release checks"]],
 "JavaScript":["AUTOMATION","JavaScript fundamentals used to write and understand browser automation tests.",["Variables","Functions","Arrays"]],
 "Postman":["API & DATA","Sending API requests and validating response behavior and data.",["Requests","Responses","Assertions"]],
 "Test case design":["QUALITY PRACTICE","Translating requirements and user flows into positive, negative and edge-case test scenarios.",["Test cases","Test scenarios","Coverage"]],
 "Git & GitHub":["TOOLS & WORKFLOW","Version-control basics and GitHub repositories for maintaining and sharing code.",["Git","GitHub","Repositories"]],
 "SQL & JMeter":["API & DATA","Foundational SQL data checks and exposure to performance and load-testing concepts with JMeter.",["SQL","JMeter","Data checks"]],
 "Mobile testing":["QUALITY PRACTICE","Checking mobile layouts, interactions, usability and responsive behavior across device sizes.",["Responsive UI","Usability","Cross-platform"]]
};
const category = document.getElementById("skillCategory"), title = document.getElementById("skillTitle"), desc = document.getElementById("skillDescription"), tags = document.getElementById("skillTags");
function showSkill(name){const d=skillInfo[name];if(!d)return;category.textContent=d[0];title.textContent=name;desc.textContent=d[1];tags.innerHTML=d[2].map(t=>`<span>${t}</span>`).join("");document.querySelectorAll(".skill-point").forEach(p=>p.classList.toggle("selected",p.dataset.skill===name));}
document.querySelectorAll(".skill-point").forEach(p=>p.addEventListener("click",()=>showSkill(p.dataset.skill)));
document.querySelectorAll(".skill-tabs button").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".skill-tabs button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");
 const map={all:"Manual testing",automation:"Playwright",api:"API testing",quality:"Regression testing"};showSkill(map[b.dataset.filter]);
}));
const sections=[...document.querySelectorAll("main section[id]")], navLinks=[...document.querySelectorAll("nav a")];
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>observer.observe(s));