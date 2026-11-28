const Storage = {
  get(key, fallback = null){try{const value=localStorage.getItem(key);return value ? JSON.parse(value):fallback}catch(error){console.warn("Storage read failed",error);return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(error){console.warn("Storage write failed",error);return false}},
  remove(key){localStorage.removeItem(key)},
  getTheme(){return this.get("quizmaster_theme","light")},
  setTheme(theme){this.set("quizmaster_theme",theme)},
  getUser(){return this.get("quizmaster_user",null)},
  setUser(user){this.set("quizmaster_user",user)},
  getHistory(){return this.get("quizmaster_history",[])},
  addHistory(record){const history=this.getHistory();history.push(record);this.set("quizmaster_history",history);return history},
  getScores(){return this.get("quizmaster_scores",[])},
  addScore(record){const scores=this.getScores();scores.push(record);this.set("quizmaster_scores",scores);return scores}
};
