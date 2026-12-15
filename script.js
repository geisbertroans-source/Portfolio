const LABELS={short:"Short Form",clips:"Stream Clip",motion:"Motion Graphic",trailers:"Trailer",ads:"Ad",events:"Event Highlight",school:"School Project"};
const FILTERS=[["all","All"],["short","Short Form"],["clips","Stream Clips"],["motion","Motion Graphics"],["trailers","Trailers"],["ads","Ads"],["events","Events"],["school","School"]];
const VIDEOS=[["short","i6MIycHae5A",1],["short","3qdmqJNOscI",1],["short","czvI6Q1nj2g",1],["clips","FD8XpXZvA-w",1],["clips","7UiEC_bpNYg",1],["clips","-92T3YO7M1Y",1],["motion","44OcCrYhaMc",0],["motion","ulqSxU-N9Co",1],["motion","3ow5iQHfTRI",1],["motion","JJ8F1lPEFNs",1],["trailers","xK_KV5KoKYA",0],["trailers","7TqxUz9m1HQ",0],["trailers","ZD3i6zNCWho",0],["trailers","DUXBuiUKBDU",0],["ads","2A-RAq0ovSY",1],["ads","8qaBkXwh0Cg",1],["ads","Li0AigCqzEc",1],["events","l0bhl2TR6fA",0],["events","_kyib2AWqzY",0],["events","6xY6wLcHJAY",0],["school","RUXomVTvOTs",0],["school","uIh0LqdmWRY",0],["school","4FLPAvRO24k",0],["school","Ia30xeDbNsc",0],["school","4VgJthIrI8c",0]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const scrollTo=el=>el.scrollIntoView({behavior:calm?"auto":"smooth"});
const lenis=null;
const nums={};const ITEMS=VIDEOS.map(([cat,id,v])=>{nums[cat]=(nums[cat]||0)+1;return{cat,id,v,name:LABELS[cat]+" "+String(nums[cat]).padStart(2,"0")}});
$("#vidCount").textContent=ITEMS.length;
$("#heroTitle").innerHTML=[..."Geis"].map((c,i)=>`<span style="animation-delay:${.15+i*.08}s">${c}</span>`).join("");
/* timecode */
const tc=$("#tc"),t0=performance.now(),p2=n=>String(n).padStart(2,"0");
(function tick(t){const f=Math.floor((t-t0)/1000*24);tc.textContent=`${p2(Math.floor(f/86400)%100)}:${p2(Math.floor(f/1440)%60)}:${p2(Math.floor(f/24)%60)}:${p2(f%24)}`;if(!calm)requestAnimationFrame(tick)})(t0);
/* work grid */
const tabs=$("#tabs"),grid=$("#grid");let cur="all";
tabs.innerHTML=FILTERS.map(([k,t])=>`<button type="button" data-f="${k}">${t}<sup>${k==="all"?ITEMS.length:ITEMS.filter(i=>i.cat===k).length}</sup></button>`).join("");
function render(){
 $$("button",tabs).forEach(b=>{const on=b.dataset.f===cur;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
 let k=0;const card=v=>`<button type="button" class="card ${v.v?"v":"h"}" data-id="${v.id}" data-v="${v.v}" aria-label="Play ${v.name}" style="--i:${k++}"><img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" draggable="false"><span class="lbl">${v.name}</span><i class="pl" aria-hidden="true"></i></button>`;
 grid.innerHTML=FILTERS.slice(1).filter(([c])=>cur==="all"||c===cur).map(([c,t])=>{const l=ITEMS.filter(i=>i.cat===c);return`<h3 class="gh">${t}<small>${l.length}</small></h3><div class="gr">${l.map(card).join("")}</div>`}).join("");
}
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b){cur=b.dataset.f;render()}});
render();
/* video modal */
const modal=$("#modal"),box=$("#modalBox"),player=$("#player");let lastCard,clr;
grid.addEventListener("click",e=>{const el=e.target.closest(".card");if(!el)return;
 lastCard=el;clearTimeout(clr);const id=el.dataset.id;
 box.classList.toggle("v",el.dataset.v==="1");$("#vidName").textContent=el.getAttribute("aria-label").replace("Play ","");
 player.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video player"></iframe>`;
 $("#ytLink").href="https://www.youtube.com/watch?v="+id;modal.classList.add("open");modal.setAttribute("aria-hidden","false");$("#close").focus();document.body.style.overflow="hidden"});
const closeVideo=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");clr=setTimeout(()=>player.innerHTML="",300);document.body.style.overflow="";lastCard&&lastCard.focus({preventScroll:true})};
$("#close").addEventListener("click",closeVideo);modal.addEventListener("click",e=>{if(e.target===modal)closeVideo()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeVideo()});
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const t=$(a.getAttribute("href"));if(t){e.preventDefault();scrollTo(t)}}));
$("#nav").classList.add("ready");addEventListener("scroll",()=>$("#nav").classList.toggle("solid",scrollY>20),{passive:true});

/* =========================================================
   ASK GEISX — simple question-and-answer chat
   Edit the answers below to say whatever you want.
   "k" = words that trigger the answer, "a" = the reply (HTML allowed).
========================================================= */
const MAIL = "geisbertroans@gmail.com";
const KB = [
  { k: ["where do you live", "do you live", "where are you", "where you from", "address", "hometown", "your country"], a: "I live in the Philippines, and I work with clients online." },
  { k: ["how many years", "years of experience", "years editing", "how long have you been"], a: "I've been a video editor for 4 years." },
  { k: ["your setup", "whats your setup", "what's your setup", "what is your setup", "workstation", "desk"], a: "My setup is a dual-monitor desktop with speakers and a headset, plus a Xiaomi Pad 7 Pro. Ryzen 7 3700X, 16 GB RAM and a Radeon RX 6600 (8 GB)." },
  { k: ["software", "what software", "which software", "app do you use", "apps", "premiere", "after effects", "capcut", "davinci", "resolve", "photoshop", "program do you use"], a: "For the exact software I'd use on your project, <a href=\"mailto:geisbertroans@gmail.com\">Email me</a> and tell me what you need." },
  { k: ["stream clip", "clips", "clipping", "clipper", "streamer", "twitch", "kick", "reaction", "highlights from stream"], a: "Yes, I cut stream clips: I pull the best reaction moments and edit them for TikTok and YouTube Shorts. See the Stream Clips filter in my <a href=\"#work\">work section</a>." },
  { k: ["motion graphic", "motion graphics", "motion design", "kinetic"], a: "Yes, I make motion graphics. Watch them in the Motion Graphics filter in my <a href=\"#work\">work section</a>." },
  { k: ["freelance", "full time", "full-time", "part time", "part-time", "long term", "long-term", "monthly", "retainer"], a: "I've worked part-time for ongoing clients. <a href=\"mailto:geisbertroans@gmail.com\">Email me</a> with the schedule you have in mind." },
  { k: ["clients", "worked with", "who have you", "previous work", "pop snax", "popsnax", "ethan", "shah raza", "testimonial"], a: "I've edited for Pop SNAX (5 months, ongoing), Ethan McMahon Dog Training (4 months) and the_shah_raza (about 7 months)." },
  { k: ["payment", "gcash", "paypal", "bank", "deposit", "down payment", "how do i pay"], a: "Let's agree on payment method and terms before starting. <a href=\"mailto:geisbertroans@gmail.com\">Email me</a>." },
  { k: ["free", "discount", "cheaper", "trial", "test edit", "sample edit"], a: "Discounts or test edits depend on the project. <a href=\"mailto:geisbertroans@gmail.com\">Email me</a> and we can talk." },
  { k: ["raw footage", "send footage", "send files", "google drive", "dropbox", "how do i send"], a: "You can share footage through a cloud link. <a href=\"mailto:geisbertroans@gmail.com\">Email me</a> to arrange it." },
  { k: ["format", "resolution", "4k", "1080p", "aspect ratio", "export", "deliver"], a: "Tell me the platform and the resolution or aspect ratio you need, and we'll set the export to match." },
  { k: ["timezone", "time zone", "what time", "online hours", "schedule"], a: "I'm in Philippine time (UTC+8). Message me and I'll reply when I can." },
  { k: ["language", "languages", "speak", "tagalog", "filipino", "english"], a: "You can message me in English or Tagalog." },
  { k: ["kumusta", "kamusta", "magkano", "saan ka", "ilang taon"], a: "Hello! I live in the Philippines, I'm 18, and pricing depends on the project. <a href=\"mailto:geisbertroans@gmail.com\">Email me</a>." },
  { k: ["how are you", "how r u", "how's it going", "hows it going", "what's up", "whats up"], a: "Doing good, thanks for asking! What can I tell you about my editing?" },
  { k: ["are you real", "are you a bot", "are you ai", "robot", "chatbot", "human"], a: "I'm an automated quick-answer chat on Geis's site. For a personal reply, <a href=\"mailto:geisbertroans@gmail.com\">Email me</a>." },
  { k: ["girlfriend", "boyfriend", "single", "relationship", "crush", "married"], a: "I keep that private. Ask me about editing instead!" },
  { k: ["favorite", "favourite", "favorite editor", "inspiration", "why editing", "why did you"], a: "I enjoy gaming, filming, photography and movies, which all feed into how I edit." },
  { k: ["can you teach", "tutorial", "lesson", "tips", "advice", "learn editing"], a: "My tip: find the strongest moment first, cut tight, and let the sound carry the pacing." },
  { k: ["resume", "cv", "certificate"], a: "You can see my background on <a href=\"https://www.linkedin.com/in/geis-sabater/\" target=\"_blank\" rel=\"noopener noreferrer\">LinkedIn</a>." },
  { k: ["hi", "hello", "hey", "yo", "sup", "good morning", "good evening"], a: "Hey! Ask me about my work, my services, or how to hire me." },
  { k: ["start", "started", "began", "begin", "how long have you", "since when", "pandemic", "2020", "experience", "how old were you"], a: "I've been a video editor for 4 years. My first editing work was in high school as the SSLG video editor, and in senior high school I was a video editor for the Paraluman PCU Dasma Official Media Team." },
  { k: ["first work", "first project", "first edit", "first video", "first job", "sslg", "senior high", "high school", "shs", "paraluman", "media team", "official media"], a: "My first editing work was in my high school days as the SSLG video editor. In senior high school, I was a video editor for the Paraluman PCU Dasma Official Media Team." },
  { k: ["club", "clubs", "organization", "organizations", "member", "members"], a: "I'm not in a club right now since I'm a college freshman. In high school I was part of the SSLG and the Paraluman PCU Dasma Official Media Team." },
  { k: ["how old", "your age", "years old", "age"], a: "I'm 18 years old." },
  { k: ["full name", "your name", "real name", "complete name", "geisbert", "sabater", "roan"], a: "My full name is Geisbert Roan S. Sabater, but you can call me Geis." },
  { k: ["college", "university", "pcu", "dasma", "cavite", "course", "bsit", "study", "studying", "student", "freshman", "degree", "where do you go"], a: "I'm a college freshman at PCU Dasma in Cavite, taking BSIT." },
  { k: ["what do you work on", "work on", "what do you use", "what pc", "specs", "spec", "pc", "computer", "processor", "cpu", "ram", "gpu", "graphics", "storage", "ryzen", "rx 6600", "laptop"], a: "I edit on a dual-monitor desktop with speakers and a headset, and I also use a Xiaomi Pad 7 Pro tablet. My PC specs:<br>Processor: AMD Ryzen 7 3700X 8-Core (3.60 GHz)<br>RAM: 16 GB<br>Graphics: AMD Radeon RX 6600 (8 GB)<br>Storage: 466 GB, with about 382 GB in use" },
  { k: ["setup", "set up", "equipment", "gear", "monitor", "monitors", "speaker", "speakers", "headset", "tablet", "xiaomi", "tools"], a: "My setup is a dual-monitor desktop with speakers and a headset. I also use a Xiaomi Pad 7 Pro tablet. Ask me about my PC specs if you want the details." },
  { k: ["hobby", "hobbies", "free time", "for fun", "interests", "like to do", "love to do", "bouquet", "boquet", "ribbon", "fuzzy wire", "gaming", "games", "game", "movies", "movie", "photography", "filming", "cats", "dogs", "cat", "dog", "pets", "pet"], a: "Outside of editing I love gaming, filming and photography, and watching movies. I also make bouquets using ribbon or fuzzy wire, and I'm a big cat and dog lover." },
  { k: ["who are", "about", "yourself", "introduce", "geis", "geisx", "name"], a: "I'm Geis, a video editor and multimedia creative from the Philippines. I focus on short-form content, social media videos, trailers, ads, event highlights, and creative edits." },
  { k: ["service", "offer", "what do you", "what can you", "help with", "edit"], a: "I can help with short-form content, long-form videos and trailers, ads and promo videos, event and highlight videos, and simple motion graphics and visual effects." },
  { k: ["short", "tiktok", "reels", "shorts", "vertical", "captions", "hook"], a: "Short-form is my main thing: TikToks, Reels and Shorts with captions, strong hooks, tight pacing, and retention-focused editing. You can see examples in the <a href=\"#work\">work section</a>." },
  { k: ["trailer", "teaser", "cinematic"], a: "I edit trailers and teasers with storytelling, music, and pacing that build a mood. Check the Trailers filter in my <a href=\"#work\">work section</a>." },
  { k: ["longform", "long form", "long-form", "longer video", "youtube video", "documentary", "vlog"], a: "Yes, I still edit long-form videos. <a href=\"mailto:" + MAIL + "\">Email me</a> the details of your project and we can talk about it." },
  { k: ["ad", "ads", "advert", "promo", "product", "commercial"], a: "I make product-focused ads and promo videos that explain an idea clearly and keep people watching. See the Ads filter in my <a href=\"#work\">work section</a>." },
  { k: ["event", "highlight", "recap", "program", "celebration"], a: "I cut event recaps and highlight videos for school programs, celebrations, and other memorable moments." },
  { k: ["school", "commission", "student", "project"], a: "I've done school commission projects too. You can watch some under the School Commissions filter in my <a href=\"#work\">work section</a>." },
  { k: ["motion", "graphic", "animation", "animated", "effects", "vfx", "transition"], a: "I add simple motion graphics, animated text, transitions, visual effects, and overlays to make edits feel more polished." },
  { k: ["work", "portfolio", "sample", "example", "show", "see", "watch"], a: "You can watch everything in my <a href=\"#work\">work section</a>. Tap any card to play the video right on the page." },
  { k: ["process", "how do you work", "workflow", "steps", "revision", "revisions"], a: "I understand the project first, then plan the structure and pacing, build the edit, and refine it with revisions before delivery. More in the <a href=\"#process\">process section</a>." },
  { k: ["price", "rate", "cost", "how much", "quote", "budget", "pay", "fee"], a: "Pricing depends on the length, style, and amount of work. <a href=\"mailto:" + MAIL + "\">Email me</a> the details and I'll send you a quote." },
  { k: ["how long", "turnaround", "deadline", "rush", "fast", "days", "time"], a: "It depends on the project. Tell me your deadline when you <a href=\"mailto:" + MAIL + "\">email me</a> and I'll let you know what's possible." },
  { k: ["where", "location", "country", "philippines", "based", "from"], a: "I'm based in the Philippines and work with clients online." },
  { k: ["hire", "contact", "email", "reach", "message", "collab", "work with", "book", "available", "phone", "number", "call", "facebook", "linkedin"], a: "Easiest is email: <a href=\"mailto:" + MAIL + "\">" + MAIL + "</a>. You can also call or text +63 977 743 2588, or find me on <a href=\"https://www.facebook.com/profile.php?id=61576937462979\" target=\"_blank\" rel=\"noopener noreferrer\">Facebook</a> and <a href=\"https://www.linkedin.com/in/geis-sabater/\" target=\"_blank\" rel=\"noopener noreferrer\">LinkedIn</a>." },
  { k: ["thank", "thanks", "ty", "cool", "nice", "great", "awesome"], a: "Anytime! Let me know if there's anything else you'd like to ask." },
  { k: ["bye", "goodbye", "see you"], a: "Thanks for stopping by!" }
];
const CHIPS = ["What's your setup?", "Where do you live?", "Do you make stream clips?", "How long have you been editing?", "How do I hire you?"];

const tip = $("#askTip"), askBtn = $("#askBtn"), chat = $("#chat"), msgs = $("#msgs"), chatForm = $("#chatForm"), chatInput = $("#chatInput"), chips = $("#chips");
const addMsg = (html, who, isText) => {
  const d = document.createElement("div"); d.className = "msg " + who;
  isText ? d.textContent = html : d.innerHTML = html;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
};
const answer = q => {
  const t = " " + q.toLowerCase().replace(/[^a-z0-9' ]/g, " ") + " ";
  let best = null, score = 0;
  KB.forEach(e => {
    const s = e.k.reduce((n, w) => n + (t.includes(" " + w + " ") || (w.length > 3 && t.includes(w)) ? 1 + w.split(" ").length * 0.1 : 0), 0);
    if (s > score) { score = s; best = e; }
  });
  return best ? best.a : `I don't have an answer for that one yet. <a href="mailto:${MAIL}?subject=${encodeURIComponent("Question from your website")}&body=${encodeURIComponent(q)}">Send it to me by email</a> and I'll reply personally.`;
};
const ask = q => {
  q = q.trim(); if (!q) return;
  addMsg(q, "me", true); chatInput.value = "";
  const dots = addMsg('<span class="dots"><i></i><i></i><i></i></span>', "bot"); dots.style.padding = "0";
  setTimeout(() => { dots.remove(); addMsg(answer(q), "bot"); }, calm ? 100 : 700 + Math.random() * 500);
};
const openChat = open => {
  chat.classList.toggle("open", open); if (open) tip.classList.remove("show"); chat.setAttribute("aria-hidden", !open);
  askBtn.classList.toggle("hidden", open); askBtn.setAttribute("aria-expanded", open);
  if (open) { if (!msgs.children.length) addMsg("Hi! I'm Geisx. Ask me about my work, my services, or how to hire me.", "bot"); setTimeout(() => chatInput.focus({ preventScroll: true }), 400); }
  else askBtn.focus({ preventScroll: true });
};
chips.innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join("");
chips.addEventListener("click", e => { if (e.target.tagName === "BUTTON") ask(e.target.textContent); });
askBtn.addEventListener("click", () => openChat(true));
$("#chatClose").addEventListener("click", () => openChat(false));
chatForm.addEventListener("submit", e => { e.preventDefault(); ask(chatInput.value); });
addEventListener("keydown", e => { if (e.key === "Escape" && chat.classList.contains("open") && !modal.classList.contains("open")) openChat(false); });
msgs.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); openChat(false); const t = $(a.getAttribute("href")); t && scrollTo(t);
});

/* teaser bubble that pops up now and then */
const TIPS = ["You can ask me anything!", "Curious about my work? Ask away.", "Need a quote? Just ask me.", "Wondering how I work? Ask me."];
let tipI = 0, tipTimer;
const showTip = () => {
  if (chat.classList.contains("open") || modal.classList.contains("open")) return;
  tip.textContent = TIPS[tipI++ % TIPS.length]; tip.classList.add("show");
  clearTimeout(tipTimer); tipTimer = setTimeout(() => tip.classList.remove("show"), 5500);
};
tip.addEventListener("click", () => openChat(true));
setTimeout(function loop() { showTip(); setTimeout(loop, 24000); }, 6000);

/* ===== MOTION ===== */
function countUp(el){const to=+el.textContent;if(calm)return;const t=performance.now();(function f(n){const p=Math.min(1,(n-t)/1500);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)})(t)}
let ld=0;const lt=setInterval(()=>{ld=Math.min(100,ld+Math.ceil(Math.random()*8));$("#ln").textContent=ld;$("#lbar").style.width=ld+"%";
 if(ld>=100){clearInterval(lt);setTimeout(()=>{$("#loader").classList.add("done");document.body.classList.add("go");$$(".stats dt").forEach(countUp)},calm?0:250)}},40);
const root=document.documentElement,stage=$("#stage"),prog=$("#prog");
addEventListener("scroll",()=>prog.style.transform=`scaleX(${scrollY/Math.max(1,root.scrollHeight-innerHeight)})`,{passive:true});
addEventListener("pointermove",e=>{root.style.setProperty("--mx",e.clientX+"px");root.style.setProperty("--my",e.clientY+"px");
 if(calm||e.pointerType==="touch")return;
 const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 if(Math.abs(x)<1.2&&Math.abs(y)<1.2)stage.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;
 const b=e.target.closest&&e.target.closest(".btn");if(b){const q=b.getBoundingClientRect();b.style.setProperty("--bx",(e.clientX-q.left-q.width/2)*.22+"px");b.style.setProperty("--by",(e.clientY-q.top-q.height/2)*.3+"px")}});
$$(".btn").forEach(b=>b.addEventListener("pointerleave",()=>{b.style.setProperty("--bx","0px");b.style.setProperty("--by","0px")}));
grid.addEventListener("pointermove",e=>{const c=e.target.closest(".card");if(!c||calm)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 c.style.setProperty("--ry",(x-.5)*14+"deg");c.style.setProperty("--rx",(.5-y)*14+"deg");c.style.setProperty("--gx",x*100+"%");c.style.setProperty("--gy",y*100+"%")});
grid.addEventListener("pointerout",e=>{const c=e.target.closest(".card");if(c&&!c.contains(e.relatedTarget)){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}});
const rv=$$(".sec h2,.tabs,.gh,.cl a,.steps li,.svc li,.links2,.contact .btn");rv.forEach((el,i)=>el.classList.add("rv"));
if("IntersectionObserver"in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const sib=[...en.target.parentElement.children].indexOf(en.target);en.target.style.transitionDelay=Math.min(sib,6)*80+"ms";en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.15});
 const watch=()=>$$(".rv:not(.in)").forEach(el=>io.observe(el));watch();new MutationObserver(()=>{$$(".gh:not(.rv)").forEach(g=>g.classList.add("rv"));watch()}).observe(grid,{childList:true})}else rv.forEach(el=>el.classList.add("in"));
