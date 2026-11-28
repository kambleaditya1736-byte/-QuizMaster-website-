const Quiz = {
  state:null,
  timer:null,
  seconds:15,

  start(category){
    if(!QUESTION_BANK[category]){App.showToast("That category is unavailable.");return}
    this.stopTimer();
    this.state={category,questions:QUESTION_BANK[category].map(q=>({...q})),index:0,answers:[],selected:null,submitted:false,startedAt:Date.now(),score:0};
    this.render();
  },

  render(){
    const s=this.state;if(!s)return;
    const q=s.questions[s.index];
    document.querySelector("#app").innerHTML=`
      <section class="quiz-screen"><div class="container quiz-layout">
        <div class="quiz-top"><div class="quiz-breadcrumb"><strong>${s.category}</strong> / Quiz</div><button class="exit-btn" id="exitQuiz">✕ Exit quiz</button></div>
        <div class="quiz-card-main">
          <div class="quiz-meta-row"><div class="question-count">QUESTION ${s.index+1} OF ${s.questions.length}</div><div class="timer-ring" id="timerRing"><span id="timerValue">15</span></div></div>
          <div class="progress-track"><i id="progressBar" style="width:${((s.index+1)/s.questions.length)*100}%"></i></div>
          <h2 class="question-title">${q.question}</h2>
          <div class="answer-list" id="answerList">${q.options.map((option,i)=>`<button class="answer-option" data-option="${App.escapeHtml(option)}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${App.escapeHtml(option)}</span></button>`).join("")}</div>
          <div class="feedback" id="feedback"></div>
          <div class="quiz-actions"><button class="btn btn-primary" id="submitAnswer" disabled>Submit Answer</button><button class="btn btn-primary" id="nextQuestion" hidden>Next Question →</button></div>
        </div>
      </div></section>`;
    document.querySelectorAll(".answer-option").forEach(button=>button.addEventListener("click",()=>this.selectAnswer(button)));
    document.querySelector("#submitAnswer").addEventListener("click",()=>this.submitAnswer(false));
    document.querySelector("#nextQuestion").addEventListener("click",()=>this.next());
    document.querySelector("#exitQuiz").addEventListener("click",()=>this.confirmExit());
    this.beginTimer();
  },

  selectAnswer(button){
    if(this.state.submitted)return;
    document.querySelectorAll(".answer-option").forEach(option=>option.classList.remove("selected"));
    button.classList.add("selected");
    this.state.selected=button.dataset.option;
    document.querySelector("#submitAnswer").disabled=false;
  },

  submitAnswer(timedOut){
    if(this.state.submitted)return;
    this.stopTimer();
    const s=this.state,q=s.questions[s.index];
    s.submitted=true;
    const selected=timedOut ? null : s.selected;
    const isCorrect=selected===q.correctAnswer;
    if(isCorrect)s.score++;
    s.answers.push({question:q.question,selectedAnswer:selected,correctAnswer:q.correctAnswer,explanation:q.explanation,isCorrect,timedOut});
    document.querySelectorAll(".answer-option").forEach(button=>{
      button.disabled=true;
      if(button.dataset.option===q.correctAnswer)button.classList.add("correct");
      if(selected&&button.dataset.option===selected&&!isCorrect)button.classList.add("incorrect");
    });
    const feedback=document.querySelector("#feedback");
    feedback.className=`feedback show ${isCorrect?"correct-feedback":"incorrect-feedback"}`;
    feedback.innerHTML=isCorrect?`<strong>Correct!</strong> ${App.escapeHtml(q.explanation)}`:`<strong>${timedOut?"Time's up.":"Not quite."}</strong> The correct answer is <strong>${App.escapeHtml(q.correctAnswer)}</strong>. ${App.escapeHtml(q.explanation)}`;
    document.querySelector("#submitAnswer").hidden=true;
    document.querySelector("#nextQuestion").hidden=false;
  },

  next(){
    this.stopTimer();
    if(this.state.index<this.state.questions.length-1){this.state.index++;this.state.selected=null;this.state.submitted=false;this.render()}
    else Results.show(this.state);
  },

  beginTimer(){
    this.seconds=15;
    const update=()=>{
      const ring=document.querySelector("#timerRing"),value=document.querySelector("#timerValue");
      if(!ring||!value)return;
      value.textContent=this.seconds;
      ring.classList.toggle("warning",this.seconds<=5);
    };update();
    this.timer=setInterval(()=>{this.seconds--;update();if(this.seconds<=0){clearInterval(this.timer);this.timer=null;this.submitAnswer(true)}},1000);
  },

  stopTimer(){if(this.timer){clearInterval(this.timer);this.timer=null}},
  confirmExit(){if(confirm("Leave this quiz? Your current progress will be lost.")){this.stopTimer();this.state=null;App.navigateHome()}},
};
