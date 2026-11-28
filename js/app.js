const App={
  init(){
    this.applyTheme();
    this.renderCategories();
    this.renderPopular();
    this.homeMarkup=document.querySelector("#app").innerHTML;
    this.bindNavigation();
    this.bindAuth();
    window.addEventListener("hashchange",()=>this.handleHash());
    this.handleHash();
  },

  escapeHtml(value){const div=document.createElement("div");div.textContent=value??"";return div.innerHTML},

  renderCategories(){
    const grid=document.querySelector("#categoriesGrid");
    grid.innerHTML=Object.entries(CATEGORY_CONFIG).map(([name,c])=>`<article class="category-card"><div class="category-icon" style="background:${c.color};color:${name==="Technology"||name==="Computer Science"?"#6257e8":"#4d8f78"}">${c.icon}</div><div><h3>${name}</h3><p>${c.description} · ${c.count} questions</p></div><button class="start-round" data-start-category="${name}" aria-label="Start ${name} quiz">→</button></article>`).join("");
  },

  renderPopular(){
    const picks=[["Technology","Web & Digital World","Web essentials & devices"],["Science","Science Explorers","Planet and life facts"],["General Knowledge","World Knowledge","A tour around the globe"]];
    document.querySelector("#popularGrid").innerHTML=picks.map(([category,title,desc])=>`<article class="quiz-card"><div class="quiz-card-top"><span>${category}</span><strong>5</strong></div><h3>${title}</h3><div class="quiz-card-meta"><span>⏱ 1–2 min</span><span>${desc}</span></div><button class="btn btn-outline btn-full" style="margin-top:14px" data-start-category="${category}">Start Quiz</button></article>`).join("");
  },

  bindNavigation(){
    document.querySelector("#menuToggle").addEventListener("click",e=>{const links=document.querySelector("#navLinks");const open=links.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",open);e.currentTarget.textContent=open?"×":"☰"});
    document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.querySelector("#navLinks").classList.remove("open");document.querySelectorAll(".nav-link").forEach(l=>l.classList.remove("active"));link.classList.add("active") }));
    document.querySelector("#themeToggle").addEventListener("click",()=>this.toggleTheme());
    document.addEventListener("click",e=>{const button=e.target.closest("[data-start-category]");if(button)Quiz.start(button.dataset.startCategory)});
  },

  applyTheme(){const theme=Storage.getTheme();document.body.classList.toggle("dark",theme==="dark");const button=document.querySelector("#themeToggle");if(button){button.textContent=theme==="dark"?"☀":"☾";button.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode")}},
  toggleTheme(){const theme=document.body.classList.contains("dark")?"light":"dark";Storage.setTheme(theme);this.applyTheme()},

  bindAuth(){
    const modal=document.querySelector("#authModal"),form=document.querySelector("#authForm"),nameField=document.querySelector("#nameField"),title=document.querySelector("#authTitle"),subtitle=document.querySelector("#authSubtitle"),submit=document.querySelector("#authSubmit"),message=document.querySelector("#authMessage");
    const open=mode=>{nameField.hidden=mode!=="signup";title.textContent=mode==="signup"?"Create your account":"Welcome back";subtitle.textContent=mode==="signup"?"Remember a display name on this browser.":"Log in to save your local quiz identity.";submit.textContent=mode==="signup"?"Create account":"Log in";message.textContent="";form.dataset.mode=mode;modal.hidden=false;setTimeout(()=>document.querySelector("#authEmail").focus(),50)};
    document.querySelector("#loginBtn").addEventListener("click",()=>{
      if(Storage.getUser()){Storage.remove("quizmaster_user");this.updateAuthButtons();return}
      open("login");
    });
    document.querySelector("#signupBtn").addEventListener("click",()=>open("signup"));
    document.querySelector("#footerSignup").addEventListener("click",()=>open("signup"));
    document.querySelector("#authClose").addEventListener("click",()=>modal.hidden=true);
    modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});
    form.addEventListener("submit",e=>{
      e.preventDefault();const mode=form.dataset.mode||"login",name=document.querySelector("#authName").value.trim(),email=document.querySelector("#authEmail").value.trim(),password=document.querySelector("#authPassword").value;
      if(mode==="signup"&&!name){message.textContent="Please enter a display name.";return}
      if(!/^\S+@\S+\.\S+$/.test(email)){message.textContent="Please enter a valid email address.";return}
      if(password.length<6){message.textContent="Password must be at least 6 characters.";return}
      Storage.setUser({name:name||email.split("@")[0],email});message.style.color="var(--success)";message.textContent=mode==="signup"?"Demo account saved on this browser.":"You are now signed in locally.";
      setTimeout(()=>{message.style.color="";modal.hidden=true;this.updateAuthButtons()},700);
    });
    this.updateAuthButtons();
  },

  updateAuthButtons(){
    const user=Storage.getUser();
    const login=document.querySelector("#loginBtn"),signup=document.querySelector("#signupBtn");
    if(user){
      login.textContent="Log out";
      signup.textContent=user.name;
    }else{
      login.textContent="Log in";
      signup.textContent="Sign up";
    }
  },

  handleHash(){
    if(location.hash==="#leaderboard")this.showLeaderboard();
    else if(location.hash==="#home"||location.hash===""){
      if(this.homeMarkup){document.querySelector("#app").innerHTML=this.homeMarkup;this.renderCategories();this.renderPopular()}
    }
  },

  navigateHome(){location.hash="#home";window.scrollTo({top:0,behavior:"smooth"})},

  showLeaderboard(){
    const demo=[{name:"Maya R.",score:100,category:"Science",date:"2026-11-24"},{name:"Leo K.",score:100,category:"Mathematics",date:"2026-11-22"},{name:"Aisha P.",score:80,category:"Technology",date:"2026-11-20"},{name:"Noah T.",score:60,category:"Sports",date:"2026-11-18"}];
    const scores=[...demo,...Storage.getScores()].sort((a,b)=>b.score-a.score);let rank=1;
    document.querySelector("#app").innerHTML=`<section class="quiz-screen"><div class="container"><div class="leaderboard-card"><div class="leaderboard-header"><div><span class="kicker">LOCAL DEMO</span><h2>Leaderboard</h2></div><button class="btn btn-outline" id="leaderboardHome">Back to Home</button></div><table class="leaderboard-table"><thead><tr><th>Rank</th><th>Player</th><th>Score</th><th>Category</th><th>Date</th></tr></thead><tbody>${scores.map((score,i)=>{const medal=i===0?"gold":"";return `<tr><td><span class="rank-badge ${medal}">${rank++}</span></td><td>${App.escapeHtml(score.name||"Guest")}</td><td><strong>${score.score}%</strong></td><td>${App.escapeHtml(score.category)}</td><td>${String(score.date).slice(0,10)}</td></tr>`}).join("")}</tbody></table><p class="leaderboard-note">This is a local demo leaderboard stored in your browser, not a shared online ranking.</p></div></div></section>`;
    document.querySelector("#leaderboardHome").addEventListener("click",()=>this.navigateHome());
  },

  showToast(message){alert(message)}
};

document.addEventListener("DOMContentLoaded",()=>App.init());
