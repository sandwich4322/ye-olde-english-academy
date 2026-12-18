const units = [
 {title:"The Four Pronouns",sub:"Thou, thee, thy, and thine",icon:"📜",questions:[
  {q:"What does THOU mean?",opts:["Your","You","Yours","We"],a:"You",why:"Thou means you when you are the subject: “Thou art wise.”"},
  {q:"Which word means YOUR?",opts:["Thee","Thou","Thy","Thine"],a:"Thy",why:"Thy means your: “Thy kingdom.”"},
  {q:"Complete: I shall help ____.",opts:["Thou","Thy","Thee","Thine"],a:"Thee",why:"Thee is used when someone receives the action."},
  {q:"What does THINE mean?",opts:["Yourself","Yours","You","Their"],a:"Yours",why:"Thine means yours: “The victory is thine.”"},
  {q:"Translate: Thou art wise.",opts:["I am wise.","You are wise.","You were foolish.","He is wise."],a:"You are wise.",why:"Thou = you; art = are."}
 ]},
 {title:"The Old Verb Forms",sub:"Art, hast, hath, and dost",icon:"🖋️",questions:[
  {q:"What does ART mean in “thou art”?",opts:["Are","Have","Do","Were"],a:"Are",why:"Art is the old form of “are” used with thou."},
  {q:"What does HATH mean?",opts:["Had","Has","Have","Does"],a:"Has",why:"Hath means has: “He hath a horse.”"},
  {q:"Complete: “Thou ____ a kind heart.”",opts:["hath","has","hast","have"],a:"hast",why:"Hast is the form of have used with thou."},
  {q:"What does DOST mean?",opts:["Do","Does","Did","Done"],a:"Do",why:"Dost is the second-person form of do: “What dost thou?”"},
  {q:"Translate: “He hath arrived.”",opts:["He has arrived.","He will arrive.","He is leaving.","He had departed."],a:"He has arrived.",why:"Hath means has."}
 ]},
 {title:"Greetings & Goodbyes",sub:"Polite words of the old world",icon:"🏰",questions:[
  {q:"What does “Good morrow” mean?",opts:["Good evening","Good morning","Goodbye","Good luck"],a:"Good morning",why:"Good morrow is an old-fashioned morning greeting."},
  {q:"What does “Fare thee well” mean?",opts:["Welcome","Be quiet","Goodbye","Hurry"],a:"Goodbye",why:"Fare thee well is a farewell."},
  {q:"What does “Prithee” mean?",opts:["Please, I beg thee","Never","Listen","Perhaps"],a:"Please, I beg thee",why:"Prithee comes from “I pray thee.”"},
  {q:"What does “Hark!” mean?",opts:["Run!","Listen!","Look away!","Stop!"],a:"Listen!",why:"Hark is a call for someone to listen."},
  {q:"Choose an old-fashioned greeting.",opts:["What's up?","Good morrow!","See ya!","Hey dude!"],a:"Good morrow!",why:"Good morrow is a traditional old-fashioned greeting."}
 ]}
];
const $=id=>document.getElementById(id);
let state=JSON.parse(localStorage.getItem("yeOldeProgress")||'{"xp":0,"passed":[],"lastDay":"","streak":0}');
let active=0,index=0,selected=null,earned=0,correct=0;
function save(){localStorage.setItem("yeOldeProgress",JSON.stringify(state));renderStats()}
function renderStats(){
 $("xp").textContent=state.xp;$("lessons").textContent=state.passed.length;
 $("mastery").textContent=Math.round(state.passed.length/units.length*100)+"%";
 const today=new Date().toISOString().slice(0,10);
 $("streak").textContent="🔥 "+state.streak+"-day streak";
}
function renderLessons(){
 $("lesson-list").innerHTML="";
 units.forEach((u,i)=>{
  const done=state.passed.includes(i), unlocked=i===0||state.passed.includes(i-1);
  const b=document.createElement("button");b.className="lesson-card";b.disabled=!unlocked;
  b.innerHTML=`<span class="lesson-icon">${done?"🏅":u.icon}</span><span class="lesson-meta"><b>${i+1}. ${u.title}</b><small>${u.sub} · ${done?"Completed":unlocked?"5 questions · 10 XP":"Complete the previous lesson first"}</small></span><span class="lesson-state">${done?"✓":unlocked?"→":"🔒"}</span>`;
  b.onclick=()=>start(i);$("lesson-list").appendChild(b);
 });
}
function start(i){active=i;index=0;selected=null;earned=0;correct=0;$("lesson-screen").classList.remove("hidden");$("lesson-screen").scrollIntoView({behavior:"smooth",block:"start"});showQuestion()}
function showQuestion(){
 const q=units[active].questions[index];$("lesson-count").textContent=`${index+1} / ${units[active].questions.length}`;
 $("progress-fill").style.width=((index)/units[active].questions.length*100)+"%";
 $("lesson-tag").textContent=`UNIT ${active+1} · ${units[active].title.toUpperCase()}`;
 $("question").textContent=q.q;$("prompt").textContent="Choose the correct answer, good scholar.";
 $("answers").innerHTML="";selected=null;$("feedback").classList.add("hidden");$("check").classList.remove("hidden");$("next").classList.add("hidden");$("check").disabled=true;
 q.opts.forEach(opt=>{const b=document.createElement("button");b.className="answer";b.textContent=opt;b.onclick=()=>{selected=opt;document.querySelectorAll(".answer").forEach(x=>x.classList.toggle("selected",x===b));$("check").disabled=false};$("answers").appendChild(b)});
}
$("check").onclick=()=>{
 const q=units[active].questions[index],ok=selected===q.a;
 document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;if(b.textContent===q.a)b.classList.add("selected")});
 if(ok){earned+=2;correct++}
 $("feedback").className="feedback"+(ok?"":" wrong");$("feedback").textContent=(ok?"Correct! +2 XP. ":"Not quite. Correct answer: "+q.a+". ")+q.why;
 $("check").classList.add("hidden");$("next").classList.remove("hidden");$("progress-fill").style.width=((index+1)/units[active].questions.length*100)+"%";
};
$("next").onclick=()=>{
 if(index<units[active].questions.length-1){index++;showQuestion()}
 else{
  state.xp+=earned;if(!state.passed.includes(active))state.passed.push(active);
  const today=new Date().toISOString().slice(0,10);
  if(state.lastDay!==today){const y=new Date(Date.now()-86400000).toISOString().slice(0,10);state.streak=state.lastDay===y?state.streak+1:1;state.lastDay=today}
  save();renderLessons();
  $("question").textContent="Lesson complete!";$("prompt").textContent=`Thou earned ${earned} XP and answered ${correct} of 5 correctly.`;
  $("answers").innerHTML="";$("feedback").className="feedback";$("feedback").textContent=correct===5?"A perfect performance! Thou art a natural.":"Well done. Practice makes a master.";
  $("check").classList.add("hidden");$("next").textContent="Return to course";$("next").onclick=()=>{$("lesson-screen").classList.add("hidden");$("next").textContent="Continue";$("next").onclick=nextHandler};
 }
};
function nextHandler(){if(index<units[active].questions.length-1){index++;showQuestion()}else{$("lesson-screen").classList.add("hidden")}}
$("back").onclick=()=>{$("lesson-screen").classList.add("hidden")};
renderStats();renderLessons();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
