const Results={
  show(state){
    Quiz.stopTimer();
    const total=state.questions.length,correct=state.score,incorrect=state.answers.filter(a=>!a.isCorrect&&!a.timedOut).length,unanswered=state.answers.filter(a=>a.timedOut).length;
    const percentage=Math.round((correct/total)*100);const elapsed=Math.max(1,Math.round((Date.now()-state.startedAt)/1000));
    const record={id:Date.now(),name:(Storage.getUser()?.name)||"Guest Player",score:percentage,correct,incorrect,unanswered,total,category:state.category,date:new Date().toISOString(),elapsed};
    Storage.addHistory(record);Storage.addScore(record);
    this.render(record,state.answers);
  },

  render(record,answers){
    let message="Keep practicing—you’ll get stronger every round.";
    if(record.percentage>=90||record.score>=90)message="Outstanding! You’re a true QuizMaster.";
    else if(record.score>=70)message="Great work! You have strong knowledge in this topic.";
    else if(record.score>=50)message="Good effort! A little review will take you further.";
    document.querySelector("#app").innerHTML=`<section class="results-screen"><div class="container">
      <div class="leaderboard-card results-card"><span class="kicker">QUIZ COMPLETE</span>
      <div class="score-ring" style="--score:${record.score}%"><div><strong>${record.score}%</strong><span>YOUR SCORE</span></div></div>
      <h2>${message}</h2><p class="result-message">You completed ${App.escapeHtml(record.category)}.</p>
      <div class="stats-result"><div class="result-stat"><strong>${record.correct}/${record.total}</strong><span>Correct</span></div><div class="result-stat"><strong>${record.incorrect}</strong><span>Incorrect</span></div><div class="result-stat"><strong>${record.unanswered}</strong><span>Unanswered</span></div><div class="result-stat"><strong>${record.elapsed}s</strong><span>Time taken</span></div></div>
      <div class="result-actions"><button class="btn btn-primary" id="reviewAnswers">Review Answers</button><button class="btn btn-outline" id="restartQuiz">Restart Quiz</button><button class="btn btn-ghost" id="backHome">Back to Home</button></div></div>
      <div id="reviewContainer"></div>
    </div></section>`;
    document.querySelector("#reviewAnswers").addEventListener("click",()=>this.review(record.category,answers));
    document.querySelector("#restartQuiz").addEventListener("click",()=>Quiz.start(record.category));
    document.querySelector("#backHome").addEventListener("click",()=>App.navigateHome());
  },

  review(category,answers){
    const container=document.querySelector("#reviewContainer");
    container.innerHTML=`<div class="review-list"><h2>Answer Review</h2>${answers.map((a,i)=>`<article class="review-item"><span class="review-status ${a.isCorrect?"correct":"incorrect"}">${a.isCorrect?"CORRECT":"INCORRECT"}</span><h3>${i+1}. ${App.escapeHtml(a.question)}</h3><p class="review-answer"><strong>Your answer:</strong> ${App.escapeHtml(a.selectedAnswer||"No answer")}</p><p class="review-answer"><strong>Correct answer:</strong> ${App.escapeHtml(a.correctAnswer)}</p><p class="review-answer">${App.escapeHtml(a.explanation)}</p></article>`).join("")}</div>`;
    container.scrollIntoView({behavior:"smooth"});
  }
};
